import React from 'react';
import cl from './styles/Footer.module.css';
import FooterLinks from './FooterLinks.jsx';

const Footer = () => {
  const links = [
    {id: 1, text: 'GitHub', icon: 'fa-brands fa-github', link: 'https://github.com/'},
    {id: 2, text: 'VK', icon: 'fa-brands fa-vk', link: 'https://vk.com/'},
    {id: 3, text: 'YouTube', icon: 'fa-brands fa-youtube', link: 'https://youtube.com/'},
    {id: 4, text: 'Telegram', icon: 'fa-brands fa-telegram', link: 'https://web.telegram.org/'},
    {id: 5, text: 'Discord', icon: 'fa-brands fa-discord', link: 'https://discord.com/'},
  ]

  return (
    <div className={cl.footer}>
      {links.map(l => 
        <FooterLinks target='_blank' href={l.link} key={l.id} icon={l.icon}>{l.text}</FooterLinks>
      )}
    </div>
  );
};

export default Footer;
