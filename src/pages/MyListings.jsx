import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/api';
import { useUser } from '../context/UserContext';
import { useFetch } from '../hooks/useFetch';
import ListingCard from '../components/ListingCard';
import Pagination from '../components/Pagination';
import { Empty, ErrorMessage, Loading } from '../components/Messages';

export default function MyListings() {
  const { userId } = useUser();
  const [status, setStatus] = useState('active');
  const [page, setPage] = useState(1);
  const [actionError, setActionError] = useState('');
  const { data, pagination, error, loading, reload } = useFetch(
    `/listings?providerId=${userId}&status=${status}&page=${page}&limit=12`,
  );

  function changeTab(event) {
    setStatus(event.target.value);
    setPage(1);
    setActionError('');
  }

  async function run(path, options) {
    setActionError('');
    try {
      await api(path, { ...options, userId });
      setPage(1);
      reload();
    } catch (problem) {
      setActionError(problem.message);
    }
  }

  const changeStatus = (id, newStatus) =>
    run('/listings/' + id, { method: 'PATCH', body: { status: newStatus } });

  function archive(id) {
    if (window.confirm('Archive this batch? This cannot be undone.')) {
      run('/listings/' + id, { method: 'DELETE' });
    }
  }

  return (
    <>
      <h1>My batches</h1>
      <div className="row">
        <Link to="/my-listings/new">+ New batch</Link>
        <label>Show
          <select value={status} onChange={changeTab}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="archived">Archived</option>
          </select>
        </label>
      </div>
      <ErrorMessage text={actionError} />
      <ErrorMessage text={error} onRetry={reload} />
      {loading && <Loading />}
      {data?.length === 0 && <Empty text="No batches here." />}
      <div className="grid">
        {data?.map((item) => (
          <ListingCard key={item.id} listing={item}>
            {item.status !== 'archived' && <Link to={'/my-listings/' + item.id}>Edit</Link>}
            {item.status === 'active' && <button onClick={() => changeStatus(item.id, 'inactive')}>Deactivate</button>}
            {item.status === 'inactive' && <button onClick={() => changeStatus(item.id, 'active')}>Activate</button>}
            {item.status !== 'archived' && <button onClick={() => archive(item.id)}>Archive</button>}
          </ListingCard>
        ))}
      </div>
      <Pagination pagination={pagination} onChange={setPage} />
    </>
  );
}