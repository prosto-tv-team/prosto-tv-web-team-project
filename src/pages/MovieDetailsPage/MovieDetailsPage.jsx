import { Link, useParams } from 'react-router-dom';
import styles from './MovieDetailsPage.module.scss';

function MovieDetailsPage() {
  const { id } = useParams();

  return (
    <div className={styles.container}>
      <Link to="/" className={styles['back-link']}>
        ← Назад до каталогу
      </Link>

      <section className={styles.card}>
        <h1>Деталі фільму #{id}</h1>
        <p className={styles.muted}>
          Тут відображатимуться постер, опис сюжету, рейтинг, актори та кнопка
          додавання в обране, отримані з TMDB API.
        </p>

        <div className={styles['player-slot']}>
          Слот для вбудованого YouTube-трейлера (iframe)
        </div>
      </section>
    </div>
  );
}

export default MovieDetailsPage;
