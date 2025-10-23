import React from 'react';
import cl from '../styles/Content.module.css';
import ContentRules from '../components/Rules/ContentRules';

const Rules = () => {
    return (
      <div className={cl.content}>
          <ContentRules />
      </div>
    );
};

export default Rules;
