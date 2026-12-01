import LoginForm from './LoginForm';
import Dashboard from './Dashboard';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { NoticesContext } from '../context/NoticesContext';

// Usa user para decidir qué vista pintar; login, notices y markAsRead solo los reenvía.
export default function MainContent() {
  const {user, login} = useContext(AuthContext);
  const {notices, markAsRead} = useContext(NoticesContext);
  return (
    <main className="main">
      {user ? (
        <Dashboard user={user} notices={notices} markAsRead={markAsRead} />
      ) : (
        <LoginForm login={login} />
      )}
    </main>
  );
}
