import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient, isAdminSupabaseConfigured } from '@/lib/supabase/admin';
import { menuData } from '@/data/menuData';
import { revalidatePath, revalidateTag } from 'next/cache';
import { z } from 'zod';

const bulkPricesSchema = z.object({
  items: z
    .array(
      z.object({
        itemId: z.string().min(1).max(100).regex(/^[^<>'"]+$/, "Invalid characters detected"),
        newPrice: z.number().positive().max(1000000),
      })
    )
    .min(1)
    .max(100),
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

    // 2. Validate payload (accept string prices like update-price does)
    const body = await request.json();
    if (Array.isArray(body?.items)) {
      body.items = body.items.map((entry) => ({
        ...entry,
        newPrice: typeof entry?.newPrice === 'string' ? parseFloat(entry.newPrice) : entry?.newPrice,
      }));
    }

    const validationResult = bulkPricesSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json({ error: 'Invalid input format' }, { status: 400 });
    }

    const { items } = validationResult.data;
    const adminClient = createAdminClient();
    const results = [];
    const historyRows = [];

    // 3. Apply each price independently so one bad row never blocks the rest
    for (const { itemId, newPrice } of items) {
      const { data: currentItem, error: fetchError } = await supabase
        .from('items')
        .select('price')
        .eq('id', itemId)
        .maybeSingle();

      if (fetchError) {
        results.push({ itemId, ok: false, error: 'Failed to load item' });
        continue;
      }

      const category = menuData.find((entry) =>
        (entry.items || []).some((item) => item.id === itemId)
      );
      const menuItem = category?.items?.find((item) => item.id === itemId);

      if (!currentItem && !menuItem) {
        results.push({ itemId, ok: false, error: 'Item not found' });
        continue;
      }

      const oldPrice = currentItem?.price ?? newPrice;

      let updateError;
      if (currentItem) {
        ({ error: updateError } = await supabase
          .from('items')
          .update({ price: newPrice })
          .eq('id', itemId));
      } else {
        ({ error: updateError } = await adminClient.from('items').insert({
          id: itemId,
          category_id: category.id,
          price: newPrice,
          image_url: menuItem.image || null,
          tags: menuItem.tags || [],
          is_trending: Boolean(menuItem.trending),
          is_available: true,
        }));
      }

      if (updateError) {
        console.error('Bulk update error:', itemId, updateError);
        results.push({ itemId, ok: false, error: 'Failed to update price' });
        continue;
      }

      historyRows.push({
        item_id: itemId,
        old_price: oldPrice,
        new_price: newPrice,
        modified_by: user.id,
      });
      results.push({ itemId, ok: true, newPrice });
    }

    // 4. Log the price history for everything that saved
    if (historyRows.length > 0) {
      const { error: historyError } = await supabase.from('price_history').insert(historyRows);
      if (historyError) {
        console.error('Bulk history error:', historyError);
      }
    }

    // 5. Invalidate cached prices across the entire site (same set as update-price)
    revalidateTag('menu-prices', { expire: 0 });
    revalidatePath('/');
    revalidatePath('/[lang]', 'page');
    revalidatePath('/api/prices');
    revalidatePath('/menu');
    revalidatePath('/[lang]/menu', 'page');
    revalidatePath('/dish/[id]', 'page');
    revalidatePath('/[lang]/dish/[id]', 'page');

    return NextResponse.json({ success: true, results });
  } catch (error) {
    console.error('Bulk update prices error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
