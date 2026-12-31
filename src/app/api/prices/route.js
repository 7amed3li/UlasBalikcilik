import { NextResponse } from 'next/server';
import { getLivePricesMap } from '@/lib/services/priceService';

// Prices change only through the admin panel, which revalidates this
// path and the menu-prices tag immediately. Between edits the CDN
// serves this response for an hour instead of hitting the origin (and
// the database cache) on every visitor's price refresh.
export const revalidate = 3600;

export async function GET() {
  try {
    const pricesMap = await getLivePricesMap();
    if (!pricesMap || Object.keys(pricesMap).length === 0) {
      return NextResponse.json(
        { success: false, error: 'Prices unavailable' },
        { status: 503, headers: { 'Cache-Control': 'no-store' } }
      );
    }
    return NextResponse.json(
      { success: true, data: pricesMap },
      {
        headers: {
          'Cache-Control':
            'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch (error) {
    console.error("API /api/prices error:", error);
    return NextResponse.json(
      { success: false, error: 'Failed to load prices' },
      {
        status: 500,
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  }
}
