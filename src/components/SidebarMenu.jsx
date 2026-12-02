import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const menus = {
  alumno: ['Inicio', 'Mis notas', 'Horario', 'Tareas'],
  profesor: ['Inicio', 'Mis grupos', 'Calificar', 'Guardias'],
};

export default function SidebarMenu() {
  // Estado local: solo a este componente le importa qué opción está marcada
  const [active, setActive] = useState('Inicio');
  const {user} = useContext(AuthContext);
  return (
    <ul className="sidebar__menu">
      {menus[user.role].map((item) => (
        <li key={item}>
          <button
            className={item === active ? 'sidebar__item sidebar__item--active' : 'sidebar__item'}
            onClick={() => setActive(item)}
          >
            {item}
          </button>
        </li>
      ))}
    </ul>
  );
}
