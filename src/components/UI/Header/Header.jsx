import React, { useContext, useState } from 'react';
import cl from './styles/Header.module.css';
import Logo from '../../../assets/images/logo1.png';
import { TotalPlayersContext } from '../../../context/TotalPlayersContext';

const MyHeader = () => {
  const { totalPlayersAmount } = useContext(TotalPlayersContext);

  return (
    <div className={cl.header}>
      <header>
        <div className={cl.logo__online__info}>
            <img className={cl.header__logo} src={Logo} alt="VG" />
            <div className={cl.server__players__info}>
              <p className={cl.online__players__text}>Игроков онлайн</p><br />
              <p className={cl.online__players__number}>{totalPlayersAmount}</p>
            </div>
        </div>

        <div>
            <div className={cl.select__language}>
              <p className={cl.select__language__text}>
                Язык: Русский
                <i className={["fa-solid fa-sort-down", cl.arrow].join(' ')}></i>
              </p>
            </div>
              <p className={cl.work__in}>Работает в RU / UA</p>
            <div className={cl.steam__login__button}>
              <i className={["fa-brands fa-steam", cl.steam__icon].join(' ')}></i>
              <p className={cl.login__steam__text}> Войти через Steam</p>
            </div>
        </div>
    </header>
    </div>
  );
};

export default MyHeader;
