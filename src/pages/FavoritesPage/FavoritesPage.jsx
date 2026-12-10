import { Link } from 'react-router-dom';
import MovieGrid from '../../components/MovieGrid/MovieGrid';
import { useFavorites } from '../../context/useFavorites';
import styles from './FavoritesPage.module.scss';

function FavoritesPage() {
  const { favorites } = useFavorites();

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
        <MovieGrid movies={favorites} />
      )}
    </div>
  );
}

export default FavoritesPage;
