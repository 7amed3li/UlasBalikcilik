import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient, isAdminSupabaseConfigured } from '@/lib/supabase/admin';
import { menuData } from '@/data/menuData';
import menuTr from '@/i18n/menu/tr.json';
import { revalidatePath, revalidateTag } from 'next/cache';
import { z } from 'zod';

const updateItemSchema = z.object({
  itemId: z.string().min(1).max(100).regex(/^[^<>'"]+$/, "Invalid characters detected"),
  name_tr: z.string().max(200).optional(),
  name_en: z.string().max(200).optional(),
  description_tr: z.string().max(1000).optional(),
  description_en: z.string().max(1000).optional(),
  is_available: z.boolean().optional(),
});

// Basic in-memory rate limiter (same pattern as update-price)
const rateLimitMap = globalThis.apiRateLimitMap || new Map();
if (process.env.NODE_ENV !== 'production') globalThis.apiRateLimitMap = rateLimitMap;

function isRateLimited(userId) {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const limit = 50;

  if (!rateLimitMap.has(userId)) {
    rateLimitMap.set(userId, { count: 1, resetAt: now + windowMs });
    return false;
  }

  const userRecord = rateLimitMap.get(userId);
  if (now > userRecord.resetAt) {
    userRecord.count = 1;
    userRecord.resetAt = now + windowMs;
    return false;
  }

  userRecord.count++;
  return userRecord.count > limit;
}

export async function POST(request) {
  try {
    const supabase = await createClient();
    if (!supabase) return NextResponse.json({ error: "Admin panel is not configured" }, { status: 503 });
    if (!isAdminSupabaseConfigured()) return NextResponse.json({ error: "Admin panel is not configured" }, { status: 503 });

    // 1. Authenticate and authorize
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const role = user.user_metadata?.role || 'user';
    if (role !== 'owner' && role !== 'developer') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (isRateLimited(user.id)) {
      return NextResponse.json({ error: 'Too Many Requests. Please wait a minute.' }, { status: 429 });
    }

    // 2. Validate payload
    const body = await request.json();
    const validationResult = updateItemSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ error: 'Invalid input format' }, { status: 400 });
    }

    const { itemId, ...fields } = validationResult.data;
    const updates = Object.fromEntries(
      Object.entries(fields).filter(([, v]) => v !== undefined)
    );

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    // 3. Update the stored row, or provision a missing menu item on first save
    const { data: currentItem, error: fetchError } = await supabase
      .from('items')
      .select('id')
      .eq('id', itemId)
      .maybeSingle();

    if (fetchError) {
      return NextResponse.json({ error: 'Failed to load item' }, { status: 500 });
    }

    let updateError;
    if (currentItem) {
      ({ error: updateError } = await supabase
        .from('items')
        .update(updates)
        .eq('id', itemId));
    } else {
      const category = menuData.find((entry) =>
        (entry.items || []).some((item) => item.id === itemId)
      );
      const menuItem = category?.items?.find((item) => item.id === itemId);

      if (!menuItem) {
        return NextResponse.json({ error: 'Item not found' }, { status: 404 });
      }

      const adminClient = createAdminClient();
      ({ error: updateError } = await adminClient
        .from('items')
        .insert({
          id: itemId,
          category_id: category.id,
          price: null,
          image_url: menuItem.image || null,
          tags: menuItem.tags || [],
          is_trending: Boolean(menuItem.trending),
          is_available: true,
          name_tr: menuTr.items?.[itemId]?.name || menuItem.name?.tr || null,
          name_en: menuItem.name?.en || null,
          description_tr: menuTr.items?.[itemId]?.desc || menuItem.description?.tr || null,
          description_en: menuItem.description?.en || null,
          ...updates,
        }));
    }

    if (updateError) {
      console.error('Update item error:', updateError);
      return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
    }

    // 4. Refresh cached menu data across the site
    revalidateTag('menu-prices', { expire: 0 });
    revalidatePath('/');
    revalidatePath('/[lang]', 'page');
    revalidatePath('/api/prices');
    revalidatePath('/menu');
    revalidatePath('/[lang]/menu', 'page');
    revalidatePath('/dish/[id]', 'page');
    revalidatePath('/[lang]/dish/[id]', 'page');

    return NextResponse.json({
      success: true,
      message: 'Item updated successfully',
      data: { itemId, updates },
    });
  } catch (error) {
    console.error('Update item error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
