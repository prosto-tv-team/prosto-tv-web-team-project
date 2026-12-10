/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import MoviePoster from '../MoviePoster/MoviePoster';
import RatingBadge from '../RatingBadge/RatingBadge';
import FavoriteButton from '../FavoriteButton/FavoriteButton';
import { getReleaseYear } from '../../utils/movieFormat';
import styles from './MovieCard.module.scss';

function MovieCard({ movie }) {
  const {
    id,
    title,
    poster_path: posterPath,
    release_date: releaseDate,
    vote_average: voteAverage,
  } = movie;

  return (
    <article className={styles.card}>
      <Link to={`/movie/${id}`} className={styles.link}>
        <MoviePoster posterPath={posterPath} title={title} size="w342" />
        <div className={styles.info}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.year}>{getReleaseYear(releaseDate)}</span>
        </div>
      </Link>

      <RatingBadge voteAverage={voteAverage} className={styles.rating} />
      <FavoriteButton movie={movie} className={styles.favorite} />
    </article>
  );
}

export default MovieCard;
