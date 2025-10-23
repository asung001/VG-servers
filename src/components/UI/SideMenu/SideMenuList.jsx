import React from 'react';
import { Link } from 'react-router-dom';
import cl from './styles/SideMenuList.module.css';

const SideMenuList = ({ children, icon, path }) => {
  return (
    <li className={cl.list__section}>
      <Link to={path} className={cl.link}>
        <i className={icon}></i>
        <p className={cl.list__section__text}>{children}</p>
      </Link>
    </li>
  );
};

export default SideMenuList;