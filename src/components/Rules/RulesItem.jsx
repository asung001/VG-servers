import React from 'react';
import cl from './styles/Rules.module.css';

const RulesItem = ({ children, ...props}) => {
  return (
    <div>
      <li {...props} className={cl.rule}>
        {children}
      </li>
    </div>
  );
};

export default RulesItem;
