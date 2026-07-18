import React, { useState, useEffect } from 'react';
import styles from './GameViewport.module.css';

export default function GameViewport({ children }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const targetWidth = 1656;
      const targetHeight = 931;
      const wScale = window.innerWidth / targetWidth;
      const hScale = window.innerHeight / targetHeight;
      const nextScale = Math.min(wScale, hScale);
      setScale(nextScale);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className={styles.viewport}>
      <div
        className={styles.stageContainer}
        style={{
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
