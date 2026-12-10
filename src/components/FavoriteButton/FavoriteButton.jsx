import { useFavorites } from '../../context/useFavorites';
import styles from './FavoriteButton.module.scss';

// Зберігаємо в «Обраному» лише поля, потрібні для картки
function toFavoriteItem(movie) {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    release_date: movie.release_date,
    vote_average: movie.vote_average,
  };
}

// eslint-disable-next-line react/prop-types
function FavoriteButton({ movie, variant = 'icon', className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  // eslint-disable-next-line react/prop-types
  const { id, title } = movie;
  const isActive = isFavorite(id);
  const actionLabel = isActive
    ? `Прибрати «${title}» з обраного`
    : `Додати «${title}» в обране`;

  return (
    <button
      type="button"
      className={[
        styles.button,
        styles[variant],
        isActive ? styles.active : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-pressed={isActive}
      aria-label={variant === 'icon' ? actionLabel : undefined}
      title={actionLabel}
      onClick={() => toggleFavorite(toFavoriteItem(movie))}
    >
      <span className={styles.heart} aria-hidden="true">
        {isActive ? '❤️' : '🤍'}
      </span>
      {variant === 'full' && (
        <span>{isActive ? 'В обраному' : 'В обране'}</span>
      )}
    </button>
  );
}

export default FavoriteButton;
