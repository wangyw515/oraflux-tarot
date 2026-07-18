import React from 'react';
import { getEnglishCardName, keywordTranslations } from '../data/tarotData';
import styles from './CardDetailModal.module.css';

export default function CardDetailModal({ card, isOpen, onClose, language }) {
  if (!isOpen || !card) return null;

  const cardName = language === 'en' ? getEnglishCardName(card.name) : card.name;
  const uprightText = language === 'en' ? (card.uprightEN || card.upright) : card.upright;
  const reversedText = language === 'en' ? (card.reversedEN || card.reversed) : card.reversed;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        
        <div className={styles.content}>
          {/* Left panel: Card image */}
          <div className={styles.imagePanel}>
            <img src={card.displayImage} alt={cardName} className={styles.cardImage} />
          </div>

          {/* Right panel: Meanings */}
          <div className={styles.infoPanel}>
            <h2 className={styles.cardName}>{cardName}</h2>
            
            <div className={styles.keywords}>
              {card.keywords.map((kw, i) => {
                const keywordText = language === 'en' ? (keywordTranslations[kw] || kw) : kw;
                return (
                  <span key={i} className={styles.keywordTag}>{keywordText}</span>
                );
              })}
            </div>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                {language === 'en' ? '▲ Upright Meaning' : '▲ 正位解析 (Upright)'}
              </h3>
              <p className={styles.sectionText}>{uprightText}</p>
            </div>

            <div className={styles.section}>
              <h3 className={`${styles.sectionTitle} ${styles.reversedTitle}`}>
                {language === 'en' ? '▼ Reversed Meaning' : '▼ 逆位解析 (Reversed)'}
              </h3>
              <p className={styles.sectionText}>{reversedText}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
