import React from 'react';
import cl from './styles/Commands.module.css';
import CommandsItem from './CommandsItem';

const ContentCommands = () => {
    const commands = [
        {id: 0, title : '!command', description: ' - Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
        {id: 1, title : '!command', description: ' -  Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
        {id: 2, title : '!command', description: ' - Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
        {id: 3, title : '!command', description: ' - Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
        {id: 4, title : '!command', description: ' - Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
        {id: 5, title : '!command', description: ' - Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
        {id: 6, title : '!command', description: ' - Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
        {id: 7, title : '!command', description: ' - Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
        {id: 8, title : '!command', description: ' - Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut dignissimos nihil corporis doloremque repellendus cumque, aut totam nostrum commodi quisquam tenetur quae earum harum voluptatum, voluptatem, illum repellat dolorum eveniet'},
    ]

    return (
        <ul className={cl.commands}>
            {commands.map(command => 
                <CommandsItem command={command} key={command.id}/>
            )}
        </ul>
    );
};

export default ContentCommands;
