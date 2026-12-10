import { Link } from 'react-router-dom';
import MoviePoster from '../MoviePoster/MoviePoster';
import RatingBadge from '../RatingBadge/RatingBadge';
import { getReleaseYear } from '../../utils/movieFormat';
import styles from './MovieMiniList.module.scss';

const SKELETON_COUNT = 4;

// Компактний список фільмів для бічних колонок
// eslint-disable-next-line react/prop-types
function MovieMiniList({ movies = [], isLoading = false }) {
  if (isLoading) {
    return (
      <ul className={styles.list} aria-busy="true" aria-label="Завантаження">
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <li key={index} className={styles.skeleton} />
        ))}
      </ul>
    );
  }

  return (
    <ul className={styles.list}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <Link to={`/movie/${movie.id}`} className={styles.item}>
            <MoviePoster
              posterPath={movie.poster_path}
              title={movie.title}
              size="w92"
              className={styles.poster}
            />
            <div className={styles.info}>
              <span className={styles.title}>{movie.title}</span>
              <span className={styles.meta}>
                <RatingBadge
                  voteAverage={movie.vote_average}
                  className={styles.rating}
                />
                {getReleaseYear(movie.release_date)}
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default MovieMiniList;
