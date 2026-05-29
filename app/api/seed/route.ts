import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// Service Role Key — только на сервере, никогда во фронте!
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const SHIKI_HEADERS = {
  'User-Agent': 'AnimeClub/1.0 (твой@email.com)', // замени на свой email
};

// Shikimori: статус → наш статус
function mapStatus(s: string): 'ongoing' | 'completed' | 'announced' {
  return s === 'ongoing' ? 'ongoing' : s === 'anons' ? 'announced' : 'completed';
}

// Shikimori: kind → наш type
function mapType(k: string): string {
  const map: Record<string, string> = {
    tv: 'tv', movie: 'movie', ova: 'ova',
    ona: 'ona', special: 'special',
  };
  return map[k] || 'tv';
}

// Определяем сезон по дате выхода
function getSeason(airedOn: string | null): string | null {
  if (!airedOn) return null;
  const date = new Date(airedOn);
  const month = date.getMonth() + 1; // 1-12
  const year = date.getFullYear();
  const season =
    month <= 3 ? 'winter' :
    month <= 6 ? 'spring' :
    month <= 9 ? 'summer' : 'fall';
  return `${season}_${year}`;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pages = Math.min(parseInt(searchParams.get('pages') || '3'), 10); // макс 10 страниц
  const kind = searchParams.get('kind') || 'tv'; // tv, movie, ova

  let imported = 0;
  let skipped = 0;
  let errors = 0;

  for (let page = 1; page <= pages; page++) {
    // Список аниме (50 за раз — максимум у Shikimori)
    const listRes = await fetch(
      `https://shikimori.one/api/animes?limit=50&page=${page}&order=popularity&kind=${kind}&score=6`,
      { headers: SHIKI_HEADERS }
    );

    if (!listRes.ok) {
      console.error(`Shikimori list error page ${page}:`, listRes.status);
      break;
    }

    const list = await listRes.json();

    for (const item of list) {
      // Пропускаем если уже есть
      const { count } = await supabase
        .from('anime')
        .select('id', { count: 'exact', head: true })
        .eq('shikimori_id', item.id);

      if (count && count > 0) {
        skipped++;
        continue;
      }

      // Получаем детальную инфу (описание, студия, жанры)
      const detailRes = await fetch(
        `https://shikimori.one/api/animes/${item.id}`,
        { headers: SHIKI_HEADERS }
      );

      if (!detailRes.ok) {
        errors++;
        continue;
      }

      const detail = await detailRes.json();

      // Чистим описание от тегов и бб-кодов
      const description = detail.description
        ? detail.description
            .replace(/\[.*?\]/g, '')  // [b], [i] и т.д.
            .replace(/<[^>]*>/g, '')   // html теги
            .trim()
        : null;

      const animeRow = {
        shikimori_id:   item.id,
        title_romaji:   item.name,
        title_ru:       item.russian || null,
        description:    description,
        poster_url:     item.image?.original
                          ? `https://shikimori.one${item.image.original}`
                          : null,
        release_year:   item.aired_on ? parseInt(item.aired_on) : null,
        status:         mapStatus(item.status),
        type:           mapType(item.kind),
        total_episodes: item.episodes || null,
        average_rating: item.score ? parseFloat(item.score) : 0,
        studio:         detail.studios?.[0]?.name || null,
        season:         getSeason(item.aired_on),
        age_rating:     detail.rating || null,  // g, pg, pg_13, r, r_plus, rx
        trailer_url:    detail.videos?.[0]?.url || null,
      };

      const { error: insertError } = await supabase
        .from('anime')
        .insert(animeRow);

      if (insertError) {
        console.error(`Ошибка вставки ${item.name}:`, insertError.message);
        errors++;
      } else {
        imported++;

        // Добавляем жанры
        if (detail.genres?.length) {
          for (const g of detail.genres) {
            // Добавляем жанр если нет
            await supabase.from('genres').upsert({
              name_ru: g.russian || g.name,
              slug: g.name.toLowerCase().replace(/\s+/g, '-'),
            }, { onConflict: 'slug' });

            // Получаем ID жанра
            const { data: genre } = await supabase
              .from('genres')
              .select('id')
              .eq('slug', g.name.toLowerCase().replace(/\s+/g, '-'))
              .single();

            if (genre) {
              const { data: animeData } = await supabase
                .from('anime')
                .select('id')
                .eq('shikimori_id', item.id)
                .single();

              if (animeData) {
                await supabase.from('anime_genres').upsert({
                  anime_id: animeData.id,
                  genre_id: genre.id,
                }, { onConflict: 'anime_id,genre_id' });
              }
            }
          }
        }
      }

      // Shikimori rate limit: 90 запросов / минуту
      await new Promise(r => setTimeout(r, 700));
    }

    console.log(`Страница ${page}/${pages}: импортировано ${imported}, пропущено ${skipped}`);
  }

  return NextResponse.json({
    success: true,
    imported,
    skipped,
    errors,
    message: `Готово! Импортировано: ${imported}, пропущено: ${skipped}, ошибок: ${errors}`,
  });
}