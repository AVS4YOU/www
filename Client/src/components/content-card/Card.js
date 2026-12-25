import React from 'react';
import classNames from 'classnames';
import Text from '../../components/text';

import styles from './content-card.module.scss';

export function GroupCard({ classes, children, ...restProps }) {
    return (
      <div className={classNames(styles.gridContainer, 'groupCard', classes)} {...restProps}>
        {children}
      </div>
    );
  }

  GroupCard.Text = function CardText({ classes, children, ...restProps }) {
    return (
      <Text className={classNames('card__text', classes)} {...restProps}>
        {children}
      </Text>
    );
  };

  // xs, sm, md, lg, xl: the width of the column from a screen width on, in twelfths
  GroupCard.GridColumn = function CardGridColumn({ classes, children, className, style, xs, sm, md, lg, xl, ...restProps }) {
    const values = {};
    Object.entries({ xs, sm, md, lg, xl }).forEach(([name, value]) => {
      if (!value) return;
      values[`--${name}-flex`] = `5 5 ${value / 12 * 100}%`;
      values[`--${name}-width`] = `${value / 15 * 100}%`;
    });

    return (
      <div
        className={classNames(styles.gridColumn, sm && styles.sm, md && styles.md, lg && styles.lg, xl && styles.xl, 'groupCard__gridColumn', classes, className)}
        style={{ ...values, ...style }}
        {...restProps}
      >
        {children}
      </div>
    );
  };

  GroupCard.GridRow = function CardGridRow({ classes, children, ...restProps }) {
    return (
      <div className={classNames(styles.gridRow, 'groupCard__gridRow', classes)} {...restProps}>
        {children}
      </div>
    );
  };
  
  GroupCard.Card = function Card_Card({ classes, children, ...restProps }) {
    return (
      <article className={classNames(styles.card, 'groupCard__card', classes)} {...restProps}>
        {children}
      </article>
    );
  };
  
  GroupCard.CardCenter = function Card_CardCenter({ classes, children, ...restProps }) {
    return (
      <article className={classNames(styles.cardCenter, 'groupCard__cardCenter', classes)} {...restProps}>
        {children}
      </article>
    );
  }; 

  GroupCard.CardImage = function Card_CardImage({ classes, children, ...restProps }) {
    return (
      <div className={classNames(styles.cardImage, 'groupCard__cardImage', classes)} {...restProps}>
        {children}
      </div>
    );
  }; 


  GroupCard.CardNumber = function Card_CardNumber({ classes, children, ...restProps }) {
    return (
      <span className={classNames(styles.cardNumber, 'groupCard__cardNumber', classes)} {...restProps}>
        {children}
      </span>
    );
  }; 

  GroupCard.CardTitle = function Card_CardTitle({ classes, children, ...restProps }) {
    return (
      <div className={classNames(styles.cardTitle, 'groupCard__cardTitle', classes)} {...restProps}>
        {children}
      </div>
    );
  }; 

  GroupCard.CardDescription = function Card_CardDescription({ classes, children, ...restProps }) {
    return (
      <div className={classNames(styles.cardDescription, 'groupCard__cardDescription', classes)} {...restProps}>
        {children}
      </div>
    );
  }; 

  GroupCard.CardImageCenter = function Card_CardImageCenter({ classes, children, ...restProps }) {
    return (
      <div className={classNames(styles.cardImageCenter, 'groupCard__cardImageCenter', classes)} {...restProps}>
        {children}
      </div>
    );
  }; 

  GroupCard.CardTitleCenter = function Card_CardTitleCenter({ classes, children, ...restProps }) {
    return (
      <div className={classNames(styles.cardTitleCenter, 'groupCard__cardTitleCenter', classes)} {...restProps}>
        {children}
      </div>
    );
  }; 

  GroupCard.CardDescriptionCenter = function Card_CardDescriptionCenter({ classes, children, ...restProps }) {
    return (
      <div className={classNames(styles.cardDescriptionCenter, 'groupCard__cardDescriptionCenter', classes)} {...restProps}>
        {children}
      </div>
    );
  }; 
