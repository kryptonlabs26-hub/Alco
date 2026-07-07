import React, { useState, useEffect, useRef } from 'react';
import { ShieldIcon, AwardIcon, CheckIcon, ArrowRight } from '../components/Icons';

export default function About({ setPage }) {
  const [activePhase, setActivePhase] = useState(0);
  const [visibleCards, setVisibleCards] = useState([]);
  const cardsRef = useRef([]);

  const workflowPhases = [
    {
      title: 'Engineering & 3D Design',
      step: '01',
      desc: 'Our process starts with deep structural assessment. We model the roofing structure in 3D to optimize wind load capacities, water runoff routes, and Kerala monsoon resistance.',
      icon: '📐',
      color: 'rgba(225, 29, 72, 0.08)',
      accent: '#e11d48'
    },
    {
      title: 'Material Customization',
      step: '02',
      desc: 'Sourcing premium tiles, PUF sheets, or glass from globally certified manufacturers. We customize thicknesses, anti-rust layers, and heat-reflective coatings to ensure high thermal comfort.',
      icon: '🔬',
      color: 'rgba(139, 92, 246, 0.07)',
      accent: '#8b5cf6'
    },
    {
      title: 'Precision Installation',
      step: '03',
      desc: 'Our in-house, fully insured engineering crew executes the plan. We handle structural trusses, flashing junctions, gutter systems, and ridge caps with millimeter precision.',
      icon: '🏗️',
      color: 'rgba(6, 182, 212, 0.07)',
      accent: '#06b6d4'
    },
    {
      title: 'Leak Testing & Warranty',
      step: '04',
      desc: 'We conduct rigorous pressure leak testing. Once approved, we sign off and hand over the official Alco structural warranty certificate, ensuring long-term peace of mind.',
      icon: '📜',
      color: 'rgba(16, 185, 129, 0.07)',
      accent: '#10b981'
    }
  ];

  const coreValues = [
    { title: 'Structural Integrity', desc: 'We only use authentic gauge steel framing and branded primary grade shingles.', icon: '🛡️', accent: '#e11d48' },
    { title: 'Zero Outsourcing', desc: 'All layouts are built by Alco employees under strict supervisor monitoring.', icon: '👥', accent: '#8b5cf6' },
    { title: 'Thermal Science', desc: 'We focus on minimizing temperature radiation for cost-saving ventilation.', icon: '☀️', accent: '#f59e0b' },
    { title: 'Trivandrum Focused', desc: 'Built explicitly to withstand heavy rainfall loads and salty coastal air.', icon: '🌴', accent: '#10b981' }
  ];

  // Intersection observer for scroll-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.idx);
            setVisibleCards((prev) => prev.includes(idx) ? prev : [...prev, idx]);
          }
        });
      },
      { threshold: 0.15 }
    );
    cardsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-transition-wrapper">

      {/* ── ABOUT HERO ── Light glassmorphic header instead of full black */}
      <section
        style={{
          padding: '140px 5% 80px 5%',
          position: 'relative',
          background: 'linear-gradient(135deg, #ffffff 0%, #fdf2f4 50%, #fff7f7 100%)',
          textAlign: 'center',
          overflow: 'hidden'
        }}
      >
        {/* Background decorative SVG grid lines */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          backgroundImage: `
            linear-gradient(rgba(225,29,72,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(225,29,72,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }} />

        {/* Large red blurred circle orb top-right */}
        <div style={{
          position: 'absolute', top: '-80px', right: '-80px',
          width: '400px', height: '400px',
          backgroundColor: 'rgba(225, 29, 72, 0.08)',
          borderRadius: '50%', filter: 'blur(60px)', zIndex: 0
        }} />
        {/* Small red orb bottom-left */}
        <div style={{
          position: 'absolute', bottom: '-40px', left: '10%',
          width: '200px', height: '200px',
          backgroundColor: 'rgba(225, 29, 72, 0.05)',
          borderRadius: '50%', filter: 'blur(40px)', zIndex: 0
        }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: '700',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#e11d48',
              backgroundColor: 'rgba(225, 29, 72, 0.07)',
              border: '1px solid rgba(225, 29, 72, 0.15)',
              padding: '6px 16px',
              borderRadius: '30px',
              marginBottom: '24px'
            }}
          >
            Our Heritage
          </span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              color: '#09090b',
              fontFamily: 'var(--font-heading)',
              fontWeight: '800',
              lineHeight: '1.15',
              marginBottom: '20px'
            }}
          >
            Decades of Uncompromising{' '}
            <span
              style={{
                color: '#e11d48',
                position: 'relative',
                display: 'inline-block'
              }}
            >
              Structural Integrity
              {/* Underline accent */}
              <span
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: 'linear-gradient(90deg, #e11d48, transparent)',
                  borderRadius: '2px'
                }}
              />
            </span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#4b5563', lineHeight: '1.7', maxWidth: '600px', margin: '0 auto' }}>
            Based in Trivandrum, Alco Roofing has been at the forefront of Kerala's modern architectural roofing revolution.
          </p>

          {/* Quick stat pills */}
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '40px' }}>
            {[
              { val: '20+', label: 'Years Active' },
              { val: '500+', label: 'Projects Done' },
              { val: '100%', label: 'In-House Crew' },
            ].map((s, i) => (
              <div key={i} style={{
                backgroundColor: 'white',
                border: '1px solid rgba(9,9,11,0.08)',
                borderRadius: '12px',
                padding: '14px 24px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)'
              }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#e11d48', lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280', fontWeight: '600', marginTop: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NARRATIVE SECTION ── (keep light, just slightly enhance callouts) */}
      <section className="section-light">
        <div className="section-container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2rem', color: '#09090b', marginBottom: '20px', lineHeight: '1.2' }}>
              Crafting Roofs that Stand the <span className="red-highlight">Test of Time</span>
            </h2>
            <p style={{ marginBottom: '20px', color: '#4b5563', lineHeight: '1.7' }}>
              For over 20 years, Alco Roofing has been providing specialized metal, tile, and structural sheet roofing systems in Trivandrum and nearby areas. What started as a dedicated industrial roofing company has grown into a leading contractor for premium residential roofs, luxurious transparent atriums, and commercial spaces.
            </p>
            <p style={{ marginBottom: '25px', color: '#4b5563', lineHeight: '1.7' }}>
              Kerala's climate presents unique architectural hurdles — high heat, extreme humidity, and severe monsoon winds. We specifically curate our materials and structural frames to ensure they are 100% rustproof, secure, and offer maximum thermal insulation.
            </p>
            <button
              onClick={() => { setPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="btn-premium btn-red"
            >
              Consult with our Engineer
            </button>
          </div>

          <div style={{ position: 'relative', paddingLeft: '5%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { title: 'ISO 9001:2015 Standards', desc: 'Every truss, rafter, and screw passes strict quality control checks.' },
                { title: '20+ Year Regional Expertise', desc: 'Direct knowledge of coastal climate protection and slope requirements.' },
                { title: 'In-House Crew Only', desc: 'We never outsource. Our certified team guarantees flawless craftsmanship.' }
              ].map((value, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'white',
                    borderLeft: '4px solid #e11d48',
                    padding: '20px 24px',
                    borderRadius: '0 12px 12px 0',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                    cursor: 'default'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(6px)';
                    e.currentTarget.style.boxShadow = '0 8px 30px rgba(225,29,72,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.04)';
                  }}
                >
                  <h4 style={{ color: '#09090b', marginBottom: '5px', fontSize: '1rem', fontWeight: '700' }}>{value.title}</h4>
                  <p style={{ fontSize: '0.88rem', color: '#4b5563', margin: 0 }}>{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WORKFLOW PROCESS ── Light background with elegant animated cards */}
      <section
        style={{
          position: 'relative',
          padding: '100px 5%',
          background: 'linear-gradient(180deg, #fafafa 0%, #f4f4f5 100%)',
          overflow: 'hidden'
        }}
      >
        {/* Faint decorative orb */}
        <div style={{
          position: 'absolute', top: '-100px', right: '-100px',
          width: '500px', height: '500px',
          backgroundColor: 'rgba(225, 29, 72, 0.04)',
          borderRadius: '50%', filter: 'blur(80px)', zIndex: 0
        }} />

        <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="section-subtitle">Our Execution Pattern</span>
            <h2 className="section-title" style={{ color: '#09090b' }}>The Alco Engineering Process</h2>
            <p style={{ color: '#4b5563' }}>From initial design to structural sign-off, we maintain absolute transparency and precision.</p>
          </div>

          {/* Top step selector tabs */}
          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '50px'
          }}>
            {workflowPhases.map((phase, idx) => (
              <button
                key={idx}
                onClick={() => setActivePhase(idx)}
                style={{
                  padding: '10px 22px',
                  borderRadius: '30px',
                  border: '1.5px solid',
                  borderColor: activePhase === idx ? '#e11d48' : 'rgba(9,9,11,0.1)',
                  backgroundColor: activePhase === idx ? '#e11d48' : 'white',
                  color: activePhase === idx ? 'white' : '#4b5563',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: activePhase === idx ? '0 4px 14px rgba(225,29,72,0.3)' : '0 1px 4px rgba(0,0,0,0.06)'
                }}
              >
                {phase.step}. {phase.title}
              </button>
            ))}
          </div>

          {/* Active phase detail card */}
          <div
            key={activePhase}
            style={{
              maxWidth: '750px',
              margin: '0 auto',
              backgroundColor: 'white',
              borderRadius: '24px',
              padding: '50px',
              border: '1px solid rgba(9,9,11,0.07)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.07)',
              position: 'relative',
              overflow: 'hidden',
              animation: 'fadeSlideUp 0.35s ease forwards'
            }}
          >
            {/* Large background step number */}
            <div style={{
              position: 'absolute',
              bottom: '-10px',
              right: '30px',
              fontSize: '8rem',
              fontWeight: '900',
              color: 'rgba(225, 29, 72, 0.04)',
              userSelect: 'none',
              lineHeight: 1,
              fontFamily: 'var(--font-heading)'
            }}>
              {workflowPhases[activePhase].step}
            </div>

            {/* Top accent bar */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #e11d48, transparent)'
            }} />

            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{
                width: '64px', height: '64px', flexShrink: 0,
                backgroundColor: workflowPhases[activePhase].color,
                borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2rem',
                border: `1px solid ${workflowPhases[activePhase].accent}22`
              }}>
                {workflowPhases[activePhase].icon}
              </div>
              <div>
                <span style={{
                  fontSize: '0.72rem', fontWeight: '700', color: '#e11d48',
                  textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '8px'
                }}>
                  Phase {workflowPhases[activePhase].step}
                </span>
                <h3 style={{ fontSize: '1.6rem', color: '#09090b', fontWeight: '700', marginBottom: '16px', lineHeight: '1.2' }}>
                  {workflowPhases[activePhase].title}
                </h3>
                <p style={{ fontSize: '1rem', color: '#4b5563', lineHeight: '1.75', margin: 0 }}>
                  {workflowPhases[activePhase].desc}
                </p>
              </div>
            </div>

            {/* Step progress dots */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '35px', justifyContent: 'center' }}>
              {workflowPhases.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhase(i)}
                  style={{
                    width: i === activePhase ? '28px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    backgroundColor: i === activePhase ? '#e11d48' : 'rgba(9,9,11,0.12)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes fadeSlideUp {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>

      {/* ── CORE VALUES ── Premium hover cards with gradient borders */}
      <section
        style={{
          padding: '100px 5%',
          background: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle dot grid */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none',
          backgroundImage: 'radial-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }} />

        <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-header">
            <span className="section-subtitle">Our Commitments</span>
            <h2 className="section-title" style={{ color: '#09090b' }}>Core Operating Values</h2>
          </div>

          <div className="grid-4">
            {coreValues.map((value, idx) => (
              <div
                key={idx}
                ref={(el) => (cardsRef.current[idx] = el)}
                data-idx={idx}
                style={{
                  backgroundColor: 'white',
                  border: '1px solid rgba(9,9,11,0.07)',
                  padding: '36px 28px',
                  borderRadius: '20px',
                  textAlign: 'center',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  cursor: 'default',
                  opacity: visibleCards.includes(idx) ? 1 : 0,
                  transform: visibleCards.includes(idx) ? 'translateY(0)' : 'translateY(30px)',
                  transitionDelay: `${idx * 80}ms`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = `0 20px 40px rgba(0,0,0,0.1)`;
                  e.currentTarget.querySelector('.value-icon-wrap').style.backgroundColor = value.accent + '15';
                  e.currentTarget.querySelector('.value-icon-wrap').style.borderColor = value.accent + '40';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.04)';
                  e.currentTarget.querySelector('.value-icon-wrap').style.backgroundColor = 'rgba(9,9,11,0.03)';
                  e.currentTarget.querySelector('.value-icon-wrap').style.borderColor = 'rgba(9,9,11,0.06)';
                }}
              >
                {/* Top accent sliver */}
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '3px',
                  backgroundColor: value.accent,
                  borderRadius: '20px 20px 0 0'
                }} />

                <div
                  className="value-icon-wrap"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    backgroundColor: 'rgba(9,9,11,0.03)',
                    border: '1px solid rgba(9,9,11,0.06)',
                    fontSize: '2rem',
                    marginBottom: '20px',
                    transition: 'background-color 0.25s ease, border-color 0.25s ease'
                  }}
                >
                  {value.icon}
                </div>
                <h4 style={{ color: '#09090b', fontSize: '1.05rem', marginBottom: '10px', fontWeight: '700' }}>
                  {value.title}
                </h4>
                <p style={{ fontSize: '0.87rem', color: '#4b5563', margin: 0, lineHeight: '1.6' }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
