import React, { useState } from 'react';
import cl from './styles/Admins.module.css';

const Admin = ({player}) => {
    const [visibleAdminInfo, setVisibleAdminInfo] = useState(false)
    return (
      <li onMouseLeave={() => setVisibleAdminInfo(false)} onMouseEnter={() => setVisibleAdminInfo(true)} className={cl.admin}>
          <span className={cl.admin__nickname}>{player.nickname}</span>
          <span className={visibleAdminInfo ? cl.admin__link : cl.admin__level}>
            {visibleAdminInfo ? <a target='_blank' href={player.profileLink}>{player.profileLink}</a> : player.adminLevel === 5 ? 'Creator' : player.adminLevel === 4 ? 'Moderator' : `Admin lvl: ${player.adminLevel}`}
          </span>
          <img
              className={cl.admin__image}
              src={player.image}
              alt={player.nickname}
          />
      </li>
    );
};

export default Admin;
