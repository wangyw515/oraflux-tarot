import React, { useState, useEffect } from 'react';
import styles from './GameStage.module.css';
import TitleBoard from './TitleBoard';
import TarotTable from './TarotTable';
import BoosterPack from './BoosterPack';
import DescriptionCard from './DescriptionCard';
import StartButton from './StartButton';
import CardDeck from './CardDeck';
import HistoryDeck from './HistoryDeck';
import DeckModal from './DeckModal';
import HistoryModal from './HistoryModal';
import DivinationFlow from './DivinationFlow';
import { tarotDeck } from '../data/tarotData';

export default function GameStage() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [isStarted, setIsStarted] = useState(false);
  const [showDeckModal, setShowDeckModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [language, setLanguage] = useState('zh'); // 'zh' | 'en'

  // Background preload for 78 card images
  useEffect(() => {
    tarotDeck.forEach((card) => {
      const img = new Image();
      img.src = card.displayImage;
    });
  }, []);

  const handleSelect = (index) => {
    setSelectedIndex((prev) => {
      const next = prev === index ? null : index;
      if (next === null) {
        setIsStarted(false);
      }
      return next;
    });
  };

  return (
    <div className={styles.stage}>
      {/* Background ambient glow/vignette effect */}
      <div className={styles.ambientGlow} />
      
      {/* 1. Tarot Table */}
      <TarotTable zoomed={isStarted} />
 
      {/* 2. Title Board (hanging sign) */}
      <TitleBoard 
        rolledUp={isStarted} 
        language={language}
        setLanguage={setLanguage}
      />

      {/* 3. Booster Packages */}
      <div className={styles.packsContainer}>
        <BoosterPack
          type="gold"
          imagePath="/UI元素/booster_pack1.png"
          x={410}
          y={290}
          isHovered={hoveredIndex === 0 || selectedIndex === 0}
          onMouseEnter={() => setHoveredIndex(0)}
          onMouseLeave={() => setHoveredIndex(null)}
          onClick={() => handleSelect(0)}
          dissolved={isStarted}
        />
        <BoosterPack
          type="purple"
          imagePath="/UI元素/booster_pack2.png"
          x={650}
          y={290}
          isHovered={hoveredIndex === 1 || selectedIndex === 1}
          onMouseEnter={() => setHoveredIndex(1)}
          onMouseLeave={() => setHoveredIndex(null)}
          onClick={() => handleSelect(1)}
          dissolved={isStarted}
        />
        <BoosterPack
          type="cyan"
          imagePath="/UI元素/booster_pack3.png"
          x={890}
          y={290}
          isHovered={hoveredIndex === 2 || selectedIndex === 2}
          onMouseEnter={() => setHoveredIndex(2)}
          onMouseLeave={() => setHoveredIndex(null)}
          onClick={() => handleSelect(2)}
          dissolved={isStarted}
        />
      </div>

      {/* 4. Description Cards */}
      <DescriptionCard
        theme="purple"
        title={language === 'en' ? 'Single Draw' : '单牌占卜'}
        x={418}
        y={482}
        height={56.7305}
        isHovered={hoveredIndex === 0 || selectedIndex === 0}
        onMouseEnter={() => setHoveredIndex(0)}
        onMouseLeave={() => setHoveredIndex(null)}
        onClick={() => handleSelect(0)}
        dissolved={isStarted}
        language={language}
      />
      <DescriptionCard
        theme="purple"
        title={language === 'en' ? 'Three Cards' : '三牌占卜'}
        x={665}
        y={482}
        height={55.5391}
        isHovered={hoveredIndex === 1 || selectedIndex === 1}
        onMouseEnter={() => setHoveredIndex(1)}
        onMouseLeave={() => setHoveredIndex(null)}
        onClick={() => handleSelect(1)}
        dissolved={isStarted}
        language={language}
      />
      <DescriptionCard
        theme="purple"
        title={language === 'en' ? 'Seven Cards' : '七牌占卜'}
        x={905}
        y={481}
        height={54.5703}
        isHovered={hoveredIndex === 2 || selectedIndex === 2}
        onMouseEnter={() => setHoveredIndex(2)}
        onMouseLeave={() => setHoveredIndex(null)}
        onClick={() => handleSelect(2)}
        dissolved={isStarted}
        language={language}
      />

      {/* 5. Start Button */}
      <StartButton
        x={542}
        y={557}
        language={language}
        onClick={() => {
          if (selectedIndex !== null) {
            setIsStarted(true);
          }
        }}
        dissolved={isStarted}
      />

      {/* 6. Card Deck */}
      <CardDeck
        x={1180}
        y={530}
        dissolved={isStarted}
        onClick={() => {
          setShowDeckModal(true);
        }}
      />

      {/* 6.5 History Grimoire Deck */}
      <HistoryDeck
        x={30}
        y={180}
        dissolved={isStarted}
        language={language}
        onClick={() => {
          setShowHistoryModal(true);
        }}
      />

      {/* 7. Back Arrow Button (Visible only when isStarted is true) */}
      <div
        className={`${styles.backButton} ${isStarted ? styles.visible : ''}`}
        onClick={() => {
          setIsStarted(false);
          setShowDeckModal(false);
          setShowHistoryModal(false);
        }}
      >
        <img
          src="/UI元素/箭头.png"
          alt="返回"
          className={styles.backArrowImage}
        />
      </div>

      {/* 7.5 Divination Flow Component (Question Input & Draw process) */}
      {isStarted && (
        <DivinationFlow
          selectedIndex={selectedIndex}
          isStarted={isStarted}
          language={language}
        />
      )}

      {/* 8. Tarot Deck Modal */}
      <DeckModal
        isOpen={showDeckModal}
        language={language}
        onClose={() => {
          setShowDeckModal(false);
        }}
      />

      {/* 9. Destiny Chronicle History Modal */}
      <HistoryModal
        isOpen={showHistoryModal}
        language={language}
        onClose={() => {
          setShowHistoryModal(false);
        }}
      />
    </div>
  );
}
