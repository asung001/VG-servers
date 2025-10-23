import React from 'react';
import cl from './styles/Commands.module.css';

const CommandsItem = ({ command, ...props }) => {
    return (
      <li {...props} className={cl.command}>
          <p>{command.title}{command.description}</p>
      </li>
    );
};

export default CommandsItem;
