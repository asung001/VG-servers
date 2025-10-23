import React, { useEffect, useState, useContext } from 'react';
import ContentServers from '../components/Servers/ContentServers.jsx';
import { TotalPlayersContext } from '../context/TotalPlayersContext';
import cl from '../styles/Content.module.css';

const Servers = () => {
  const surfMaps = [
    'surf_utopia_v3',
    'surf_kitsune',
    'surf_mess',
    'surf_beginner',
    'surf_summer',
    'surf_paradise',
    'surf_boreas',
    'surf_horizon_v3',
    'surf_nyx',
    'surf_kimmy',
  ];

  const getRandomMap = () => {
    return surfMaps[Math.floor(Math.random() * surfMaps.length)];
  };

  const getRandomPlayersAmount = () => {
    return Math.floor(Math.random() * 33);
  };

  const generateRandomIP = () => {
    const ip = Array.from({ length: 4 }, () => Math.floor(Math.random() * 256)).join('.');
    const port = 27015 + Math.floor(Math.random() * 36);
    return `${ip}:${port}`;
  };

  const [servers, setServers] = useState(() => {
    const initialServers = [];
    for (let i = 1; i <= 30; i++) {
      initialServers.push({
        id: i,
        ip: generateRandomIP(),
        map: getRandomMap(),
        playersAmount: getRandomPlayersAmount(),
      });
    }
    return initialServers;
  });

  const { setTotalPlayersAmount } = useContext(TotalPlayersContext);

  useEffect(() => {
    const result = servers.reduce((sum, server) => sum + server.playersAmount, 0);
    setTotalPlayersAmount(result);
  }, [servers, setTotalPlayersAmount]);

  return (
    <div className={cl.content}>
      <ContentServers servers={servers} />
    </div>
  );
};

export default Servers;