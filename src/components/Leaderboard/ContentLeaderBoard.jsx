import React, { useEffect, useState } from 'react';
import cl from './styles/ContentLeaderBoard.module.css';
import LeaderBoradPlayerCard from './LeaderBoradPlayerCard';
import { usePlayers } from '../../context/PlayersContext';

const ContentLeaderBoard = () => {
    const players = usePlayers().sort((a, b) => (b.kills * b.kd) - (a.kills * a.kd) || b.id - a.id);
    const [seachValue, setSeachValue] = useState('')
    const [searchPlayers, setSearchPlayers] = useState([])

    useEffect(() => {
      const sortedPlayers = [...players].sort((a, b) => (b.kills * b.kd) - (a.kills * a.kd) || b.id - a.id);
      setSearchPlayers(sortedPlayers);
    }, [players])  

    const filteredPlayers = players.filter((player) =>
      player.nickname.toLowerCase().includes(seachValue.toLowerCase())
    );

    return (
      <div className={cl.content}>
        <input onChange={event => setSeachValue(event.target.value)} value={seachValue} placeholder='Найти игрока по никнейму' className={cl.input} />
        <ul className={cl.players}>
          {filteredPlayers.length <= 0 && <h2 style={{marginLeft: '420px'}}>игрок с никнеймом {seachValue} не найден.</h2>}
          {filteredPlayers.map((player) => (
            <LeaderBoradPlayerCard
              key={player.id}
              player={player}
              place={player.place}
            />
          ))}
        </ul>
      </div>
    );
  };

export default ContentLeaderBoard;