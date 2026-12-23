import { Navigate } from 'react-router-dom';

export default function AdminRedirect() {
  const token = localStorage.getItem('matcharea_token');

  return (
    <Navigate
      to={token ? '/admin/dashboard' : '/admin/login'}
      replace
    />
  );
}