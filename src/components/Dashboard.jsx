import WelcomeCard from './WelcomeCard';
import NoticeList from './NoticeList';

// Intermediario puro: reparte user a WelcomeCard y los avisos a NoticeList.
export default function Dashboard({ user, notices, markAsRead }) {
  return (
    <section className="dashboard">
      <WelcomeCard user={user} />
      <NoticeList notices={notices} markAsRead={markAsRead} />
    </section>
  );
}
