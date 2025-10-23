import React from 'react';
import cl from './styles/Footer.module.css';
const FooterLinks = ({ icon, children, ...props }) => {
  return (
    <div>
        <a {...props} className={cl.link}><i className={[icon, cl.link__icon].join(' ')}></i>{children}</a>
    </div>
  );
};

export default FooterLinks;
