import { useCallback, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import MoviePoster from '../../components/MoviePoster/MoviePoster';
import RatingBadge from '../../components/RatingBadge/RatingBadge';
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton';
import MovieMiniList from '../../components/MovieMiniList/MovieMiniList';
import SidePanels from '../../components/SidePanels/SidePanels';
import { useFetch } from '../../hooks/useFetch';
import {
  getMovieDetails,
  getMovieVideos,
  getTrendingMovies,
} from '../../mocks/tmdbMock';
import {
  formatRuntime,
  getReleaseYear,
  pickTrailerKey,
} from '../../utils/movieFormat';
import styles from './MovieDetailsPage.module.scss';

const MORE_MOVIES_COUNT = 6;

async function loadMovie(movieId) {
  const [details, videos] = await Promise.all([
    getMovieDetails(movieId),
    getMovieVideos(movieId),
  ]);

  return { ...details, trailerKey: pickTrailerKey(videos) };
}

function MovieDetailsPage() {
  const { id } = useParams();
  const load = useCallback(() => loadMovie(id), [id]);

  // Новий фільм відкриваємо з початку сторінки
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const { data: movie, isLoading, error } = useFetch(load, [load]);
  const { data: trending, isLoading: isTrendingLoading } = useFetch(
    getTrendingMovies,
    [],
  );
  const moreMovies = (trending ?? [])
    .filter((item) => item.id !== Number(id))
    .slice(0, MORE_MOVIES_COUNT);

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Ще подивитися">
        <h2 className={styles['section-title']}>Ще подивитися</h2>
        <MovieMiniList movies={moreMovies} isLoading={isTrendingLoading} />
      </aside>

      <div className={styles.container}>
        <Link to="/" className={styles['back-link']}>
          ← Назад до каталогу
        </Link>

        {isLoading && (
          <section
            className={`${styles.card} ${styles.skeleton}`}
            aria-busy="true"
            aria-label="Завантаження фільму"
          >
            <div className={styles['skeleton-poster']} />
            <div className={styles.info}>
              <div className={styles['skeleton-line']} />
              <div className={styles['skeleton-line']} />
            </div>
          </section>
        )}

        {error && (
          <section className={styles.card} role="alert">
            <h1>Фільм не знайдено</h1>
            <p className={styles.muted}>{error}</p>
          </section>
        )}

        {movie && (
          <section className={styles.card}>
            <div className={styles.hero}>
              <MoviePoster
                posterPath={movie.poster_path}
                title={movie.title}
                className={styles.poster}
              />

              <div className={styles.info}>
                <h1 className={styles.title}>{movie.title}</h1>

                <div className={styles.meta}>
                  <RatingBadge voteAverage={movie.vote_average} />
                  <span>{getReleaseYear(movie.release_date)}</span>
                  {formatRuntime(movie.runtime) && (
                    <span>{formatRuntime(movie.runtime)}</span>
                  )}
                </div>

                {movie.genres.length > 0 && (
                  <ul className={styles.genres} aria-label="Жанри">
                    {movie.genres.map((genre) => (
                      <li key={genre.id} className={styles.genre}>
                        {genre.name}
                      </li>
                    ))}
                  </ul>
                )}

                <p className={styles.overview}>
                  {movie.overview || 'Опис відсутній.'}
                </p>

                <FavoriteButton
                  movie={movie}
                  variant="full"
                  className={styles.favorite}
                />
              </div>
            </div>

            <h2 className={styles['section-title']}>Трейлер</h2>
            {movie.trailerKey ? (
              <div className={styles.player}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${movie.trailerKey}`}
                  title={`Трейлер фільму «${movie.title}»`}
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : (
              <div className={styles['player-slot']}>
                Трейлер для цього фільму недоступний.
              </div>
            )}
          </section>
        )}
      </div>

      <SidePanels />
    </div>
  );
}

export default MovieDetailsPage;
