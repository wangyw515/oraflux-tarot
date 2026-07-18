import React from 'react';
import styles from './HistoryDeck.module.css';

export default function HistoryDeck({ x, y, dissolved, onClick, language }) {
  const dissolvedClass = dissolved ? styles.dissolved : '';
  return (
    <div
      className={`${styles.deckContainer} ${dissolvedClass}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      onClick={onClick}
      title={language === 'en' ? 'Destiny Chronicle Journal' : '纪事手帐'}
    >
      <img
        src="/UI元素/magic_scroll.png"
        alt="历史记录"
        className={styles.deckImage}
      />
      <div className={styles.scribbleOverlay} />
    </div>
  );
}
