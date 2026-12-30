import React, { useEffect, useRef } from 'react';

export default function Ticker({ embedded = false, style: customStyle }) {
  const contentRef = useRef(null);

  const highlights = [
    '3+ Years of Experience',
    'Product Designer',
    'Fintech & SaaS UX Specialist',
    'UX Designer at Pixela UX/UI Studio',
    'Ex-Codiotic Technologies',
    'Sarthi AI Trade System',
    'AI Product Design',
    'Scalable Design Systems Architect',
    '10,000+ Active Traders Served',
    'Google UX Certified',
    'Indore, India',
  ];

  // Quadruple highlights list so -50% translateX loop is 100% seamless on all screen sizes
  const marqueeItems = [...highlights, ...highlights, ...highlights, ...highlights];

  // Apple §16 Agency: pause animation when tab is hidden (saves CPU/battery)
  // and on keyboard focus inside the ticker
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const syncVisibility = () => {
      el.style.animationPlayState = document.hidden ? 'paused' : 'running';
    };

    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  const resolvedStyle = {
    ...styles.container,
    ...(embedded ? styles.embeddedContainer : null),
    ...customStyle,
  };

  return (
    <div
      className={`marquee-container${embedded ? ' marquee-container--embedded' : ''}`}
      style={resolvedStyle}
      // Pause on focus (keyboard navigation) — Apple §16 Agency
      onFocus={() => contentRef.current && (contentRef.current.style.animationPlayState = 'paused')}
      onBlur={() => contentRef.current && !document.hidden && (contentRef.current.style.animationPlayState = 'running')}
    >
      <div className="marquee-content" ref={contentRef}>
        {marqueeItems.map((item, index) => (
          <div key={index} className="marquee-item">
            <span>{item}</span>
            <span className="marquee-star">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    margin: 0,
    backgroundColor: '#FFFFFF',
    userSelect: 'none',
    borderTop: 'none',
    borderBottom: 'none',
  },
  embeddedContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderTop: 'none',
    borderBottom: 'none',
  },
};
