import { Link } from 'react-router-dom';

export default function NotFound() {
  return <div className="message"><h1>Page not found</h1><Link to="/">Go to Discover</Link></div>;
}