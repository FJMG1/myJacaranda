export default function Footer({ user, unreadCount }) {
  return (
    <footer className="footer">
      <span>IES Jacarandá · Brenes</span>
      {user ? (
        <span className="footer__session">
          Sesión iniciada como {user.name} ({user.role})
          {/* Ampliación de la fase 3 */}
          {' · '}
          {unreadCount === 1 ? '1 aviso sin leer' : `${unreadCount} avisos sin leer`}
        </span>
      ) : (
        <span className="footer__session">Sin sesión</span>
      )}
    </footer>
  );
}
