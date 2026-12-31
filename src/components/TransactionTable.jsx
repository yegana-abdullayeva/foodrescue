import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { dateTime, money } from '../utils/format';
import StatusBadge from './StatusBadge';

export default function TransactionTable({ rows }) {
  const { userId, nameOf } = useUser();
  return (
    <div className="scroll">
      <table>
        <thead>
          <tr><th>Batch</th><th>With</th><th>Packages</th><th>Total</th><th>Pickup</th><th>Status</th></tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td><Link to={'/transactions/' + row.id}>{row.listingSnapshot.title}</Link></td>
              <td>{nameOf(row.providerId === userId ? row.consumerId : row.providerId)}</td>
              <td>{row.quantity}</td>
              <td>{money(row.totalPrice)}</td>
              <td>{dateTime(row.listingSnapshot.startAt)}</td>
              <td><StatusBadge transaction={row} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}