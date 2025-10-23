import React, { useState } from 'react';
import cl from './styles/ContentServers.module.css';
import ServersMenuList from './ServersMenuList';

const ContentServers = ({ servers }) => {
  return (
    <div className={cl.content}>
      <ul className={cl.servers}>
        {servers.map((server) => (
          <ServersMenuList key={server.id} server={server}/>
        ))}
      </ul>
    </div>
  );
};

export default ContentServers;