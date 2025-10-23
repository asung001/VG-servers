import React, { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { routes } from '../router/route';
import { usePlayers } from '../context/PlayersContext.js';

const PageTitle = () => {
  const location = useLocation();
  const { nickname, id } = useParams();
  const players = usePlayers();

  useEffect(() => {
    const currentRoute = routes.find((route) => {
      if (route.path === '/leaderboard/:nickname/:id') {
        return location.pathname.startsWith('/leaderboard/');
      }
      return route.path === location.pathname;
    });

    if (currentRoute) {
      let title = currentRoute.title || 'Мое приложение';

      if (currentRoute.path === '/leaderboard/:nickname/:id' && players && players.length > 0) {
        const player = players.find((p) => p.id === parseInt(id));
        if (player && player.nickname === nickname) {
          title = `${player.nickname} - Профиль игрока`;
        } else {
          title = 'Профиль игрока';
        }
      }

      document.title = title;
    }

    return () => {
      document.title = 'Мое приложение';
    };
  }, [location, nickname, id, players]);

  return null;
};

export default PageTitle;