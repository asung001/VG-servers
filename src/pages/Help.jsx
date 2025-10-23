import React from 'react';
import cl from '../styles/Content.module.css';
import ContentHelp from '../components/Help/ContentHelp';

const Help = () => {
    return (
      <div className={cl.content}>
        <ContentHelp />
      </div>
    );
};

export default Help;
