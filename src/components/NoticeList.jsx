import NoticeItem from './NoticeItem';

// Usa notices para pintar la lista; markAsRead solo lo reenvía.
export default function NoticeList({ notices, markAsRead }) {
  return (
    <article className="card">
      <h2 className="card__title">Avisos</h2>
      <ul className="notices">
        {notices.map((notice) => (
          <NoticeItem key={notice.id} notice={notice} markAsRead={markAsRead} />
        ))}
      </ul>
    </article>
  );
}
