import React from 'react';
import { useParams } from 'react-router-dom';
import cl from '../styles/Content.module.css';
import { usePlayers } from '../context/PlayersContext';
import ContentPlayerProfile from '../components/PlayerProfile/ContentPlayerProfile';

const PlayerProfile = () => {
    const { id } = useParams();
    const players = usePlayers().sort((a, b) => (b.kills * b.kd) - (a.kills * a.kd) || b.id - a.id).map((player, index) => ({
      ...player,
      place: index + 1,
    }));
    
    const player = players.find((p) => p.id === parseInt(id))

    return (
        <div className={cl.content}>
          <ContentPlayerProfile player={player}/>
        </div>
    );
};

export default PlayerProfile;