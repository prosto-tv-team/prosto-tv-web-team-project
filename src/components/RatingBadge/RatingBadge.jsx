import { formatRating } from '../../utils/movieFormat';
import styles from './RatingBadge.module.scss';

const HIGH_RATING = 7;
const MEDIUM_RATING = 5;

function getRatingLevel(voteAverage) {
  if (voteAverage >= HIGH_RATING) {
    return 'high';
  }

  if (voteAverage >= MEDIUM_RATING) {
    return 'medium';
  }

  return voteAverage > 0 ? 'low' : 'none';
}

// eslint-disable-next-line react/prop-types
function RatingBadge({ voteAverage, className = '' }) {
  const level = getRatingLevel(voteAverage);

  return (
    <span
      className={[styles.badge, styles[level], className]
        .filter(Boolean)
        .join(' ')}
      aria-label={`Рейтинг ${formatRating(voteAverage)} з 10`}
    >
      <span aria-hidden="true">★</span>
      {formatRating(voteAverage)}
    </span>
  );
}

export default RatingBadge;
