import Brand from './Brand';
import Toolbar from './Toolbar';

// Intermediario puro: recibe user, logout y unreadCount solo para pasarlos a Toolbar.
export default function Header({ user, logout, unreadCount }) {
  return (
    <header className="header">
      <Brand />
      <Toolbar user={user} logout={logout} unreadCount={unreadCount} />
    </header>
  );
}
