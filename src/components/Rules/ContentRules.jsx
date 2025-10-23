import React from 'react';
import RulesItem from './RulesItem';
import cl from './styles/Rules.module.css';

const ContentRules = () => {
    return (
        <ul className={cl.rules}>
            <RulesItem className={cl.rule}>Правило №1: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat eligendi voluptatem soluta sapiente molestiae eveniet laboriosam. Impedit dolorum accusamus quia tempore non, facere, vel excepturi magnam sit quidem, perspiciatis animi!</RulesItem>
            <RulesItem className={cl.rule}>Правило №2: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat eligendi voluptatem soluta sapiente molestiae eveniet laboriosam. Impedit dolorum accusamus quia tempore non, facere, vel excepturi magnam sit quidem, perspiciatis animi!</RulesItem>
            <RulesItem className={cl.rule}>Правило №3: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat eligendi voluptatem soluta sapiente molestiae eveniet laboriosam. Impedit dolorum accusamus quia tempore non, facere, vel excepturi magnam sit quidem, perspiciatis animi!</RulesItem>
            <RulesItem className={cl.rule}>Правило №4: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat eligendi voluptatem soluta sapiente molestiae eveniet laboriosam. Impedit dolorum accusamus quia tempore non, facere, vel excepturi magnam sit quidem, perspiciatis animi!</RulesItem>
            <RulesItem className={cl.rule}>Правило №5: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat eligendi voluptatem soluta sapiente molestiae eveniet laboriosam. Impedit dolorum accusamus quia tempore non, facere, vel excepturi magnam sit quidem, perspiciatis animi!</RulesItem>
            <RulesItem className={cl.rule}>Правило №6: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat eligendi voluptatem soluta sapiente molestiae eveniet laboriosam. Impedit dolorum accusamus quia tempore non, facere, vel excepturi magnam sit quidem, perspiciatis animi!</RulesItem>
            <RulesItem className={cl.rule}>Правило №7: Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quaerat eligendi voluptatem soluta sapiente molestiae eveniet laboriosam. Impedit dolorum accusamus quia tempore non, facere, vel excepturi magnam sit quidem, perspiciatis animi!</RulesItem>
        </ul>
  );
};

export default ContentRules;
