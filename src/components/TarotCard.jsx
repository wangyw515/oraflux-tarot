import React from 'react';
import styles from './TarotCard.module.css';

export default function TarotCard({ card, onClick, overlapStyle }) {
  return (
    <div 
      className={styles.cardWrapper} 
      onClick={onClick}
      style={overlapStyle}
    >
      <img src={card.displayImage} alt={card.name} className={styles.cardImage} />
      <div className={styles.glowOverlay} />
      <div className={styles.cardLabel}>{card.name}</div>
    </div>
  );
}
