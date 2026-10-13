import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');
  const [isVisible, setIsVisible] = useState(true);

  const [isHeroMode, setIsHeroMode] = useState(location.pathname === '/');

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

      // When on the homepage, check if within hero section
      if (location.pathname === '/') {
        const heroEl = document.getElementById('home');
        const heroHeight = heroEl ? heroEl.offsetHeight : 680;
        setIsHeroMode(currentY < heroHeight - 140);
      } else {
        setIsHeroMode(false);
      }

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
      initial={{ x: '-50%', y: 0 }}
      animate={{ x: '-50%', y: isVisible ? 0 : -120 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav style={{
        ...styles.navBar,
        background: isHeroMode 
          ? 'rgba(20, 26, 68, 0.42)' 
          : 'rgba(255, 255, 255, 0.85)',
        border: isHeroMode 
          ? '1px solid rgba(255, 255, 255, 0.12)' 
          : '1px solid rgba(17, 16, 17, 0.08)',
        boxShadow: isHeroMode 
          ? '0 12px 36px -8px rgba(10, 14, 45, 0.4)' 
          : '0 4px 20px rgba(0, 0, 0, 0.04), 0 2px 6px rgba(0, 0, 0, 0.02)',
      }}>
        <div style={styles.brandBadge}>
          <span style={{
            ...styles.bisonIcon,
            color: isHeroMode ? '#BCC4F1' : '#4F46E5',
          }}>✦</span>
          <span style={{
            ...styles.brandName,
            color: isHeroMode ? '#FFFFFF' : '#0E0E0F',
          }}>Anuj Joshi</span>
        </div>
        <div style={{
          ...styles.navDivider,
          background: isHeroMode ? 'rgba(255, 255, 255, 0.14)' : '#EAEAEA',
        }} />
        {navItems.map((item) => {
          const isActive = activeTab === item.name;
          const buttonColor = isHeroMode
            ? (isActive ? '#FFFFFF' : 'rgba(228, 233, 250, 0.72)')
            : (isActive ? '#0E0E0F' : '#666668');

          return (
            <button
              key={item.name}
              onClick={() => handleNavClick(item)}
              style={{
                ...styles.navButton,
                color: buttonColor,
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill-studio"
                  style={{
                    ...styles.activePill,
                    backgroundColor: isHeroMode 
                      ? 'rgba(255, 255, 255, 0.14)' 
                      : '#F4F4F6',
                    border: isHeroMode 
                      ? '1px solid rgba(255, 255, 255, 0.1)' 
                      : 'none',
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span style={styles.navText}>{item.name}</span>
            </button>
          );
        })}
        <div style={{
          ...styles.navDivider,
          background: isHeroMode ? 'rgba(255, 255, 255, 0.14)' : '#EAEAEA',
        }} />
        <a 
          href="mailto:anujofficial18@gmail.com"
          style={{
            ...styles.contactPill,
            color: isHeroMode ? '#FFFFFF' : '#0E0E0F',
            background: isHeroMode ? 'rgba(255, 255, 255, 0.1)' : '#F4F4F6',
            border: isHeroMode ? '1px solid rgba(255, 255, 255, 0.18)' : '1px solid #EAEAEA',
          }}
        >
          <span>Connect ↗</span>
        </a>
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
    backdropFilter: 'blur(20px) saturate(180%)',
    WebkitBackdropFilter: 'blur(20px) saturate(180%)',
    padding: '5px 8px',
    borderRadius: '100px',
    transition: 'background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease',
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
