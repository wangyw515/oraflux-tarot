import React from 'react';
import styles from './CardDeck.module.css';

export default function CardDeck({ x, y, dissolved, onClick }) {
  const dissolvedClass = dissolved ? styles.dissolved : '';
  return (
    <div
      className={`${styles.deckContainer} ${dissolvedClass}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      onClick={onClick}
    >
      <img
        src="/UI元素/牌堆.png"
        alt="牌堆"
        className={styles.deckImage}
      />
    </div>
  );
}
