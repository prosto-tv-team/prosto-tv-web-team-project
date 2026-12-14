import { useState } from 'react';
import { getImageUrl } from '../../services/tmdb';
import styles from './MoviePoster.module.scss';

// eslint-disable-next-line react/prop-types
function MoviePoster({ posterPath, title, size = 'w500', className = '' }) {
  const [hasError, setHasError] = useState(false);
  const imageUrl = posterPath ? getImageUrl(posterPath, size) : null;
  const wrapperClassName = [styles.poster, className].filter(Boolean).join(' ');

  if (!imageUrl || hasError) {
    return (
      <div
        className={`${wrapperClassName} ${styles.fallback}`}
        role="img"
        aria-label={`Постер відсутній: ${title}`}
      >
        <span className={styles['fallback-icon']} aria-hidden="true">
          🎬
        </span>
        <span className={styles['fallback-title']}>{title}</span>
      </div>
    );
  }

  return (
    <div className={wrapperClassName}>
      <img
        className={styles.image}
        src={imageUrl}
        alt={`Постер фільму «${title}»`}
        loading="lazy"
        onError={() => setHasError(true)}
      />
    </div>
  );
}

export default MoviePoster;
