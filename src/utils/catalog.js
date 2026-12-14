export const DEFAULT_SORT = 'popularity.desc';

export const SORT_OPTIONS = [
  { value: 'popularity.desc', label: 'За популярністю' },
  { value: 'vote_average.desc', label: 'За рейтингом ⭐️' },
  { value: 'primary_release_date.desc', label: 'За датою виходу' },
];

const FIRST_MOVIE_YEAR = 1950;
const YEAR_PATTERN = /^\d{4}$/;

// Роки від поточного до 1950-го для випадаючого списку
export function getYearOptions() {
  const currentYear = new Date().getFullYear();
  const years = [];

  for (let year = currentYear; year >= FIRST_MOVIE_YEAR; year -= 1) {
    years.push(String(year));
  }
  return years;
}

// Читає й нормалізує ?q=&genre=&year=&sort= з адреси
export function parseCatalogParams(searchParams) {
  const genre = Number(searchParams.get('genre'));
  const year = searchParams.get('year') ?? '';
  const sort = searchParams.get('sort');

  return {
    query: (searchParams.get('q') ?? '').trim(),
    genreId: Number.isInteger(genre) && genre > 0 ? genre : null,
    year: YEAR_PATTERN.test(year) ? year : '',
    sort: SORT_OPTIONS.some((option) => option.value === sort)
      ? sort
      : DEFAULT_SORT,
  };
}

// Клієнтські фільтр і сортування — лише для результатів пошуку
export function filterByGenre(movies, genreId) {
  if (!genreId) {
    return movies;
  }
  return movies.filter((movie) => movie.genre_ids?.includes(genreId));
}

export function sortMovies(movies, sort) {
  const sorted = [...movies];

  switch (sort) {
    case 'vote_average.desc':
      return sorted.sort((a, b) => b.vote_average - a.vote_average);
    case 'primary_release_date.desc':
      // Фільми без дати — в кінець
      return sorted.sort((a, b) =>
        (b.release_date || '').localeCompare(a.release_date || ''),
      );
    default:
      return sorted.sort((a, b) => b.popularity - a.popularity);
  }
}
