import { Outlet } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Empty } from './Messages';

export default function RequireUser({ role }) {
  const { user, isBusiness } = useUser();
  if (!user) return <Empty text="Please select a user in the top menu." />;
  if (role === 'business' && !isBusiness) return <Empty text="This page is for businesses only." />;
  if (role === 'customer' && isBusiness) return <Empty text="This page is for customers only." />;
  return <Outlet />;
}