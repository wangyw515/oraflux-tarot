import React from 'react';
import { suitsInfo } from '../data/tarotData';
import styles from './DeckSidebar.module.css';

export default function DeckSidebar({ activeSuit, onSelectSuit, language }) {
  const suitsKeys = ['major', 'wands', 'cups', 'swords', 'pentacles'];

  const getEnglishSuitName = (key) => {
    const names = {
      major: 'Major Arcana',
      wands: 'Suit of Wands',
      cups: 'Suit of Cups',
      swords: 'Suit of Swords',
      pentacles: 'Suit of Pentacles'
    };
    return names[key] || key;
  };

  const getEnglishSuitDesc = (key) => {
    const descs = {
      major: 'The core skeleton of Tarot, revealing major spiritual growth, life lessons, and inevitable fate cycles.',
      wands: 'Represents the Fire element. Symbolizes action, passion, inspiration, career creation, and willpower.',
      cups: 'Represents the Water element. Symbolizes emotions, relationships, intuition, sub-conscious feelings, and empathy.',
      swords: 'Represents the Air element. Symbolizes mind, rational thoughts, decisions, conflicts, and courage.',
      pentacles: 'Represents the Earth element. Symbolizes material wealth, stability, practical efforts, health, and accumulation.'
    };
    return descs[key] || '';
  };

  return (
    <div className={styles.sidebar}>
      <h3 className={styles.sidebarTitle}>{language === 'en' ? 'Categories' : '牌组分类'}</h3>
      
      <div className={styles.suitList}>
        {suitsKeys.map((key) => {
          const info = suitsInfo[key];
          const isActive = activeSuit === key;

          return (
            <button
              key={key}
              className={`${styles.suitBtn} ${isActive ? styles.active : ''}`}
              onClick={() => onSelectSuit(key)}
            >
              <span className={styles.suitName}>
                {language === 'en' ? getEnglishSuitName(key) : info.name}
              </span>
              <span className={styles.suitCount}>{info.count}/78</span>
            </button>
          );
        })}
      </div>

      {/* Description Panel */}
      <div className={styles.descPanel}>
        <h4 className={styles.descTitle}>
          {language === 'en' 
            ? (getEnglishSuitName(activeSuit) || 'Suit Info') 
            : (suitsInfo[activeSuit]?.name || '牌组说明')}
        </h4>
        <p className={styles.descContent}>
          {language === 'en'
            ? (getEnglishSuitDesc(activeSuit) || 'Click categories to view their symbolic meanings in tarot.')
            : (suitsInfo[activeSuit]?.description || '点击上方牌组类别查看其在占卜中的精神喻意与地位。')}
        </p>
      </div>
    </div>
  );
}
