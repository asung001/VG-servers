import React from 'react';
import cl from './styles/LeaderBoradPlayerCard.module.css';
import { Link } from 'react-router-dom';

const LeaderBoradPlayerCard = ({ number, player, onClick }) => {
  return (
    <Link to={`${player.nickname}/${player.id}`} onClick={onClick} className={cl.leaderboard__player}>
      <span className={cl.player__place}>{player.place}</span>
      <span className={cl.player__nickname}>{player.nickname}</span>
        <img
          className={cl.player__image}
          src={player.image}
          alt={player.nickname}
        />
    </Link>
  );
};

export default LeaderBoradPlayerCard;
