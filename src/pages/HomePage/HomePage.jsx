import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Filters from '../../components/Filters/Filters';
import LoadMoreButton from '../../components/LoadMoreButton/LoadMoreButton';
import MovieGrid from '../../components/MovieGrid/MovieGrid';
import SearchBar from '../../components/SearchBar/SearchBar';
import SidePanels from '../../components/SidePanels/SidePanels';
import SortSelect from '../../components/SortSelect/SortSelect';
import { useFetch } from '../../hooks/useFetch';
import { useMovieCatalog } from '../../hooks/useMovieCatalog';
import { getGenres } from '../../services/tmdb';
import {
  DEFAULT_SORT,
  filterByGenre,
  parseCatalogParams,
  sortMovies,
} from '../../utils/catalog';
import styles from './HomePage.module.scss';

function HomePage() {
  // Пошук, фільтри й сортування зберігаються в адресі (?q=&genre=&year=&sort=):
  // так вони переживають перехід на сторінку фільму й кнопку «Назад»
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(() => parseCatalogParams(searchParams), [searchParams]);
  const { query, genreId, year, sort } = filters;
  const isSearch = query !== '';

  const {
    data: genres,
    isLoading: isGenresLoading,
    error: genresError,
  } = useFetch(getGenres, []);

  const {
    movies,
    isLoading,
    isLoadingMore,
    error,
    loadMoreError,
    hasMore,
    loadMore,
    reload,
  } = useMovieCatalog(filters);

  // replace: щоб кожен клік по фільтру не засмічував історію браузера
  const updateParams = useCallback(
    (changes) => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);

          Object.entries(changes).forEach(([key, value]) => {
            if (value === null || value === '') {
              next.delete(key);
            } else {
              next.set(key, String(value));
            }
          });
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const handleSearch = useCallback((value) => updateParams({ q: value }), [updateParams]);
  const handleGenreChange = (value) => updateParams({ genre: value });
  const handleYearChange = (value) => updateParams({ year: value });
  const handleSortChange = (value) =>
    updateParams({ sort: value === DEFAULT_SORT ? null : value });
  const resetFilters = () => updateParams({ genre: null, year: null });
  const resetAll = () => setSearchParams({}, { replace: true });

  // Під час пошуку TMDB не вміє фільтрувати за жанром і сортувати,
  // тож для завантажених фільмів це робимо тут.
  const visibleMovies = useMemo(() => {
    if (!isSearch) {
      return movies;
    }
    return sortMovies(filterByGenre(movies, genreId), sort);
  }, [movies, isSearch, genreId, sort]);

  const isEmpty = !isLoading && !error && visibleMovies.length === 0;

  const summary = (() => {
    if (isLoading || error) {
      return '';
    }
    return isSearch
      ? `За запитом «${query}» показано фільмів: ${visibleMovies.length}`
      : `Показано фільмів: ${visibleMovies.length}`;
  })();

  const renderEmpty = () => {
    // Жанр у пошуку фільтрується серед уже завантажених сторінок
    const canLoadMore = isSearch && genreId && hasMore;

    return (
      <div className={styles.empty} role="status">
        <p className={styles['empty-title']}>
          {canLoadMore
            ? 'Серед завантажених результатів немає фільмів цього жанру'
            : isSearch
              ? `За запитом «${query}» нічого не знайдено`
              : 'За цими фільтрами фільмів не знайдено'}
        </p>
        <p className={styles.muted}>
          {canLoadMore
            ? 'Завантажте наступні сторінки або зніміть жанр.'
            : 'Перевірте написання або послабте фільтри.'}
        </p>
        <button type="button" className={styles['empty-action']} onClick={resetAll}>
          Скинути пошук і фільтри
        </button>
      </div>
    );
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Фільтри">
        <Filters
          genres={genres ?? []}
          isGenresLoading={isGenresLoading}
          genresError={genresError}
          genreId={genreId}
          year={year}
          onGenreChange={handleGenreChange}
          onYearChange={handleYearChange}
          onReset={resetFilters}
        />
      </aside>

      <section className={styles.catalog} aria-label="Каталог фільмів">
        <div className={styles.toolbar}>
          <h1 className={styles['section-title']}>Каталог фільмів</h1>
          <p className={styles.muted} aria-live="polite">
            {summary}
          </p>
        </div>

        <div className={styles.controls}>
          <SearchBar value={query} onSearch={handleSearch} />
          <SortSelect value={sort} onChange={handleSortChange} />
        </div>

        {isEmpty ? (
          renderEmpty()
        ) : (
          <MovieGrid movies={visibleMovies} isLoading={isLoading} error={error} />
        )}

        {error && (
          <div className={styles.retry}>
            <button type="button" className={styles['empty-action']} onClick={reload}>
              Спробувати ще раз
            </button>
          </div>
        )}

        {hasMore && (
          <LoadMoreButton
            onClick={loadMore}
            isLoading={isLoadingMore}
            error={loadMoreError}
          />
        )}
      </section>

      <SidePanels />
    </div>
  );
}

export default HomePage;
