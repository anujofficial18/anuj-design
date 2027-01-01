import React, { useState, useEffect, useId } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const mobileMenuId = useId();
  const [activeTab, setActiveTab] = useState('Overview');
  const [isVisible, setIsVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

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

      if (currentY > lastY && currentY > 100 && !menuOpen) {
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
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname, menuOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleNavClick = (item) => {
    setMenuOpen(false);
    if (item.isAnchor) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(item.targetId);
          if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        }, 120);
      } else {
        const el = document.getElementById(item.targetId);
        if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      }
      setActiveTab(item.name);
    } else {
      navigate(item.path);
      setActiveTab(item.name);
    }
  };

  const navTransition = reduceMotion
    ? { duration: 0.01 }
    : { type: 'spring', bounce: 0, duration: 0.45 };

  return (
    <>
      <motion.div
        className="navbar-float-wrapper fixed left-1/2 z-[1000] flex w-[calc(100vw-24px)] max-w-[calc(100vw-24px)] justify-center md:w-auto md:max-w-none"
        style={{ top: 'max(12px, calc(env(safe-area-inset-top, 0px) + 8px))' }}
        initial={false}
        animate={{
          x: '-50%',
          y: isVisible ? 0 : -120,
          opacity: isVisible ? 1 : 0,
        }}
        transition={navTransition}
      >
        {/* Desktop Navigation (768px and above — preserved intact) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-[3px] rounded-full px-[8px] py-[5px]"
          style={styles.navBarSurface}
        >
          <div style={styles.brandBadge}>
            <span style={{ ...styles.bisonIcon, color: 'var(--accent-text)' }}>✦</span>
            <span style={{ ...styles.brandName, color: 'var(--ink)' }}>Anuj Joshi</span>
          </div>
          <div style={{ ...styles.navDivider, background: 'rgba(11, 30, 54, 0.12)' }} />
          {navItems.map((item) => {
            const isActive = activeTab === item.name;
            const buttonColor = isActive ? 'var(--ink)' : 'var(--muted)';

            return (
              <motion.button
                key={item.name}
                type="button"
                onClick={() => handleNavClick(item)}
                style={{
                  ...styles.navButton,
                  color: buttonColor,
                }}
                whileTap={reduceMotion ? undefined : { scale: 0.94 }}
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
          <div style={{ ...styles.navDivider, background: 'rgba(11, 30, 54, 0.12)' }} />
          <motion.a
            href="mailto:anujofficial18@gmail.com"
            style={{
              ...styles.contactPill,
              color: 'var(--ink)',
              background: 'transparent',
              border: '1px solid rgba(11, 30, 54, 0.18)',
            }}
            whileTap={reduceMotion ? undefined : { scale: 0.95 }}
            whileHover={reduceMotion ? undefined : { background: 'var(--chip)', borderColor: 'var(--accent)' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
          >
            <span>Connect ↗</span>
          </motion.a>
        </nav>

        {/* Mobile Navigation (below 768px — "Anuj Joshi", menu button, and "Connect" only) */}
        <nav
          aria-label="Mobile navigation"
          className="flex w-full items-center justify-between gap-2 rounded-full px-3 py-1 md:hidden"
          style={styles.navBarSurface}
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(navItems[0]);
            }}
            className="inline-flex min-h-[44px] min-w-0 items-center gap-1.5 px-2 text-sm font-bold tracking-[-0.01em] text-[#0B1E36]"
          >
            <span className="shrink-0 text-[#0B69D4]" aria-hidden="true">
              ✦
            </span>
            <span className="truncate">Anuj Joshi</span>
          </a>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls={mobileMenuId}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full border border-[#0B1E36]/15 bg-white/80 text-[#0B1E36] transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>

            <a
              href="mailto:anujofficial18@gmail.com"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#0B1E36]/20 bg-white/90 px-3.5 text-xs font-semibold text-[#0B1E36] transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36]"
            >
              Connect
            </a>
          </div>
        </nav>
      </motion.div>

      {/* Mobile Menu Drawer + Backdrop */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[999] bg-[#0B1E36]/20 backdrop-blur-[2px] md:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {menuOpen && (
        <div
          id={mobileMenuId}
          role="dialog"
          aria-label="Section links"
          style={{
            top: 'calc(max(12px, env(safe-area-inset-top, 0px) + 8px) + 60px)',
            left: 'max(12px, env(safe-area-inset-left, 0px))',
            right: 'max(12px, env(safe-area-inset-right, 0px))',
            maxHeight: 'calc(100dvh - max(12px, env(safe-area-inset-top, 0px) + 8px) - 80px - env(safe-area-inset-bottom, 0px))',
            paddingBottom: 'max(12px, env(safe-area-inset-bottom, 0px))',
          }}
          className="fixed z-[1001] overflow-y-auto overscroll-contain rounded-3xl border border-[#DCE8F5] bg-white/95 p-3 shadow-[0_24px_48px_-12px_rgba(10,26,47,0.24)] backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.name;
              return (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1E36] ${
                      isActive
                        ? 'bg-[#2D8CEE]/10 text-[#0B1E36]'
                        : 'text-[#334155] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#0B69D4]" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}

const styles = {
  navBarSurface: {
    backdropFilter: 'blur(28px) saturate(200%)',
    WebkitBackdropFilter: 'blur(28px) saturate(200%)',
    background: 'rgba(255, 255, 255, 0.78)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    boxShadow: '0 8px 32px -6px rgba(10, 26, 47, 0.14), 0 1px 0 rgba(255, 255, 255, 0.9) inset',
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
  },
};
