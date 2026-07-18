import React, { useState, useEffect, useRef } from 'react';
import styles from './TitleBoard.module.css';

export default function TitleBoard({ rolledUp, language, setLanguage }) {
  const [isOpen, setIsOpen] = useState(false);
  const boardRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (boardRef.current && !boardRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div 
      ref={boardRef}
      className={`${styles.board} ${rolledUp ? styles.rolledUp : ''}`}
    >
      <div 
        className={styles.signWrapper}
        onClick={() => {
          if (!rolledUp) {
            setIsOpen(!isOpen);
          }
        }}
        style={{ cursor: 'pointer', display: 'block' }}
      >
        {/* Directly render the hanging sign image asset */}
        <img
          src="/UI元素/hanging_sign.png"
          alt="ORAFLUX TAROT"
          className={styles.signImage}
        />
      </div>

      {isOpen && !rolledUp && (
        <div className={styles.dropdownMenu}>
          <div className={styles.menuTitle}>
            {language === 'zh' ? '✨ 选择语言 / Language' : '✨ Select Language'}
          </div>
          <div className={styles.menuDivider} />
          <button 
            className={`${styles.menuItem} ${language === 'zh' ? styles.active : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setLanguage('zh');
              setIsOpen(false);
            }}
          >
            🇨🇳 中文 (Chinese)
          </button>
          <button 
            className={`${styles.menuItem} ${language === 'en' ? styles.active : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setLanguage('en');
              setIsOpen(false);
            }}
          >
            🇺🇸 English
          </button>
        </div>
      )}
    </div>
  );
}
