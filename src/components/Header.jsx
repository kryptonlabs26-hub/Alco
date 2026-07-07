import React, { useState, useEffect } from 'react';
import { MenuIcon, CloseIcon, PhoneIcon } from './Icons';

export default function Header({ currentPage, setPage, openQuoteModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId) => {
    setPage(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 900,
          transition: 'var(--transition-smooth)',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(9, 9, 11, 0.08)',
          boxShadow: isScrolled ? '0 10px 30px -10px rgba(0,0,0,0.08)' : 'none',
          padding: isScrolled ? '15px 5%' : '20px 5%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            cursor: 'pointer',
            gap: '10px' 
          }}
        >
          {/* Sloped Roof Logo Icon */}
          <div style={{ position: 'relative', width: '32px', height: '24px' }}>
            <div style={{
              position: 'absolute',
              width: '2px',
              height: '20px',
              backgroundColor: 'var(--brand-red)',
              transform: 'rotate(45deg)',
              top: '2px',
              left: '10px',
              transformOrigin: 'top'
            }} />
            <div style={{
              position: 'absolute',
              width: '2px',
              height: '20px',
              backgroundColor: '#09090b',
              transform: 'rotate(-45deg)',
              top: '2px',
              left: '24px',
              transformOrigin: 'top'
            }} />
            <div style={{
              position: 'absolute',
              width: '12px',
              height: '2px',
              backgroundColor: 'var(--brand-red)',
              bottom: '2px',
              left: '10px',
            }} />
          </div>
          <span style={{ 
            fontFamily: 'var(--font-heading)', 
            fontWeight: '800', 
            fontSize: '1.4rem', 
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: '#09090b'
          }}>
            ALCO <span style={{ fontWeight: '300', color: 'var(--brand-red)' }}>ROOFING</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '35px' }} className="desktop-only-nav">
          <ul style={{ display: 'flex', listStyle: 'none', gap: '30px' }}>
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`hover-line-nav ${currentPage === item.id ? 'active' : ''}`}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: currentPage === item.id ? 'var(--brand-red)' : '#4b5563',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.95rem',
                    fontWeight: currentPage === item.id ? '600' : '500',
                    cursor: 'pointer',
                    padding: '8px 0',
                    transition: 'var(--transition-fast)',
                  }}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Button Desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }} className="desktop-only-nav">
          <a 
            href="tel:+919876543210" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              fontSize: '0.9rem',
              color: '#4b5563',
              fontWeight: '600'
            }}
          >
            <PhoneIcon className="w-4 h-4 red-highlight" />
            <span>+91 98765 43210</span>
          </a>
          <button 
            onClick={openQuoteModal} 
            className="btn-premium btn-red"
            style={{ padding: '10px 20px', fontSize: '0.85rem' }}
          >
            Get Estimate
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          style={{
            background: 'none',
            border: 'none',
            color: '#09090b',
            cursor: 'pointer',
            padding: '5px',
          }}
          className="mobile-only-burger"
        >
          <MenuIcon className="w-7 h-7" />
        </button>
      </header>

      {/* Mobile Drawer Navigation overlay */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '100%',
          height: '100vh',
          zIndex: 1000,
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          display: 'flex',
          flexDirection: 'column',
          padding: '40px 30px',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
          {/* Logo in Drawer */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.2rem', color: '#09090b' }}>
              ALCO <span style={{ color: 'var(--brand-red)' }}>ROOFING</span>
            </span>
          </div>
          {/* Close button */}
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              background: 'rgba(0, 0, 0, 0.05)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#09090b',
              cursor: 'pointer',
            }}
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Nav Links in Drawer */}
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '25px', listStyle: 'none', padding: 0 }}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentPage === item.id ? 'var(--brand-red)' : '#09090b',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.8rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  padding: '10px 0',
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Extra contact details in Drawer */}
        <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(0, 0, 0, 0.08)', paddingTop: '30px' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-dark-secondary)', marginBottom: '15px' }}>
            LOCAL SERVICE AREA: TRIVANDRUM & KERALA
          </p>
          <a
            href="tel:+919876543210"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '1.2rem',
              color: '#09090b',
              fontWeight: '600',
              marginBottom: '20px',
            }}
          >
            <PhoneIcon className="w-5 h-5 red-highlight" />
            <span>+91 98765 43210</span>
          </a>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              openQuoteModal();
            }}
            className="btn-premium btn-red"
            style={{ width: '100%' }}
          >
            Request Instant Estimate
          </button>
        </div>
      </div>

      {/* Extra CSS rules specifically for responsive header display */}
      <style>{`
        @media (max-width: 900px) {
          .desktop-only-nav {
            display: none !important;
          }
        }
        @media (min-width: 901px) {
          .mobile-only-burger {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
