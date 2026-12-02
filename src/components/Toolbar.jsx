import { useContext } from 'react';
import NoticeBell from './NoticeBell';
import UserMenu from './UserMenu';
import { AuthContext } from '../context/AuthContext';
import { NoticesContext } from '../context/NoticesContext';

// Intermediario puro.
export default function Toolbar() {
  const {user} = useContext(AuthContext);
  
  return (
    <div className="toolbar">
      {user && <NoticeBell />}
      <UserMenu/>
    </div>
  );
}
