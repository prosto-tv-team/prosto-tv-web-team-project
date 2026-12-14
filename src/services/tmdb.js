const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
const DEFAULT_LANGUAGE = 'uk-UA'; // Можна змінити на 'en-US'

// Допоміжна функція для виконання запитів та обробки помилок
async function fetchFromTMDB(endpoint, params = {}) {
  if (!API_KEY) {
    throw new Error('API-ключ TMDB не знайдено. Перевірте файл .env');
  }

  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append('api_key', API_KEY);
  url.searchParams.append('language', DEFAULT_LANGUAGE);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value);
    }
  });

  try {
    const response = await fetch(url.toString());

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Невірний API-ключ TMDB (Помилка 401)');
      }
      if (response.status === 404) {
        throw new Error('Запитаний ресурс не знайдено (Помилка 404)');
      }
      throw new Error(`Помилка сервера TMDB: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
      throw new Error('Немає з’єднання з інтернетом. Перевірте мережу.');
    }
    throw error;
  }
}

/**
 * 1. Отримання популярних фільмів для першого екрану (за тиждень)
 * @param {number} page - номер сторінки (за замовчуванням 1)
 */
export async function getTrendingMovies(page = 1) {
  const data = await fetchFromTMDB('/trending/movie/week', { page });
  return data.results || [];
}

/**
 * 2. Пошук фільмів за пошуковим запитом
 * @param {string} query - пошуковий запит
 * @param {number} page - номер сторінки
 */
export async function searchMovies(query, page = 1) {
  if (!query || !query.trim()) {
    return [];
  }

  const data = await fetchFromTMDB('/search/movie', {
    query: query.trim(),
    page,
    include_adult: false,
  });

  if (!data.results || data.results.length === 0) {
    throw new Error(`За запитом "${query}" нічого не знайдено`);
  }

  return data.results;
}

/**
 * 3. Повна інформація про фільм (опис, рейтинг, актори)
 * @param {number|string} id - ID фільму
 */
export async function getMovieDetails(id) {
  if (!id) {
    throw new Error('Не вказано ID фільму');
  }

  return await fetchFromTMDB(`/movie/${id}`, {
    append_to_response: 'credits',
  });
}

/**
 * 4. Отримання ключа YouTube-трейлера для плеєра
 * @param {number|string} id - ID фільму
 * @returns {Promise<string|null>} ключ відео на YouTube або null, якщо трейлер не знайдено
 */
export async function getMovieVideos(id) {
  if (!id) {
    throw new Error('Не вказано ID фільму');
  }

  // Спочатку шукаємо відео обраною мовою (uk-UA)
  let data = await fetchFromTMDB(`/movie/${id}/videos`);
  let videos = data.results || [];

  // Якщо українською трейлера немає — робимо фолбек на англійську (en-US),
  // оскільки для більшості фільмів трейлери є лише англійською
  if (videos.length === 0) {
    const fallbackUrl = new URL(`${BASE_URL}/movie/${id}/videos`);
    fallbackUrl.searchParams.append('api_key', API_KEY);
    fallbackUrl.searchParams.append('language', 'en-US');

    const res = await fetch(fallbackUrl.toString());
    if (res.ok) {
      const fallbackData = await res.json();
      videos = fallbackData.results || [];
    }
  }

  // Шукаємо офіційний трейлер на YouTube
  const trailer =
    videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
    videos.find((v) => v.site === 'YouTube');

  return trailer ? trailer.key : null;
}

/**
 * 5. Отримання списку всіх доступних жанрів кіно
 */
export async function getGenres() {
  const data = await fetchFromTMDB('/genre/movie/list');
  return data.genres || [];
}

/**
 * утиліта для формування повного посилання на постер фільму
 * @param {string} path - поле poster_path з відповіді API
 * @param {string} size - розмір ('w300', 'w500', 'original')
 */
export function getImageUrl(path, size = 'w500') {
  if (!path) {
    return 'https://via.placeholder.com/500x750?text=No+Poster'; // Заглушка, якщо постера немає
  }
  return `https://image.tmdb.org/t/p/${size}${path}`;
}