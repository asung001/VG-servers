import React from 'react';
import AdminItem from './AdminItem.jsx';
import cl from './styles/Admins.module.css';
import { usePlayers } from '../../context/PlayersContext.js';

const ContentAdmin = () => {
    const players = usePlayers().sort((a, b) => (b.adminLevel) - (a.adminLevel));

    return (
        <ul className={cl.admins}>
            {players.map(player => 
                player.isAdmin && <AdminItem key={player.id} player={player}/>
            )}
        </ul>

    );
};

export default ContentAdmin;
