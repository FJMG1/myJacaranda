import LoginForm from './LoginForm';
import Dashboard from './Dashboard';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { NoticesContext } from '../context/NoticesContext';

// Usa user para decidir qué vista pintar; login, notices y markAsRead solo los reenvía.
export default function MainContent() {
  const {user} = useContext(AuthContext);
  
  return (
    <main className="main">
      {user ? (
        <Dashboard />
      ) : (
        <LoginForm/>
      )}
    </main>
  );
}
