import { Link } from 'react-router-dom';
import { useFavorites } from '../../context/useFavorites';
import styles from './FavoritesPage.module.scss';

function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Обрані фільми</h1>
        <span className={styles.muted}>Збережено: {favorites.length}</span>
      </div>

      {favorites.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.muted}>
            Ваш список обраних фільмів поки порожній.
          </p>
          <Link to="/" className={styles['primary-link']}>
            Перейти до каталогу
          </Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {favorites.map((movie) => (
            <article key={movie.id} className={styles['item-card']}>
              <Link to={`/movie/${movie.id}`} className={styles['item-title']}>
                {movie.title || `Фільм #${movie.id}`}
              </Link>
              <button
                type="button"
                className={styles['remove-btn']}
                onClick={() => removeFavorite(movie.id)}
              >
                Видалити з обраного
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
