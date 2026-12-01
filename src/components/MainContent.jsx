import LoginForm from './LoginForm';
import Dashboard from './Dashboard';

// Usa user para decidir qué vista pintar; login, notices y markAsRead solo los reenvía.
export default function MainContent({ user, login, notices, markAsRead }) {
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
