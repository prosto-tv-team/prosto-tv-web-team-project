import { useEffect, useState } from 'react';

// Завантажує дані асинхронною функцією й повертає { data, isLoading, error }.
// Ігнорує відповідь, якщо компонент уже змінив запит або зник зі сторінки.
export function useFetch(loadData, deps) {
  const [state, setState] = useState({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isActive = true;

    setState({ data: null, isLoading: true, error: null });
    loadData()
      .then((data) => {
        if (isActive) {
          setState({ data, isLoading: false, error: null });
        }
      })
      .catch((error) => {
        if (isActive) {
          setState({ data: null, isLoading: false, error: error.message });
        }
      });

    return () => {
      isActive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
