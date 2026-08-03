import { NextResponse } from 'next/server';
import { fetchWallhavenWallpapers } from '@/services/wallhaven';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || 'cyberpunk';
    const wallpapers = await fetchWallhavenWallpapers(query);
    return NextResponse.json({ success: true, data: wallpapers });
  } catch (error: any) {
    console.error('Wallhaven Proxy API Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch Wallhaven API wallpapers' },
      { status: 500 }
    );
  }
}
