import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// ─── Интерфейсы ───────────────────────────────────────────────────────────────

export interface Genre {
  id: string;
  name_ru: string;
  slug: string;
}

export interface Episode {
  id: string;
  anime_id: string;
  episode_number: number;
  season_number: number;
  title_ru: string | null;
  video_url: string | null;
  thumbnail_url: string | null;
  created_at: string;
}

export interface Anime {
  id: string;
  // Названия
  title_romaji: string;
  title_ru: string | null;
  // Медиа
  poster_url: string | null;
  banner_url: string | null;
  trailer_url: string | null;
  // Описание
  description: string | null;
  // Классификация
  type: 'tv' | 'movie' | 'ova' | 'ona' | 'special' | null;
  status: 'ongoing' | 'completed' | 'announced' | null;
  age_rating: string | null;
  season: string | null;           // 'spring_2024', 'fall_2023'
  // Детали
  release_year: number | null;
  total_episodes: number | null;
  studio: string | null;
  // Статистика
  average_rating: number | null;
  views_count: number | null;
  // Внешние ID
  shikimori_id: number | null;
  anilist_id: number | null;
  kodik_id: string | null;
  // Мета
  created_at: string;
  // Джойны (опционально)
  anime_genres?: { genres: Genre }[];
  episodes?: Episode[];
}

// ─── Запросы ──────────────────────────────────────────────────────────────────

export interface AnimeListOptions {
  page?: number;
  limit?: number;
  status?: 'ongoing' | 'completed' | 'announced';
  type?: 'tv' | 'movie' | 'ova' | 'ona' | 'special';
  search?: string;
  genreSlug?: string;
  orderBy?: 'views_count' | 'average_rating' | 'created_at' | 'release_year';
}

export async function getAnimeList(
  options: AnimeListOptions = {}
): Promise<{ data: Anime[]; total: number }> {
  const {
    page = 1,
    limit = 24,
    status,
    type,
    search,
    orderBy = 'views_count',
  } = options;

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from('anime')
    .select('*, anime_genres(genres(id, name_ru, slug))', { count: 'exact' })
    .order(orderBy, { ascending: false, nullsFirst: false })
    .range(from, to);

  if (status) query = query.eq('status', status);
  if (type)   query = query.eq('type', type);
  
  // Поиск по русскому и романдзи
  if (search) {
    query = query.or(
      `title_ru.ilike.%${search}%,title_romaji.ilike.%${search}%`
    );
  }

  const { data, error, count } = await query;

  if (error) {
    console.error('getAnimeList error:', error.message);
    return { data: [], total: 0 };
  }

  return { data: (data as Anime[]) || [], total: count || 0 };
}

export async function getAnimeById(id: string): Promise<Anime | null> {
  const { data, error } = await supabase
    .from('anime')
    .select(`
      *,
      anime_genres(genres(id, name_ru, slug)),
      episodes(
        id, episode_number, season_number,
        title_ru, video_url, thumbnail_url
      )
    `)
    .eq('id', id)
    .single();

  if (error) {
    console.error('getAnimeById error:', error.message);
    return null;
  }

  // Сортируем серии по номеру
  if (data?.episodes) {
    data.episodes.sort(
      (a: Episode, b: Episode) => a.episode_number - b.episode_number
    );
  }

  // Счётчик просмотров (не блокирует рендер)
  supabase.rpc('increment_views', { anime_id: id }).then();

  return data as Anime;
}

// Онгоинги для главной страницы
export async function getOngoingAnime(limit = 10): Promise<Anime[]> {
  const { data } = await supabase
    .from('anime')
    .select('id, title_ru, title_romaji, poster_url, average_rating, total_episodes')
    .eq('status', 'ongoing')
    .order('views_count', { ascending: false, nullsFirst: false })
    .limit(limit);

  return (data as Anime[]) || [];
}

// Поиск (для строки поиска)
export async function searchAnime(query: string, limit = 10): Promise<Anime[]> {
  if (!query.trim()) return [];

  const { data } = await supabase
    .from('anime')
    .select('id, title_ru, title_romaji, poster_url, release_year, type')
    .or(`title_ru.ilike.%${query}%,title_romaji.ilike.%${query}%`)
    .limit(limit);

  return (data as Anime[]) || [];
}

// Похожие аниме (по студии или году)
export async function getSimilarAnime(
  anime: Anime,
  limit = 6
): Promise<Anime[]> {
  const { data } = await supabase
    .from('anime')
    .select('id, title_ru, title_romaji, poster_url, average_rating')
    .neq('id', anime.id)
    .eq('studio', anime.studio || '')
    .limit(limit);

  return (data as Anime[]) || [];
}