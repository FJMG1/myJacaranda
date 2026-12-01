import SidebarMenu from './SidebarMenu';

export default function Sidebar({ user }) {
  if (!user) return null;

  return (
    <aside className="sidebar">
      <p className="sidebar__title">Menú</p>
      <SidebarMenu user={user} />
    </aside>
  );
}
