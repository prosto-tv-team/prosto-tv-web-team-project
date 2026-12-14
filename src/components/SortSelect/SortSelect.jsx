/* eslint-disable react/prop-types */
import { useId } from 'react';
import { SORT_OPTIONS } from '../../utils/catalog';
import styles from './SortSelect.module.scss';

function SortSelect({ value, onChange }) {
  const selectId = useId();

  return (
    <div className={styles.sort}>
      <label className={styles.label} htmlFor={selectId}>
        Сортування
      </label>
      <select
        id={selectId}
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SortSelect;
