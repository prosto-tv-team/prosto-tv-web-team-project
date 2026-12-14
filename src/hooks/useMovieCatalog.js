import { useCallback, useEffect, useRef, useState } from 'react';
import { discoverMovies, searchMoviesPage } from '../services/tmdb';

const INITIAL_STATE = {
  movies: [],
  page: 0,
  totalPages: 0,
  isLoading: true,
  isLoadingMore: false,
  error: null,
  loadMoreError: null,
};

function fetchPage({ query, genreId, year, sort }, page) {
  return query
    ? searchMoviesPage(query, page, { year })
    : discoverMovies({ page, genreId, year, sort });
}

// Каталог фільмів із пагінацією «Завантажити ще».
// Зміна запиту, жанру, року чи сортування скидає список і вантажить першу сторінку;
// застарілі відповіді (користувач уже змінив фільтр) ігноруються.
export function useMovieCatalog({ query, genreId, year, sort }) {
  const [state, setState] = useState(INITIAL_STATE);
  const [reloadKey, setReloadKey] = useState(0);
  const requestIdRef = useRef(0);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    requestIdRef.current += 1;
    const requestId = requestIdRef.current;

    setState(INITIAL_STATE);

    fetchPage({ query, genreId, year, sort }, 1)
      .then(({ results, totalPages }) => {
        if (requestId === requestIdRef.current) {
          setState({
            ...INITIAL_STATE,
            movies: results,
            page: 1,
            totalPages,
            isLoading: false,
          });
        }
      })
      .catch((error) => {
        if (requestId === requestIdRef.current) {
          setState({ ...INITIAL_STATE, isLoading: false, error: error.message });
        }
      });
  }, [query, genreId, year, sort, reloadKey]);

  const loadMore = useCallback(() => {
    const current = stateRef.current;

    if (current.isLoading || current.isLoadingMore || current.page >= current.totalPages) {
      return;
    }

    const requestId = requestIdRef.current;
    const nextPage = current.page + 1;

    setState((previous) => ({ ...previous, isLoadingMore: true, loadMoreError: null }));

    fetchPage({ query, genreId, year, sort }, nextPage)
      .then(({ results }) => {
        if (requestId !== requestIdRef.current) {
          return;
        }
        setState((previous) => {
          // TMDB іноді повторює фільм на сусідніх сторінках — відсіюємо дублі
          const knownIds = new Set(previous.movies.map((movie) => movie.id));
          const fresh = results.filter((movie) => !knownIds.has(movie.id));

          return {
            ...previous,
            movies: [...previous.movies, ...fresh],
            page: nextPage,
            isLoadingMore: false,
          };
        });
      })
      .catch((error) => {
        if (requestId === requestIdRef.current) {
          setState((previous) => ({
            ...previous,
            isLoadingMore: false,
            loadMoreError: error.message,
          }));
        }
      });
  }, [query, genreId, year, sort]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  return {
    movies: state.movies,
    isLoading: state.isLoading,
    isLoadingMore: state.isLoadingMore,
    error: state.error,
    loadMoreError: state.loadMoreError,
    hasMore: !state.isLoading && !state.error && state.page < state.totalPages,
    loadMore,
    reload,
  };
}
