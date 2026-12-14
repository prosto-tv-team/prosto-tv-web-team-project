/* eslint-disable react/prop-types */
import { useEffect, useId, useRef, useState } from 'react';
import styles from './SearchBar.module.scss';

const DEFAULT_DELAY_MS = 400;

// Рядок пошуку з debounce: запит іде в `onSearch` через паузу після останнього
// символу, а за Enter або очищення — одразу.
// `value` — уже застосований запит (з URL). Якщо він змінився ззовні
// (наприклад, «Скинути все»), текст у полі оновлюється.
function SearchBar({ value, onSearch, delay = DEFAULT_DELAY_MS }) {
  const inputId = useId();
  const inputRef = useRef(null);
  const [draft, setDraft] = useState(value);
  // Останнє значення, яке ми самі віддали наверх (щоб відрізняти його від
  // зовнішньої зміни й не затирати те, що користувач ще друкує)
  const lastSentRef = useRef(value);

  useEffect(() => {
    if (value !== lastSentRef.current) {
      lastSentRef.current = value;
      setDraft(value);
    }
  }, [value]);

  useEffect(() => {
    const nextQuery = draft.trim();

    if (nextQuery === lastSentRef.current) {
      return undefined;
    }

    const timerId = setTimeout(() => {
      lastSentRef.current = nextQuery;
      onSearch(nextQuery);
    }, delay);

    return () => clearTimeout(timerId);
  }, [draft, delay, onSearch]);

  const sendNow = (nextQuery) => {
    if (nextQuery !== lastSentRef.current) {
      lastSentRef.current = nextQuery;
      onSearch(nextQuery);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendNow(draft.trim());
  };

  const handleClear = () => {
    setDraft('');
    sendNow('');
    inputRef.current?.focus();
  };

  return (
    <form className={styles.search} role="search" onSubmit={handleSubmit}>
      <label className={styles['visually-hidden']} htmlFor={inputId}>
        Пошук фільмів за назвою
      </label>

      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        width="18"
        height="18"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m20 20-4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>

      <input
        ref={inputRef}
        id={inputId}
        className={styles.input}
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Знайти фільм за назвою…"
        autoComplete="off"
        enterKeyHint="search"
      />

      {draft && (
        <button
          type="button"
          className={styles.clear}
          onClick={handleClear}
          aria-label="Очистити пошук"
        >
          ×
        </button>
      )}
    </form>
  );
}

export default SearchBar;
