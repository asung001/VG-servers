import React from 'react';
import BannedPlayer from './BannedPlayer';
import cl from './styles/Bans.module.css'
import { usePlayers } from '../../context/PlayersContext';

const ContentBans = () => {
    const players = usePlayers();

    return (
        <ul className={cl.banned__player__items}>
            {players.map(player => 
                player.banned && <BannedPlayer player={player} key={player.id} />
            )}
        </ul>
    );
};

export default ContentBans;
