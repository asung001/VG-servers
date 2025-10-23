import React from 'react';
import cl from './styles/Bans.module.css';

const BannedPlayer = ({player}) => {
  return (
    <li className={cl.banned__player}>
      <img src={player.image} className={cl.banned__player__image}/>
      <p className={cl.banned__player__item}>Nickname: <br/><br/> {player.nickname}</p>
      <p className={cl.banned__player__item}>Ban time: <br/><br/> {player.bannedTime}</p>
      <p className={cl.banned__player__item}>blocked by admin: <br/><br/> Waltz </p>
      <p className={cl.banned__player__item}>
      Steam profile:<br/><br/><a style={{cursor: 'pointer'}} href={player.profileLink} target="_blank">{player.profileLink}</a>
      </p>
    </li>
  );
};

export default BannedPlayer;
