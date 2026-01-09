const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;

interface FetchOptions extends RequestInit {
  params?: Record<string, any>;
}

async function fetchAPI(path: string, options: FetchOptions = {}) {
  const { params, ...fetchOptions } = options;

  const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
  const url = `${STRAPI_URL}/api${path}${queryString}`;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(STRAPI_API_TOKEN && { Authorization: `Bearer ${STRAPI_API_TOKEN}` }),
    ...fetchOptions.headers,
  };

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers,
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching from Strapi: ${path}`, error);
    throw error;
  }
}

// Activity types
export interface Activity {
  id: number;
  documentId: string;
  title: string;
  description: any;
  date: string;
  images?: {
    id: number;
    url: string;
    alternativeText: string | null;
    width: number;
    height: number;
  }[];
  publishedAt: string;
}

export interface Article {
  id: number;
  documentId: string;
  title: string;
  content: any;
  date: string;
  images?: {
    id: number;
    url: string;
    alternativeText: string | null;
    width: number;
    height: number;
  };
  publishedAt: string;
}

// Get all activities
export async function getActivities(locale = 'ar'): Promise<Activity[]> {
  const data = await fetchAPI('/activities', {
    params: {
      'populate': 'images',
      'sort[0]': 'date:desc',
      'pagination[pageSize]': 100,
      'locale': locale,
    },
  });
  return data.data || [];
}

// Get single activity
export async function getActivity(documentId: string, locale = 'ar'): Promise<Activity | null> {
  try {
    const data = await fetchAPI(`/activities/${documentId}`, {
      params: {
        'populate': 'images',
        'locale': locale,
      },
    });
    return data.data || null;
  } catch (error) {
    return null;
  }
}

// Get all articles (news)
export async function getArticles(locale = 'ar'): Promise<Article[]> {
  const data = await fetchAPI('/articles', {
    params: {
      'populate': 'images',
      'sort[0]': 'date:desc',
      'pagination[pageSize]': 100,
      'locale': locale,
    },
  });
  return data.data || [];
}

// Get single article
export async function getArticle(documentId: string, locale = 'ar'): Promise<Article | null> {
  try {
    const data = await fetchAPI(`/articles/${documentId}`, {
      params: {
        'populate': 'images',
        'locale': locale,
      },
    });
    return data.data || null;
  } catch (error) {
    return null;
  }
}

// Helper to get full image URL
export function getStrapiMedia(url: string | undefined): string {
  if (!url) return '/placeholder.jpg';
  if (url.startsWith('http')) return url;
  return `${STRAPI_URL}${url}`;
}
