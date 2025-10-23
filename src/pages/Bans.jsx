import React from 'react'
import cl from '../styles/Content.module.css';
import ContentBans from '../components/Bans/ContentBans';

const Bans = () => {
  return (
      <div className={cl.content}>
        <ContentBans />
      </div>
  );
};

export default Bans;
