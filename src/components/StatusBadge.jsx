import { STATUS } from '../utils/transactions';

export default function StatusBadge({ transaction }) {
  return (
    <>
      <span className="badge">{STATUS[transaction.status]}</span>{' '}
      {transaction.expired && <span className="badge red">Expired</span>}
      {transaction.overdue && <span className="badge red">Overdue</span>}
    </>
  );
}