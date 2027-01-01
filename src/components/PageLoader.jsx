import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WORDS = [
  { text: "Designing", italic: false },
  { text: "AI-native", italic: true },
  { text: "fintech", italic: false },
  { text: "experiences", italic: false },
  { text: "with", italic: false },
  { text: "intention,", italic: false },
  { text: "not", italic: true },
  { text: "decoration.", italic: true }
];

export default function PageLoader({ onComplete }) {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const [isCurtainLifting, setIsCurtainLifting] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // Lock scroll during loader
    document.body.style.overflow = 'hidden';

    // Step through words one by one: 0 -> 1 -> 2 ... -> 7
    // Step through words one by one: 0 -> 1 -> 2 ... -> 7
    // Slower, deliberate editorial pacing (420ms per word)
    const interval = setInterval(() => {
      setVisibleIndex((prev) => {
        if (prev < WORDS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          // Once the full sentence is formed, hold for 1000ms so the user can comfortably read it
          setTimeout(() => {
            setIsCurtainLifting(true);
          }, 1000);
          return prev;
        }
      });
    }, 420);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, []);

  const handleCurtainComplete = () => {
    document.body.style.overflow = '';
    setIsRemoved(true);
    if (onComplete) onComplete();
  };

  if (isRemoved) return null;

  return (
    <AnimatePresence onExitComplete={handleCurtainComplete}>
      {!isCurtainLifting && (
        <motion.div
          key="loader-curtain"
          initial={{ y: 0 }}
          exit={{ 
            y: '-100%', 
            transition: { 
              duration: 0.95, 
              ease: [0.76, 0, 0.24, 1] 
            } 
          }}
          style={styles.overlay}
        >
          {/* Centered Sentence Container (X and Y centered) */}
          <div style={styles.sentenceCenterContainer}>
            <h1 style={styles.sentenceHeading}>
              {WORDS.map((word, index) => {
                const isVisible = index <= visibleIndex;
                return (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 16, filter: 'blur(3px)' }}
                    animate={
                      isVisible
                        ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                        : { opacity: 0, y: 16, filter: 'blur(3px)' }
                    }
                    transition={{
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      ...styles.wordSpan,
                      fontStyle: word.italic ? 'italic' : 'normal',
                      color: word.text === 'AI-native' ? 'var(--accent-text)' : 'var(--ink)',
                    }}
                  >
                    {word.text}
                    {index < WORDS.length - 1 ? ' ' : ''}
                  </motion.span>
                );
              })}
            </h1>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100svh',
    background: 'var(--bg)',
    zIndex: 99999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '36px 24px',
    userSelect: 'none',
    pointerEvents: 'auto',
  },
  sentenceCenterContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    width: '100%',
    maxWidth: '860px',
    padding: '0 24px',
  },
  sentenceHeading: {
    fontFamily: "var(--font-family-heading)",
    fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)',
    fontWeight: '450',
    color: 'var(--ink)',
    letterSpacing: '-0.025em',
    lineHeight: 1.28,
    margin: 0,
    textAlign: 'center',
    display: 'inline',
  },
  wordSpan: {
    display: 'inline-block',
    whiteSpace: 'pre',
  },
};
