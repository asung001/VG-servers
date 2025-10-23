import React from 'react';
import cl from './styles/Help.module.css';
import HelpItem from './HelpItem';

const ContentHelp = () => {
    const helps = [
        {id: 0, description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, tenetur quia officia commodi architecto nostrum soluta laudantium deleniti, dolore sapiente rerum repellendus sed ipsa aut sunt esse, quas voluptas. Possimus.'},
        {id: 1, description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, tenetur quia officia commodi architecto nostrum soluta laudantium deleniti, dolore sapiente rerum repellendus sed ipsa aut sunt esse, quas voluptas. Possimus.'},
        {id: 2, description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, tenetur quia officia commodi architecto nostrum soluta laudantium deleniti, dolore sapiente rerum repellendus sed ipsa aut sunt esse, quas voluptas. Possimus.'},
        {id: 3, description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, tenetur quia officia commodi architecto nostrum soluta laudantium deleniti, dolore sapiente rerum repellendus sed ipsa aut sunt esse, quas voluptas. Possimus.'},
        {id: 4, description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, tenetur quia officia commodi architecto nostrum soluta laudantium deleniti, dolore sapiente rerum repellendus sed ipsa aut sunt esse, quas voluptas. Possimus.'},
        {id: 5, description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, tenetur quia officia commodi architecto nostrum soluta laudantium deleniti, dolore sapiente rerum repellendus sed ipsa aut sunt esse, quas voluptas. Possimus.'},
    ];

    return (
        <ul className={cl.helps}>
            {helps.map(help => 
                <HelpItem key={help.id} help={help} />
            )}
        </ul>
    );
};

export default ContentHelp;
