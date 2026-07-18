import React from 'react';
import styles from './TarotTable.module.css';

export default function TarotTable({ zoomed }) {
  return (
    <div className={`${styles.table} ${zoomed ? styles.zoomed : ''}`}>
      {/* Smoky textured overlay to add dark magical atmosphere */}
      <div className={styles.smokeOverlay} />
    </div>
  );
}
