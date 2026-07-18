import React from 'react';
import styles from './DescriptionCard.module.css';

export default function DescriptionCard({ theme, title, x, y, height, onMouseEnter, onMouseLeave, isHovered, onClick, dissolved, language }) {
  const themeClass = styles[theme] || '';
  const hoveredClass = isHovered ? styles.hovered : '';
  const dissolvedClass = dissolved ? styles.dissolved : '';

  return (
    <div
      className={`${styles.card} ${themeClass} ${hoveredClass} ${dissolvedClass}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        height: height ? `${height}px` : undefined,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    >
      <div className={`${styles.title} ${language === 'en' ? styles.englishFont : ''}`}>{title}</div>
    </div>
  );
}
