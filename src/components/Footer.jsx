import React, { useState } from 'react';
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon, ArrowRight, CheckIcon } from './Icons';

export default function Footer({ setPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 4000);
    }
  };

  const handleNav = (pageId) => {
    setPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: '#f8f9fa', borderTop: '1px solid rgba(9, 9, 11, 0.08)', color: '#1f2937' }}>
      {/* Top Banner CTA */}
      <div 
        style={{
          borderBottom: '1px solid rgba(9, 9, 11, 0.08)',
          padding: '60px 5%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '30px',
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%'
        }}
      >
        <div>
          <h3 style={{ fontSize: '1.8rem', fontFamily: 'var(--font-heading)', fontWeight: '700', marginBottom: '8px', color: '#09090b' }}>
            Ready to Protect Your Architectural Vision?
          </h3>
          <p style={{ color: '#4b5563', maxWidth: '600px', fontSize: '0.95rem', margin: 0 }}>
            Get in touch with Trivandrum's premium roofing crew. From high-end nano tiles to industrial PEB structures.
          </p>
        </div>
        <div>
          <button 
            onClick={() => handleNav('contact')} 
            className="btn-premium btn-red"
            style={{ display: 'inline-flex', alignItems: 'center' }}
          >
            Get Premium Consultation <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div 
        className="grid-4" 
        style={{ 
          maxWidth: '1400px', 
          margin: '0 auto', 
          padding: '80px 5%', 
          width: '100%' 
        }}
      >
        {/* Column 1: Company Profile */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }} onClick={() => handleNav('home')}>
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
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.4rem', textTransform: 'uppercase', color: '#09090b' }}>
              ALCO <span style={{ fontWeight: '300', color: 'var(--brand-red)' }}>ROOFING</span>
            </span>
          </div>
          <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
            Delivering bespoke, premium, and durable roofing structures across Kerala for over two decades. Engineered to survive monsoons; designed to stun.
          </p>
          {/* Certificates logos placeholders */}
          <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: '700', border: '1px solid rgba(9, 9, 11, 0.15)', padding: '5px 10px', borderRadius: '3px', color: '#4b5563' }}>
              ISO 9001
            </span>
            <span style={{ fontSize: '0.75rem', fontWeight: '700', border: '1px solid rgba(9, 9, 11, 0.15)', padding: '5px 10px', borderRadius: '3px', color: '#4b5563' }}>
              TUV CERTIFIED
            </span>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div>
          <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-heading)', fontWeight: '600', marginBottom: '25px', color: '#09090b', position: 'relative' }}>
            Quick Links
            <span style={{ position: 'absolute', bottom: '-8px', left: 0, width: '30px', height: '2px', backgroundColor: 'var(--brand-red)' }}></span>
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {['home', 'about', 'services', 'contact'].map((page) => (
              <li key={page}>
                <button
                  onClick={() => handleNav(page)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#4b5563',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                    padding: 0,
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => e.target.style.color = '#09090b'}
                  onMouseLeave={(e) => e.target.style.color = '#4b5563'}
                >
                  {page === 'home' && 'Home'}
                  {page === 'about' && 'About Us'}
                  {page === 'services' && 'Roofing Services'}
                  {page === 'contact' && 'Contact Us'}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Featured Specialties */}
        <div>
          <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-heading)', fontWeight: '600', marginBottom: '25px', color: '#09090b', position: 'relative' }}>
            Roofing Systems
            <span style={{ position: 'absolute', bottom: '-8px', left: 0, width: '30px', height: '2px', backgroundColor: 'var(--brand-red)' }}></span>
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {[
              'PEB Structures',
              'Nano Tile Roofing',
              'Solar Tiles Roofing',
              'Glass Roofing',
              'PUF Sandwich Panels'
            ].map((srv) => (
              <li key={srv}>
                <button
                  onClick={() => handleNav('services')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#4b5563',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                    padding: 0
                  }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--brand-red)'}
                  onMouseLeave={(e) => e.target.style.color = '#4b5563'}
                >
                  {srv}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact & Newsletter */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h4 style={{ fontSize: '1.1rem', fontFamily: 'var(--font-heading)', fontWeight: '600', color: '#09090b', position: 'relative', marginBottom: '5px' }}>
            Trivandrum Office
            <span style={{ position: 'absolute', bottom: '-8px', left: 0, width: '30px', height: '2px', backgroundColor: 'var(--brand-red)' }}></span>
          </h4>
          
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' }}>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.9rem', color: '#4b5563' }}>
              <MapPinIcon className="w-5 h-5 red-highlight" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>Alco Tower, bypass Road, Kazhakkoottam, Trivandrum, Kerala 695582</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: '#4b5563' }}>
              <PhoneIcon className="w-4 h-4 red-highlight" />
              <a href="tel:+919876543210" style={{ color: '#4b5563' }} onMouseEnter={(e) => e.target.style.color = '#09090b'} onMouseLeave={(e) => e.target.style.color = '#4b5563'}>
                +91 98765 43210
              </a>
            </li>
          </ul>

          {/* Mini Newsletter Subscribe */}
          <form onSubmit={handleSubscribe} style={{ marginTop: '15px', position: 'relative' }}>
            <p style={{ fontSize: '0.8rem', color: '#71717a', marginBottom: '8px' }}>
              Subscribe for custom design guides and pricing.
            </p>
            <div style={{ display: 'flex', width: '100%' }}>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  flexGrow: 1,
                  padding: '10px 14px',
                  backgroundColor: '#ffffff',
                  border: '1px solid rgba(9, 9, 11, 0.15)',
                  borderRadius: '4px 0 0 4px',
                  color: '#09090b',
                  fontSize: '0.85rem',
                  outline: 'none',
                  borderRight: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: subscribed ? '#10b981' : 'var(--brand-red)',
                  border: 'none',
                  borderRadius: '0 4px 4px 0',
                  color: 'white',
                  padding: '0 16px',
                  cursor: 'pointer',
                  transition: 'var(--transition-fast)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {subscribed ? <CheckIcon className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
            {subscribed && (
              <p style={{ color: '#10b981', fontSize: '0.75rem', marginTop: '6px', position: 'absolute' }}>
                Thank you! You are now subscribed.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Copyright bar - Minimal dark cap to blend styles */}
      <div 
        style={{ 
          backgroundColor: '#0a0a0c', 
          borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
          padding: '25px 5%',
          fontSize: '0.85rem',
          color: '#a1a1aa'
        }}
      >
        <div 
          style={{ 
            maxWidth: '1400px', 
            margin: '0 auto', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px'
          }}
        >
          <span>© {new Date().getFullYear()} Alco Roofing. All rights reserved.</span>
          <span>©Designed by Krypton Labs with ❤️</span>
          <div style={{ display: 'flex', gap: '25px' }}>
            <a href="#" style={{ color: '#a1a1aa' }} onMouseEnter={(e) => e.target.style.color = '#ffffff'} onMouseLeave={(e) => e.target.style.color = '#a1a1aa'}>Privacy Policy</a>
            <a href="#" style={{ color: '#a1a1aa' }} onMouseEnter={(e) => e.target.style.color = '#ffffff'} onMouseLeave={(e) => e.target.style.color = '#a1a1aa'}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
