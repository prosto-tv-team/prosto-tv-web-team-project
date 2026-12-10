/* eslint-disable react/prop-types */
import MovieCard from '../MovieCard/MovieCard';
import MovieCardSkeleton from '../MovieCardSkeleton/MovieCardSkeleton';
import styles from './MovieGrid.module.scss';

const SKELETON_COUNT = 8;

function MovieGrid({
  movies = [],
  isLoading = false,
  error = null,
  emptyText = 'Фільмів не знайдено.',
}) {
  if (error) {
    return (
      <p className={styles.message} role="alert">
        Не вдалося завантажити фільми: {error}
      </p>
    );
  }

  if (isLoading) {
    return (
      <div
        className={styles.grid}
        aria-busy="true"
        aria-label="Завантаження фільмів"
      >
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <MovieCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (movies.length === 0) {
    return <p className={styles.message}>{emptyText}</p>;
  }

  return (
    <div className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieGrid;
