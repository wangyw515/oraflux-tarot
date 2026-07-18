import React from 'react';
import styles from './StartButton.module.css';

export default function StartButton({ x, y, onClick, dissolved, language }) {
  const dissolvedClass = dissolved ? styles.dissolved : '';
  return (
    <button
      className={`${styles.button} ${dissolvedClass}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      onClick={onClick}
    >
      {/* Glossy sheen reflection effect */}
      <div className={styles.sheen} />
      
      {/* Double border design */}
      <div className={styles.innerBorder}>
        <span className={styles.playIcon}>▶</span>
        <span className={`${styles.text} ${language === 'en' ? styles.englishFont : ''}`}>{language === 'en' ? 'Begin Divination' : '开启占卜'}</span>
      </div>
    </button>
  );
}
