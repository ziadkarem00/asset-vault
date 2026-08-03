/**
 * Wallhaven API Client Service
 * Fetches high-resolution wallpapers from Wallhaven API (https://wallhaven.cc/api/v1/search).
 * Automatically injects the WALLHAVEN_API_KEY query parameter / header.
 */

export interface WallhavenSearchResult {
  id: string;
  url: string;
  short_url: string;
  views: number;
  favorites: number;
  dimension_x: number;
  dimension_y: number;
  resolution: string;
  file_size: number;
  file_type: string;
  created_at: string;
  path: string;
  thumbs: {
    large: string;
    original: string;
    small: string;
  };
}

export async function fetchWallhavenWallpapers(
  query: string = 'cyberpunk'
): Promise<WallhavenSearchResult[]> {
  const apiKey =
    process.env.WALLHAVEN_API_KEY ||
    process.env.NEXT_PUBLIC_WALLHAVEN_API_KEY ||
    '';

  const params = new URLSearchParams({
    q: query,
    sorting: 'views',
    order: 'desc',
    purity: '100', // SFW wallpapers
  });

  if (apiKey && apiKey !== 'your_api_key_here') {
    params.append('apikey', apiKey);
  }

  const url = `https://wallhaven.cc/api/v1/search?${params.toString()}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (apiKey && apiKey !== 'your_api_key_here') {
    headers['X-API-Key'] = apiKey;
  }

  const response = await fetch(url, {
    headers,
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Wallhaven API request failed with status: ${response.status}`);
  }

  const data = await response.json();
  return data.data || [];
}
