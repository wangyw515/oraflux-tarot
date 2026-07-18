import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import DeckSidebar from './DeckSidebar';
import CardGrid from './CardGrid';
import CardDetailModal from './CardDetailModal';
import { tarotDeck } from '../data/tarotData';
import styles from './DeckModal.module.css';

export default function DeckModal({ isOpen, onClose, language }) {
  const [activeSuit, setActiveSuit] = useState('major');
  const [selectedCard, setSelectedCard] = useState(null);

  const [isRendered, setIsRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const [isContentReady, setIsContentReady] = useState(false);

  // Sync state for opening/closing transitions
  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
      setIsClosing(false);
    } else if (isRendered) {
      setIsClosing(true);
      const timer = setTimeout(() => {
        setIsRendered(false);
        setIsClosing(false);
      }, 350); // matches the 0.35s transition duration
      return () => clearTimeout(timer);
    }
  }, [isOpen, isRendered]);

  // Defer heavy card grid rendering to ensure smooth initial transition
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setIsContentReady(true);
      }, 360);
      return () => clearTimeout(timer);
    } else {
      setIsContentReady(false);
    }
  }, [isOpen]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // ESC key listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isRendered) return null;

  const handleSelectSuit = (suitKey) => {
    setActiveSuit(suitKey);
    const targetElement = document.getElementById(`row-${suitKey}`);
    const container = targetElement?.parentElement;
    if (targetElement && container) {
      container.scrollTo({
        top: targetElement.offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return createPortal(
    <>
      <div className={`${styles.overlay} ${isClosing ? styles.closing : ''}`} onClick={onClose}>
        <div className={`${styles.modal} ${isClosing ? styles.closing : ''}`} onClick={(e) => e.stopPropagation()}>
          
          {/* Main Layout Area */}
          <div className={styles.mainLayout}>
            {/* Left Sidebar */}
            <DeckSidebar
              activeSuit={activeSuit}
              onSelectSuit={handleSelectSuit}
              language={language}
            />

            {/* Right Card Grid */}
            {isContentReady ? (
              <CardGrid
                cards={tarotDeck}
                onSelectCard={setSelectedCard}
              />
            ) : (
              <div className={styles.loadingPlaceholder}>
                <div className={styles.mysticalGlow} />
                <div className={styles.loadingText}>
                  {language === 'en' ? 'Aligning Tarot Constellations...' : '正召集塔罗星象中...'}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Footer Button */}
          <div className={styles.footer}>
            <button className={styles.closeBtn} onClick={onClose}>
              {language === 'en' ? 'Back / Close' : '返回'}
            </button>
          </div>
        </div>
      </div>

      {/* Card Detail sub-modal */}
      <CardDetailModal
        card={selectedCard}
        isOpen={!!selectedCard}
        language={language}
        onClose={() => setSelectedCard(null)}
      />
    </>,
    document.body
  );
}
