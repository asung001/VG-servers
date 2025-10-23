import React from 'react';
import cl from './styles/SideMenu.module.css';
import SideMenuList from './SideMenuList';

const SideMenu = () => {
  const menuItems = [
    { id: 1, text: 'Сервера', icon: 'fa-solid fa-server', path: '/servers' },
    { id: 2, text: 'Команды', icon: 'fa-solid fa-hashtag', path: '/commands' },
    { id: 3, text: 'Правила', icon: 'fa-solid fa-book', path: '/rules' },
    { id: 4, text: 'Баны', icon: 'fa-solid fa-user-slash', path: '/bans' },
    { id: 5, text: 'Админы', icon: 'fa-solid fa-users', path: '/admins' },
    { id: 6, text: 'Топ игроков', icon: 'fa-solid fa-ranking-star', path: '/leaderboard' },
    { id: 7, text: 'Помощь', icon: 'fa-solid fa-question', path: '/help' },
  ];

  return (
    <ul className={cl.sider}>
      {menuItems.map((item) => (
        <SideMenuList key={item.id} icon={item.icon} path={item.path}>
          {item.text}
        </SideMenuList>
      ))}
    </ul>
  );
};

export default SideMenu;