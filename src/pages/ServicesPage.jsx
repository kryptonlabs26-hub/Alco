import React, { useState } from 'react';
import * as Icons from '../components/Icons';

import pebImg from '../assets/peb_structure.png';
import nanoImg from '../assets/nano.jpg';
import upvcImg from '../assets/upvc.jpg';
import pufImg from '../assets/puf_sandwich.jpg';
import onduvillaImg from '../assets/onduvilla.jpg';
import glassImg from '../assets/glass_roofing.webp';
import solarImg from '../assets/solar_tile.jpg';
import tensileImg from '../assets/Tensile.jpg';
import polyImg from '../assets/polycarbonate_roofing.webp';

export default function ServicesPage({ openQuoteModal, setModalPreFill }) {
  const [filter, setFilter] = useState('all');
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'peb', title: 'PEB Structure',
      tagline: 'Quick-install steel buildings for commercial and industrial needs.',
      desc: 'Pre-Engineered Buildings (PEB) utilize structural steel frames optimized for commercial warehouses, high-ceiling factories, and showrooms in Trivandrum. Our framing ensures seismic safety and fast turnaround.',
      icon: 'PEBIcon', image: pebImg, rgb: '28, 40, 51', category: 'commercial',
      badge: 'Industrial', accentHex: '#1c2833',
      specs: { durability: 'Elite (30+ Years)', thermal: 'Moderate Insulated', light: '0% Light Trans.', maintenance: 'Minimal Maintenance' }
    },
    {
      id: 'nano', title: 'Nano Tile Roofing',
      tagline: 'Modern tiles engineered for strong heat resistance and high durability.',
      desc: 'Nano Tile Roofing leverages space-age composite materials that prevent thermal heat radiation. Perfect for residential homes in Trivandrum looking to reduce high AC electricity bills.',
      icon: 'TileIcon', image: nanoImg, rgb: '63, 27, 27', category: 'residential',
      badge: 'Premium', accentHex: '#8b1a1a',
      specs: { durability: 'Premium (25+ Years)', thermal: 'Maximum Heat Shield', light: '0% Light Trans.', maintenance: 'Low Maintenance' }
    },
    {
      id: 'upvc', title: 'UPVC Sheet Roofing',
      tagline: 'Low maintenance, high protection for patios, carports and residences.',
      desc: 'UPVC sheet layouts are ultra-lightweight and 100% rustproof. Highly recommended for wet open verandas, carport shelters, and coastal structures.',
      icon: 'UPVCIcon', image: upvcImg, rgb: '19, 43, 60', category: 'residential',
      badge: 'Rustproof', accentHex: '#133a52',
      specs: { durability: 'High (15+ Years)', thermal: 'Standard Heat Shield', light: '5% Translucent', maintenance: 'Zero Maintenance' }
    },
    {
      id: 'puf', title: 'PUF Sandwich Panel',
      tagline: 'Eco-friendly insulation and top protection for homes and industries.',
      desc: 'Polyurethane Foam (PUF) cores are sandwiched between galvanized structural sheets. Provides elite acoustic proofing and thermal insulation.',
      icon: 'PUFIcon', image: pufImg, rgb: '18, 34, 48', category: 'commercial',
      badge: 'Insulated', accentHex: '#122230',
      specs: { durability: 'Premium (25+ Years)', thermal: 'Maximum+ Insulated', light: '0% Light Trans.', maintenance: 'Low Maintenance' }
    },
    {
      id: 'onduvilla', title: 'Onduvilla Roofing',
      tagline: 'Eco-friendly tiles with classic Mediterranean style and waterproofing.',
      desc: 'Onduvilla combines organic fibers with premium bitumen compounds to deliver a classic Mediterranean wavy tile look with excellent wind uplift resistance.',
      icon: 'OnduvillaIcon', image: onduvillaImg, rgb: '54, 34, 29', category: 'residential',
      badge: 'Classic', accentHex: '#36221d',
      specs: { durability: 'High (20+ Years)', thermal: 'Good Heat Shield', light: '0% Light Trans.', maintenance: 'Low Maintenance' }
    },
    {
      id: 'glass', title: 'Glass Roofing',
      tagline: 'Transparent roofing for balconies, atriums, and stylish spaces.',
      desc: 'Constructed using double-layered laminated safety glass held by reinforced custom steel beams. Allows pure natural sunlight into interior courtyards, balconies, or luxury office lobbies.',
      icon: 'GlassIcon', image: glassImg, rgb: '15, 40, 56', category: 'specialty',
      badge: 'Transparent', accentHex: '#0f2838',
      specs: { durability: 'Premium (20+ Years)', thermal: 'Double Glazed (Low-E)', light: '90% Crystal Clear', maintenance: 'Periodic Cleaning' }
    },
    {
      id: 'solar', title: 'Solar Tiles Roofing',
      tagline: 'Generate clean energy with beautiful modern solar roofing.',
      desc: 'Seamlessly integrates crystalline silicon solar cells directly into the roofing profile. Power your home directly from your roof structure.',
      icon: 'SolarIcon', image: solarImg, rgb: '19, 26, 53', category: 'specialty',
      badge: 'Energy+', accentHex: '#131a35',
      specs: { durability: 'Premium (25+ Years)', thermal: 'High Thermal Cap.', light: '0% Light Trans.', maintenance: 'Annual Check' }
    },
    {
      id: 'tensile', title: 'Tensile Roofing',
      tagline: 'Flexible roofing for walkways, car parks, and large open spaces.',
      desc: 'Utilizes pre-stressed membrane sheets held by high-strength cable networks. Perfect for geometric canopy covers, parking bays, open plazas, and walkways.',
      icon: 'TensileIcon', image: tensileImg, rgb: '27, 38, 59', category: 'specialty',
      badge: 'Flexible', accentHex: '#1b263b',
      specs: { durability: 'High (15+ Years)', thermal: 'UV Reflective Cap.', light: '35% Translucent', maintenance: 'Low Maintenance' }
    },
    {
      id: 'polycarbonate', title: 'Polycarbonate Roofing',
      tagline: 'UV-resistant roofing that provides bright natural light.',
      desc: 'UV-coated polycarbonate sheets offer 250× the impact resistance of standard glass while remaining extremely lightweight. Ideal for skylights and verandas.',
      icon: 'PolycarbonateIcon', image: polyImg, rgb: '46, 31, 20', category: 'specialty',
      badge: 'UV-Proof', accentHex: '#2e1f14',
      specs: { durability: 'High (15+ Years)', thermal: 'Standard UV Protection', light: '75% Light Trans.', maintenance: 'Low Maintenance' }
    }
  ];

  const filteredServices = filter === 'all' ? services : services.filter(s => s.category === filter);

  const handleEnquire = (serviceTitle) => {
    setModalPreFill(`Inquiry regarding premium installation of: ${serviceTitle}`);
    setSelectedService(null);
    openQuoteModal();
  };

  const specLabels = {
    durability: 'Lifespan',
    thermal: 'Thermal',
    light: 'Light',
    maintenance: 'Upkeep'
  };

  return (
    <div className="page-transition-wrapper">

      {/* ── PAGE HERO ── Light style matching About page */}
      <section style={{
        padding: '140px 5% 70px 5%',
        position: 'relative',
        background: 'linear-gradient(135deg, #ffffff 0%, #fdf2f4 50%, #fff7f7 100%)',
        textAlign: 'center',
        overflow: 'hidden'
      }}>
        {/* Subtle grid background */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          backgroundImage: `linear-gradient(rgba(225,29,72,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(225,29,72,0.04) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '400px', height: '400px', backgroundColor: 'rgba(225,29,72,0.07)', borderRadius: '50%', filter: 'blur(70px)', zIndex: 0 }} />

        <div style={{ maxWidth: '750px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <span style={{
            display: 'inline-block', fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.15em',
            textTransform: 'uppercase', color: '#e11d48',
            backgroundColor: 'rgba(225,29,72,0.07)', border: '1px solid rgba(225,29,72,0.15)',
            padding: '6px 16px', borderRadius: '30px', marginBottom: '22px'
          }}>Our Capabilities</span>

          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#09090b',
            fontFamily: 'var(--font-heading)', fontWeight: '800', lineHeight: '1.15', marginBottom: '18px'
          }}>
            Precision-Engineered{' '}
            <span style={{ color: '#e11d48', position: 'relative', display: 'inline-block' }}>
              Roofing Portfolios
              <span style={{ position: 'absolute', bottom: '-4px', left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, #e11d48, transparent)', borderRadius: '2px' }} />
            </span>
          </h1>
          <p style={{ fontSize: '1rem', color: '#4b5563', lineHeight: '1.7' }}>
            9 specialized roofing systems — each precision-sourced and installed by our in-house engineering crew.
          </p>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section style={{ background: '#f8f9fa', padding: '60px 5% 100px 5%' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

          {/* Filter tabs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '44px', flexWrap: 'wrap' }}>
            {[
              { id: 'all', label: 'All Systems' },
              { id: 'residential', label: 'Residential' },
              { id: 'commercial', label: 'Commercial & PEB' },
              { id: 'specialty', label: 'Glass & Specialty' }
            ].map(tab => (
              <button key={tab.id} onClick={() => setFilter(tab.id)} style={{
                padding: '9px 20px', borderRadius: '30px',
                border: '1.5px solid', borderColor: filter === tab.id ? '#e11d48' : 'rgba(9,9,11,0.1)',
                backgroundColor: filter === tab.id ? '#e11d48' : 'white',
                color: filter === tab.id ? 'white' : '#4b5563',
                cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem',
                transition: 'all 0.22s ease',
                boxShadow: filter === tab.id ? '0 4px 12px rgba(225,29,72,0.3)' : '0 1px 4px rgba(0,0,0,0.05)'
              }}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* 4-column card grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '22px'
          }}>
            {filteredServices.map((service) => {
              const IconComponent = Icons[service.icon];
              return (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '18px',
                    border: '1px solid rgba(9,9,11,0.07)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
                    transition: 'transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.12)';
                    e.currentTarget.style.borderColor = `rgba(${service.rgb}, 0.35)`;
                    const img = e.currentTarget.querySelector('.svc-img');
                    if (img) img.style.transform = 'scale(1.06)';
                    const shine = e.currentTarget.querySelector('.shine');
                    if (shine) { shine.style.left = '120%'; }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)';
                    e.currentTarget.style.borderColor = 'rgba(9,9,11,0.07)';
                    const img = e.currentTarget.querySelector('.svc-img');
                    if (img) img.style.transform = 'scale(1)';
                    const shine = e.currentTarget.querySelector('.shine');
                    if (shine) { shine.style.transition = 'none'; shine.style.left = '-60%'; setTimeout(() => { if (shine) shine.style.transition = 'left 0.55s ease'; }, 50); }
                  }}
                >
                  {/* Image area */}
                  <div style={{ height: '180px', position: 'relative', overflow: 'hidden' }}>
                    <img src={service.image} alt={service.title} className="svc-img"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)' }}
                    />
                    {/* Color bleed at image bottom */}
                    <div style={{
                      position: 'absolute', bottom: 0, left: 0, right: 0, height: '55px',
                      background: `linear-gradient(to bottom, transparent, rgba(${service.rgb}, 0.92))`
                    }} />
                    {/* Shine sweep */}
                    <div className="shine" style={{
                      position: 'absolute', top: 0, left: '-60%', width: '40%', height: '100%',
                      background: 'linear-gradient(105deg, transparent, rgba(255,255,255,0.18), transparent)',
                      transition: 'left 0.55s ease', pointerEvents: 'none', zIndex: 4
                    }} />
                    {/* Category badge */}
                    <div style={{
                      position: 'absolute', top: '12px', left: '12px', zIndex: 3,
                      backgroundColor: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)',
                      color: 'white', padding: '3px 10px', borderRadius: '20px',
                      fontSize: '0.65rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.06em',
                      border: '1px solid rgba(255,255,255,0.1)'
                    }}>
                      {service.badge}
                    </div>
                    {/* Icon bubble */}
                    <div style={{
                      position: 'absolute', top: '12px', right: '12px', zIndex: 3,
                      width: '34px', height: '34px', borderRadius: '50%',
                      backgroundColor: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
                    }}>
                      {IconComponent && <IconComponent className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Content area — white, clean */}
                  <div style={{ padding: '18px 18px 16px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#09090b', marginBottom: '7px', lineHeight: '1.3' }}>
                      {service.title}
                    </h3>
                    <p style={{
                      fontSize: '0.8rem', color: '#6b7280', lineHeight: '1.5', marginBottom: '14px',
                      overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical'
                    }}>
                      {service.tagline}
                    </p>

                    {/* Mini spec pills */}
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
                      <span style={{
                        backgroundColor: 'rgba(225,29,72,0.06)', border: '1px solid rgba(225,29,72,0.15)',
                        borderRadius: '20px', padding: '3px 10px', fontSize: '0.67rem', color: '#e11d48', fontWeight: '700'
                      }}>
                        {service.specs.durability.split(' ')[0]}
                      </span>
                      <span style={{
                        backgroundColor: 'rgba(9,9,11,0.04)', border: '1px solid rgba(9,9,11,0.08)',
                        borderRadius: '20px', padding: '3px 10px', fontSize: '0.67rem', color: '#374151', fontWeight: '600'
                      }}>
                        {service.specs.maintenance}
                      </span>
                    </div>

                    {/* Divider */}
                    <div style={{ height: '1px', backgroundColor: 'rgba(9,9,11,0.06)', marginBottom: '14px' }} />

                    {/* Bottom CTA row */}
                    <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleEnquire(service.title); }}
                        style={{
                          flexGrow: 1, backgroundColor: '#09090b', color: 'white',
                          border: 'none', borderRadius: '10px', padding: '10px 12px',
                          fontSize: '0.78rem', fontWeight: '700', cursor: 'pointer',
                          transition: 'background-color 0.2s ease'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e11d48'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#09090b'; }}
                      >
                        Get Quote
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedService(service); }}
                        style={{
                          backgroundColor: 'rgba(9,9,11,0.04)', color: '#374151',
                          border: '1px solid rgba(9,9,11,0.08)', borderRadius: '10px', padding: '10px 12px',
                          fontSize: '0.78rem', fontWeight: '600', cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(9,9,11,0.08)'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(9,9,11,0.04)'; }}
                      >
                        Details →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── DETAIL MODAL ── Light split-panel design */}
      {selectedService && (
        <div
          onClick={() => setSelectedService(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            backgroundColor: 'rgba(9, 9, 11, 0.55)',
            backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px',
            animation: 'overlayFadeIn 0.22s ease forwards'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'white',
              borderRadius: '24px',
              width: '100%',
              maxWidth: '820px',
              maxHeight: '90vh',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'row',
              boxShadow: '0 40px 100px rgba(0,0,0,0.3)',
              animation: 'modalSlideUp 0.3s cubic-bezier(0.16,1,0.3,1) forwards'
            }}
          >
            {/* Left — image panel */}
            <div style={{
              width: '42%', flexShrink: 0, position: 'relative', overflow: 'hidden',
              background: `rgb(${selectedService.rgb})`
            }}>
              <img
                src={selectedService.image}
                alt={selectedService.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.75, display: 'block' }}
              />
              {/* Gradient overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                background: `linear-gradient(160deg, rgba(${selectedService.rgb}, 0.2) 0%, rgba(${selectedService.rgb}, 0.85) 100%)`
              }} />
              {/* Bottom text over image */}
              <div style={{ position: 'absolute', bottom: '28px', left: '24px', right: '24px', zIndex: 2 }}>
                <span style={{
                  display: 'inline-block', backgroundColor: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.2)',
                  color: 'white', padding: '4px 12px', borderRadius: '20px',
                  fontSize: '0.68rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em',
                  marginBottom: '10px'
                }}>
                  {selectedService.category}
                </span>
                <h2 style={{ fontSize: '1.5rem', color: 'white', fontWeight: '800', lineHeight: '1.2', margin: 0, textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>
                  {selectedService.title}
                </h2>
              </div>
            </div>

            {/* Right — specs panel */}
            <div style={{ flexGrow: 1, padding: '32px 30px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Close button */}
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setSelectedService(null)}
                  style={{
                    width: '34px', height: '34px', borderRadius: '50%',
                    border: '1px solid rgba(9,9,11,0.1)', backgroundColor: 'rgba(9,9,11,0.04)',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#374151', transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e11d48'; e.currentTarget.style.borderColor = '#e11d48'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(9,9,11,0.04)'; e.currentTarget.style.borderColor = 'rgba(9,9,11,0.1)'; e.currentTarget.style.color = '#374151'; }}
                >
                  <Icons.CloseIcon className="w-4 h-4" />
                </button>
              </div>

              {/* Description */}
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#09090b', marginBottom: '10px' }}>About this System</h3>
                <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: '1.75', margin: 0 }}>
                  {selectedService.desc}
                </p>
              </div>

              {/* Spec grid */}
              <div>
                <h4 style={{ fontSize: '0.72rem', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '14px' }}>
                  Technical Specifications
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {Object.entries(selectedService.specs).map(([key, val]) => (
                    <div key={key} style={{
                      backgroundColor: '#f8f9fa', border: '1px solid rgba(9,9,11,0.06)',
                      borderRadius: '12px', padding: '14px 16px'
                    }}>
                      <div style={{ fontSize: '0.68rem', fontWeight: '700', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '5px' }}>
                        {specLabels[key] || key}
                      </div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#09090b' }}>
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: '1px', backgroundColor: 'rgba(9,9,11,0.07)' }} />

              {/* Actions */}
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => handleEnquire(selectedService.title)}
                  style={{
                    flexGrow: 1, backgroundColor: '#e11d48', color: 'white',
                    border: 'none', borderRadius: '12px', padding: '13px 20px',
                    fontWeight: '700', fontSize: '0.9rem', cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(225,29,72,0.35)',
                    transition: 'background-color 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#be123c'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#e11d48'; }}
                >
                  Get Instant Quote
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  style={{
                    backgroundColor: 'white', color: '#374151',
                    border: '1px solid rgba(9,9,11,0.12)', borderRadius: '12px', padding: '13px 18px',
                    fontWeight: '600', fontSize: '0.9rem', cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#f3f4f6'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'white'; }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes overlayFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
