import MovieMiniList from '../MovieMiniList/MovieMiniList';
import { useFetch } from '../../hooks/useFetch';
import { getTrendingMovies } from '../../mocks/tmdbMock';
import styles from './SidePanels.module.scss';

const POPULAR_COUNT = 5;

function pickTopRated(movies) {
  return [...movies]
    .sort((a, b) => b.vote_average - a.vote_average)
    .slice(0, POPULAR_COUNT);
}

// Права колонка за схемою: «Популярне» та рекламний блок
function SidePanels() {
  const { data: movies, isLoading } = useFetch(getTrendingMovies, []);

  return (
    <aside className={styles.column} aria-label="Рекомендації">
      <section className={styles.panel}>
        <h2 className={styles.title}>Популярне</h2>
        <MovieMiniList
          movies={movies ? pickTopRated(movies) : []}
          isLoading={isLoading}
        />
      </section>

      <section
        className={`${styles.panel} ${styles.ad}`}
        aria-label="Рекламний блок"
      >
        <span className={styles['ad-label']}>Реклама</span>
        <p className={styles['ad-text']}>Тут могла б бути ваша реклама</p>
      </section>
    </aside>
  );
}

export default SidePanels;
