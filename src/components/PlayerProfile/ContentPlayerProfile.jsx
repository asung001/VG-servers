import React from 'react';
import cl from './styles/PlayerProfile.module.css';
import PlayerProfileItem from './PlayerProfileItem';

const ContentPlayerProfile = ({ player }) => {
    
    return (
        <ul className={cl.player__items}>
            <img className={cl.player__image} src={player.image} />
            <PlayerProfileItem>Place: <br/><br/> {player.place}</PlayerProfileItem>
            <PlayerProfileItem>Nickname: <br/><br/> {player.nickname}</PlayerProfileItem>
            <PlayerProfileItem>Kills: <br/><br/> {player.kills}</PlayerProfileItem>
            <PlayerProfileItem>Death: <br/><br/> {player.death}</PlayerProfileItem>
            <PlayerProfileItem>K/D: <br/><br/> {player.kd}</PlayerProfileItem>
            <PlayerProfileItem>Ban: <br/><br/> {player.banned ? `banned on ${player.bannedTime} days` : 'not banned'}</PlayerProfileItem>
            <li className={cl.player__item}>
                Steam profile: <br/><br/>
                <a href={player.profileLink} target="_blank">
                {player.profileLink}
                </a>
            </li>
        </ul>
    );
};

export default ContentPlayerProfile;
