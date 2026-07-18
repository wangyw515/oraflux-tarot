import React from 'react';
import TarotCard from './TarotCard';
import styles from './CardGrid.module.css';

const suitCNNames = {
  major: '大阿卡纳 (Major Arcana)',
  wands: '权杖牌组 (Suit of Wands)',
  cups: '圣杯牌组 (Suit of Cups)',
  swords: '宝剑牌组 (Suit of Swords)',
  pentacles: '星币牌组 (Suit of Pentacles)'
};

export default function CardGrid({ cards, onSelectCard }) {
  // Group cards by suit
  const groupedCards = cards.reduce((groups, card) => {
    if (!groups[card.suit]) {
      groups[card.suit] = [];
    }
    groups[card.suit].push(card);
    return groups;
  }, { major: [], wands: [], cups: [], swords: [], pentacles: [] });

  const suitsKeys = ['major', 'wands', 'cups', 'swords', 'pentacles'];

  return (
    <div className={styles.gridContainer}>
      {suitsKeys.map((suitKey) => {
        const suitCards = groupedCards[suitKey] || [];
        if (suitCards.length === 0) return null;

        return (
          <div key={suitKey} id={`row-${suitKey}`} className={styles.suitRow}>
            <h3 className={styles.rowTitle}>{suitCNNames[suitKey]}</h3>
            <div className={styles.cardsWrapper}>
              {suitCards.map((card, index) => {
                // Adjust overlap based on card count and suit
                const isMajor = suitKey === 'major';
                const overlapVal = isMajor ? '-48px' : '-35px';
                const isLast = index === suitCards.length - 1;

                const overlapStyle = {
                  marginRight: isLast ? '0px' : overlapVal
                };

                return (
                  <TarotCard
                    key={card.id}
                    card={card}
                    overlapStyle={overlapStyle}
                    onClick={() => onSelectCard(card)}
                  />
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
