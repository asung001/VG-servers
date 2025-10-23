import React from 'react';
import cl from './styles/Help.module.css';

const HelpItem = ({ help }) => {
  return (
        <li className={cl.help__item}>
            <p>{help.description}</p>
        </li>
  );
};

export default HelpItem;
