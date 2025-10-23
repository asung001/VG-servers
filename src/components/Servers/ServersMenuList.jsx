import React, { useState } from 'react';
import cl from './styles/ServersMenuList.module.css';
import surf_utopia_v3_image from '../../assets/images/mapsImages/surf_utopia_v3_image.jpg';
import surf_kitsune_image from '../../assets/images/mapsImages/surf_kitsune_image.png';
import surf_beginner_image from '../../assets/images/mapsImages/surf_beginner_image.jpg';
import surf_mess_image from '../../assets/images/mapsImages/surf_mesa_image.jpg';
import surf_summer_image from '../../assets/images/mapsImages/surf_summer_image.jpg';
import surf_paradise_image from '../../assets/images/mapsImages/surf_paradise_image.jpg';
import surf_boreas_image from '../../assets/images/mapsImages/surf_boreas_image.jpg';
import surf_nyx_image from '../../assets/images/mapsImages/surf_nyx_image.jpg';
import surf_kimmy_image from '../../assets/images/mapsImages/surf_kimmy_image.jpg';
import surf_horizon_v3_image from '../../assets/images/mapsImages/surf_horizon_v3_image.jpg';

  const ServersMenuList = ({ server }) => {
    
    const mapImages = {
    surf_utopia_v3: surf_utopia_v3_image,
    surf_kitsune: surf_kitsune_image,
    surf_beginner: surf_beginner_image,
    surf_mess: surf_mess_image,
    surf_summer: surf_summer_image,
    surf_paradise: surf_paradise_image,
    surf_boreas: surf_boreas_image,
    surf_nyx: surf_nyx_image,
    surf_kimmy: surf_kimmy_image,
    surf_horizon_v3: surf_horizon_v3_image
  };

  const mapImage = mapImages[server.map];

  const [visibleServerInfo, setVisibleServerInfo] = useState({});

  const toggleServerInfo = (serverId) => {
    setVisibleServerInfo((prev) => ({
      ...prev,
      [serverId]: !prev[serverId] || false
    }));
  };

  const copyToClipboard = () => {
      navigator.clipboard.writeText(server.ip)
  };

  return (
    <li
        onMouseEnter={() => toggleServerInfo(server.id)}
        onMouseLeave={() => toggleServerInfo(server.id)}
        key={server.id}
        className={cl.server}
    >
    <img className={cl.server__image} src={mapImage} alt={`${server.map}_image`} />
    {visibleServerInfo[server.id] ? (
        <>
        <p className={cl.server__name}>{server.map}</p>
        <p onClick={copyToClipboard} title='copy' className={cl.server__ip}>IP: {server.ip}</p>
        </>
    ) : (
        <>
        <p className={cl.server__name}>Surf</p>
        <p className={cl.server__players__online}>В игре: {server.playersAmount}</p>
        </>
    )}  
    </li>
  );
};

export default ServersMenuList;
