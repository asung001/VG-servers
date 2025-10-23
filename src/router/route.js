import Servers from '../pages/Servers';
import LeaderBoard from '../pages/LeaderBoard';
import PlayerProfile from '../pages/PlayerProfile'
import Bans from '../pages/Bans';
import Admins from '../pages/Admins';
import Rules from '../pages/Rules';
import Commands from '../pages/Commands';
import Help from '../pages/Help';

const ComingSoon = () => (
  <div className="App">

  </div>
);

export const routes = [
  {path: '/servers', element: <Servers />, title: 'Сервера | VG'},
  {path: '/commands', element: <Commands />, title: 'Команды | VG'},
  {path: '/rules', element: <Rules />, title: 'Правила | VG'},
  {path: '/bans', element: <Bans />, title: 'Список банов | VG'},
  {path: '/admins', element: <Admins />, title: 'Список админов | VG'},
  {path: '/leaderboard', element: <LeaderBoard />, title: 'Топ игроков | VG'},
  {path: '/help', element: <Help />, title: 'Помощь | VG'},
  {path: '/', element: <Servers />, title: 'Список серверов | VG'},
  {path: '/leaderboard/:nickname/:id', element: <PlayerProfile />, title: 'Профиль игрока | VG'},
];
