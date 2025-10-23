import React from 'react';
import ContentAdmin from  '../components/Admin/ContentAdmin';
import cl from '../styles/Content.module.css';

const Admins = () => {
    return (
        <div className={cl.content}>
            <ContentAdmin />
        </div>
    );
};

export default Admins;
