import { useEffect, useState } from 'react';
import { api } from './api/api';

export default function App() {
  const [status, setStatus] = useState('checking...');

  useEffect(() => {
    api('/health')
      .then((result) => setStatus(result.status))
      .catch((problem) => setStatus(problem.message));
  }, []);

  return (
    <main>
      <h1>FoodRescue</h1>
      <p>Backend: {status}</p>
    </main>
  );
}