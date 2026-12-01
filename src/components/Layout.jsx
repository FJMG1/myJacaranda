import Header from './Header';
import Body from './Body';
import Footer from './Footer';

// Intermediario puro: no usa ninguna prop, solo las reparte.
export default function Layout({ user, login, logout, notices, markAsRead, unreadCount }) {
  return (
    <div className="layout">
      <Header user={user} logout={logout} unreadCount={unreadCount} />
      <Body user={user} login={login} notices={notices} markAsRead={markAsRead} />
      {/* Ampliación de la fase 3: el Footer también recibe unreadCount */}
      <Footer user={user} unreadCount={unreadCount} />
    </div>
  );
}
