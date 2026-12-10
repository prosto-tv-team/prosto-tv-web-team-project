import MovieGrid from '../../components/MovieGrid/MovieGrid';
import SidePanels from '../../components/SidePanels/SidePanels';
import { useFetch } from '../../hooks/useFetch';
import { getTrendingMovies } from '../../mocks/tmdbMock';
import styles from './HomePage.module.scss';

function HomePage() {
  const { data: movies, isLoading, error } = useFetch(getTrendingMovies, []);

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar} aria-label="Фільтри">
        <h2 className={styles['section-title']}>Фільтри</h2>
        <p className={styles.muted}>
          Слот для фільтрів за жанром, роком та рейтингом.
        </p>
      </aside>

      <section className={styles.catalog} aria-label="Каталог фільмів">
        <div className={styles['search-bar']}>
          <h1 className={styles['section-title']}>Каталог фільмів</h1>
          <span className={styles.muted}>Слот для пошуку та сортування</span>
        </div>
        <MovieGrid movies={movies ?? []} isLoading={isLoading} error={error} />
      </section>

      <SidePanels />
    </div>
  );
}

export default HomePage;
