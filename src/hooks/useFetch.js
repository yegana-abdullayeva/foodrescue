import { useEffect, useState } from 'react';
import { api, apiAll } from '../api/api';
import { useUser } from '../context/UserContext';

export function useFetch(path, all = false) {
  const { userId } = useUser();
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    if (!path) return;
    let ignore = false; 
    setLoading(true);
    setError('');

    const load = all ? apiAll : api;
    load(path, { userId })
      .then((value) => {
        if (!ignore) setResult(value);
      })
      .catch((problem) => {
        if (ignore) return;
        setResult(null);
        setError(problem.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [path, all, userId, version]);

  const reload = () => setVersion((old) => old + 1);
  return { data: result?.data, pagination: result?.pagination, loading, error, reload };
}