import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');
  const [isVisible, setIsVisible] = useState(true);

  const navItems = [
    { name: 'Overview', path: '/', isAnchor: true, targetId: 'home' },
    { name: 'My Work', path: '/', isAnchor: true, targetId: 'work' },
    { name: 'About', path: '/', isAnchor: true, targetId: 'about' },
    { name: 'Experience', path: '/', isAnchor: true, targetId: 'experience' },
    { name: 'Designs', path: '/', isAnchor: true, targetId: 'designs' },
  ];

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (currentY > lastY && currentY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastY = currentY;

      if (location.pathname !== '/') {
        setActiveTab('');
        return;
      }

      const scrollPos = currentY + 240;
      const homeSec = document.getElementById('home');
      const workSec = document.getElementById('work');
      const aboutSec = document.getElementById('about');
      const expSec = document.getElementById('experience');
      const designsSec = document.getElementById('designs');

      if (designsSec && scrollPos >= designsSec.offsetTop) {
        setActiveTab('Designs');
      } else if (expSec && scrollPos >= expSec.offsetTop) {
        setActiveTab('Experience');
      } else if (aboutSec && scrollPos >= aboutSec.offsetTop) {
        setActiveTab('About');
      } else if (workSec && scrollPos >= workSec.offsetTop) {
        setActiveTab('My Work');
      } else if (homeSec) {
        setActiveTab('Overview');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to initialize
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (item) => {
    if (item.isAnchor) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(item.targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.getElementById(item.targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      setActiveTab(item.name);
    } else {
      navigate(item.path);
      setActiveTab(item.name);
    }
  };

  return (
    <motion.div 
      style={styles.navContainer}
      initial={{ x: '-50%', y: 0, opacity: 1 }}
      animate={{
        x: '-50%',
        y: isVisible ? 0 : -120,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ type: 'spring', bounce: 0, duration: 0.45 }}
    >
      <nav style={{
        ...styles.navBar,
        background: 'rgba(255, 255, 255, 0.70)',
        border: '1px solid rgba(255, 255, 255, 0.72)',
        boxShadow: '0 8px 32px -6px rgba(10, 26, 47, 0.14), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
      }}>
        <div style={styles.brandBadge}>
          <span style={{
            ...styles.bisonIcon,
            color: 'var(--accent-text)',
          }}>✦</span>
          <span style={{
            ...styles.brandName,
            color: 'var(--ink)',
          }}>Anuj Joshi</span>
        </div>
        <div style={{
          ...styles.navDivider,
          background: 'rgba(11, 30, 54, 0.12)',
        }} />
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          const buttonColor = isActive ? 'var(--ink)' : 'var(--muted)';

          return (
            <motion.button
              key={item.name}
              onClick={() => handleNavClick(item)}
              style={{
                ...styles.navButton,
                color: buttonColor,
              }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill-studio"
                  style={{
                    ...styles.activePill,
                    backgroundColor: 'var(--chip)',
                    border: '1px solid var(--border)',
                  }}
                  transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
                />
              )}
              <span style={styles.navText}>{item.name}</span>
            </motion.button>
          );
        })}
        <div style={{
          ...styles.navDivider,
          background: 'rgba(11, 30, 54, 0.12)',
        }} />
        <motion.a 
          href="mailto:anujofficial18@gmail.com"
          style={{
            ...styles.contactPill,
            color: 'var(--ink)',
            background: 'transparent',
            border: '1px solid rgba(11, 30, 54, 0.18)',
          }}
          whileTap={{ scale: 0.95 }}
          whileHover={{ background: 'var(--chip)', borderColor: 'var(--accent)' }}
          transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
        >
          <span>Connect ↗</span>
        </motion.a>
      </nav>
    </motion.div>
  );
}

const styles = {
  navContainer: {
    position: 'fixed',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 1000,
    width: 'auto',
    display: 'flex',
    justifyContent: 'center',
  },
  navBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
    backdropFilter: 'blur(28px) saturate(200%)',
    WebkitBackdropFilter: 'blur(28px) saturate(200%)',
    padding: '5px 8px',
    borderRadius: '100px',
  },
  brandBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '5px 11px',
  },
  bisonIcon: {
    fontSize: '0.92rem',
    transition: 'color 0.3s ease',
  },
  brandName: {
    fontSize: '0.86rem',
    fontWeight: '700',
    letterSpacing: '-0.01em',
    transition: 'color 0.3s ease',
  },
  navDivider: {
    width: '1px',
    height: '14px',
    margin: '0 3px',
    transition: 'background 0.3s ease',
  },
  navButton: {
    position: 'relative',
    background: 'transparent',
    border: 'none',
    outline: 'none',
    padding: '7px 15px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '600',
    borderRadius: '100px',
    transition: 'color 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activePill: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: '100px',
    zIndex: 0,
  },
  navText: {
    position: 'relative',
    zIndex: 1,
  },
  contactPill: {
    fontSize: '0.82rem',
    fontWeight: '600',
    padding: '6px 13px',
    borderRadius: '100px',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    transition: 'all 0.25s ease',
  }
};
