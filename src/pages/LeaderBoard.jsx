import React from 'react';
import ContentLeaderBoard from '../components/Leaderboard/ContentLeaderBoard';
import cl from '../styles/Content.module.css';

const LeaderBoard = () => {
  return (
    <div className={cl.content}>
      <ContentLeaderBoard></ContentLeaderBoard>
    </div>
  );
};

export default LeaderBoard;