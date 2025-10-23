import React from 'react';
import cl from './styles/PlayerProfile.module.css';

const PlayerProfileItem = ({ children, ...props }) => {
    return (
        <li {...props} className={cl.player__item}>
            <p>{children} </p>
        </li>
  );
};

export default PlayerProfileItem;
