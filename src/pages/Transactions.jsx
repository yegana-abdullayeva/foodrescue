import { useState } from 'react';
import { useUser } from '../context/UserContext';
import { useFetch } from '../hooks/useFetch';
import { STATUS } from '../utils/transactions';
import TransactionTable from '../components/TransactionTable';
import Pagination from '../components/Pagination';
import { Empty, ErrorMessage, Loading } from '../components/Messages';

export default function Transactions() {
  const { isBusiness } = useUser();
  const [status, setStatus] = useState('');
  const [sort, setSort] = useState('createdAt-desc');
  const [page, setPage] = useState(1);

  const [field, order] = sort.split('-');
  const params = new URLSearchParams({ role: isBusiness ? 'provider' : 'consumer', page, limit: 10, sort: field, order });
  if (status) params.set('status', status);
  const { data, pagination, error, reload } = useFetch('/transactions?' + params);

  function change(setter, value) {
    setter(value);
    setPage(1);
  }

  return (
    <>
      <h1>{isBusiness ? 'Incoming reservations' : 'My reservations'}</h1>
      <div className="row">
        <label>Status
          <select value={status} onChange={(event) => change(setStatus, event.target.value)}>
            <option value="">All</option>
            {Object.entries(STATUS).map(([key, text]) => <option key={key} value={key}>{text}</option>)}
          </select>
        </label>
        <label>Sort by
          <select value={sort} onChange={(event) => change(setSort, event.target.value)}>
            <option value="createdAt-desc">Newest</option>
            <option value="createdAt-asc">Oldest</option>
            <option value="updatedAt-desc">Recently updated</option>
            <option value="totalPrice-desc">Highest total</option>
            <option value="totalPrice-asc">Lowest total</option>
          </select>
        </label>
        <button onClick={reload}>Refresh</button>
      </div>
      <ErrorMessage text={error} onRetry={reload} />
      {!data && !error && <Loading />}
      {data?.length === 0 && <Empty text="No reservations found." />}
      {data?.length > 0 && <TransactionTable rows={data} />}
      <Pagination pagination={pagination} onChange={setPage} />
    </>
  );
}