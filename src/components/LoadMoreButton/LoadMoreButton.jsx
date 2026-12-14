/* eslint-disable react/prop-types */
import styles from './LoadMoreButton.module.scss';

// Кнопка «Завантажити ще» під сіткою фільмів.
// Якщо довантаження впало — показує помилку й міняє підпис на «Спробувати ще раз».
function LoadMoreButton({ onClick, isLoading = false, error = null }) {
  return (
    <div className={styles.wrapper}>
      {error && (
        <p className={styles.error} role="alert">
          Не вдалося завантажити ще фільми: {error}
        </p>
      )}

      <button
        type="button"
        className={styles.button}
        onClick={onClick}
        disabled={isLoading}
        aria-busy={isLoading}
      >
        {isLoading && <span className={styles.spinner} aria-hidden="true" />}
        {isLoading
          ? 'Завантажуємо…'
          : error
            ? 'Спробувати ще раз'
            : 'Завантажити ще'}
      </button>
    </div>
  );
}

export default LoadMoreButton;
