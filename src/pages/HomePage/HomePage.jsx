import styles from './HomePage.module.scss';

function HomePage() {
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
        <p className={styles.muted}>
          Сітка карток фільмів (MovieCard) буде підключена тут після інтеграції
          TMDB API.
        </p>
      </section>

      <aside className={styles['right-column']} aria-label="Рекомендації">
        <div className={styles.panel}>
          <h2 className={styles['section-title']}>Популярне</h2>
          <p className={styles.muted}>Топ-пропозиції тижня.</p>
        </div>

        <div className={styles.panel}>
          <h2 className={styles['section-title']}>Рекламний блок</h2>
          <p className={styles.muted}>Тут могла б бути ваша реклама.</p>
        </div>
      </aside>
    </div>
  );
}

export default HomePage;
