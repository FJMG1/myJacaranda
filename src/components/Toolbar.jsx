import NoticeBell from './NoticeBell';
import UserMenu from './UserMenu';

// Intermediario puro.
export default function Toolbar({ user, logout, unreadCount }) {
  return (
    <div className="toolbar">
      {user && <NoticeBell unreadCount={unreadCount} />}
      <UserMenu user={user} logout={logout} />
    </div>
  );
}
