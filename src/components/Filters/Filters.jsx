/* eslint-disable react/prop-types */
import { useId, useState } from 'react';
import { getYearOptions } from '../../utils/catalog';
import styles from './Filters.module.scss';

const SKELETON_CHIPS = 8;
const YEAR_OPTIONS = getYearOptions();

// Блок фільтрів: жанр (теги) та рік випуску (випадаючий список).
// На вузьких екранах згортається під кнопку «Фільтри».
function Filters({
  genres,
  isGenresLoading,
  genresError,
  genreId,
  year,
  onGenreChange,
  onYearChange,
  onReset,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const genreLabelId = useId();
  const yearId = useId();

  const activeCount = (genreId ? 1 : 0) + (year ? 1 : 0);

  const renderGenres = () => {
    if (isGenresLoading) {
      return Array.from({ length: SKELETON_CHIPS }, (_, index) => (
        <span key={index} className={styles['chip-skeleton']} aria-hidden="true" />
      ));
    }

    if (genresError) {
      return <p className={styles.error}>Не вдалося завантажити жанри.</p>;
    }

    return genres.map((genre) => {
      const isActive = genre.id === genreId;

      return (
        <button
          key={genre.id}
          type="button"
          className={isActive ? `${styles.chip} ${styles['chip-active']}` : styles.chip}
          aria-pressed={isActive}
          // Повторний клік по активному жанру знімає фільтр
          onClick={() => onGenreChange(isActive ? null : genre.id)}
        >
          {genre.name}
        </button>
      );
    });
  };

  return (
    <div className={styles.filters}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        Фільтри
        {activeCount > 0 && <span className={styles.badge}>{activeCount}</span>}
        <span
          className={isOpen ? `${styles.chevron} ${styles['chevron-open']}` : styles.chevron}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        className={isOpen ? `${styles.panel} ${styles['panel-open']}` : styles.panel}
      >
        <h2 className={styles.title}>Фільтри</h2>

        <div className={styles.group}>
          <span id={genreLabelId} className={styles.label}>
            Жанр
          </span>
          <div className={styles.chips} role="group" aria-labelledby={genreLabelId}>
            {renderGenres()}
          </div>
        </div>

        <div className={styles.group}>
          <label className={styles.label} htmlFor={yearId}>
            Рік випуску
          </label>
          <select
            id={yearId}
            className={styles.select}
            value={year}
            onChange={(event) => onYearChange(event.target.value)}
          >
            <option value="">Будь-який рік</option>
            {YEAR_OPTIONS.map((optionYear) => (
              <option key={optionYear} value={optionYear}>
                {optionYear}
              </option>
            ))}
          </select>
        </div>

        {activeCount > 0 && (
          <button type="button" className={styles.reset} onClick={onReset}>
            Скинути фільтри
          </button>
        )}
      </div>
    </div>
  );
}

export default Filters;
