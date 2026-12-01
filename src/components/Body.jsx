import Sidebar from './Sidebar';
import MainContent from './MainContent';

// Intermediario puro.
// Experimento de la fase 4: quita user={user} en <Sidebar /> y observa que
// el menú desaparece sin ningún error en la consola.
export default function Body({ user, login, notices, markAsRead }) {
  return (
    <div className="body">
      <Sidebar user={user} />
      <MainContent user={user} login={login} notices={notices} markAsRead={markAsRead} />
    </div>
  );
}
