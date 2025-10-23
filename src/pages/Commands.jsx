import React from 'react';
import cl from '../styles/Content.module.css';
import ContentCommands from '../components/Commands/ContentCommands';

const Commands = () => {
  return (
      <div className={cl.content}>
        <ContentCommands />
      </div>
  );
};

export default Commands;
