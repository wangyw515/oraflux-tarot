import React from 'react';
import styles from './BoosterPack.module.css';

export default function BoosterPack({ type, imagePath, x, y, onMouseEnter, onMouseLeave, isHovered, onClick, dissolved }) {
  // map types to specific CSS glow classes
  const glowClass = styles[type] || '';
  const hoveredClass = isHovered ? styles.hovered : '';
  const dissolvedClass = dissolved ? styles.dissolved : '';

  return (
    <div
      className={`${styles.packWrapper} ${glowClass} ${hoveredClass} ${dissolvedClass}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    >
      <img
        src={imagePath}
        alt={`Booster Pack ${type}`}
        className={styles.packImage}
      />
    </div>
  );
}
