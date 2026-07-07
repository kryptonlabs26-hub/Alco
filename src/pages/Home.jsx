import React, { useState } from 'react';
import heroImage from '../assets/hero_roofing.png';
import whyalcoImg from '../assets/whyalco.jpg';
import { ShieldIcon, AwardIcon, CheckIcon, StarIcon, ArrowRight, QuoteIcon, PhoneIcon } from '../components/Icons';

export default function Home({ setPage, openQuoteModal, setModalPreFill }) {
  // Testimonial state slider
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Advisor widget state
  const [advisorCat, setAdvisorCat] = useState('residential');
  const [advisorPriority, setAdvisorPriority] = useState('thermal');
  const [advisorResult, setAdvisorResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const testimonials = [
    {
      name: 'Jeremy George',
      role: 'Homeowner, Kowdiar',
      rating: 5,
      text: 'Alco Roofing transformed our traditional house with modern Nano Tiles. Not only does it look incredibly premium and clean, but the heat resistance is absolutely phenomenal. Kerala summers are no longer a problem.'
    },
    {
      name: 'Nikhil R. Krishnan',
      role: 'Director, Technopark Logistics',
      rating: 5,
      text: 'For our commercial warehouse expansion, we commissioned Alco for PEB structural framing and UPVC sheet roofing. The installation was incredibly fast, professional, and built to survive Trivandrum monsoons. High-level execution!'
    },
    {
      name: 'Amina Shah',
      role: 'Architect, Studio Nine',
      rating: 5,
      text: 'As an architect, I am very picky about finish and visual elegance. Alco Roofing delivered a stunning Glass and Tensile roof layout for a luxury penthouse atrium. It is an absolute showstopper. Highly recommended.'
    }
  ];

  const handleAdvisorSubmit = (e) => {
    e.preventDefault();
    setIsAnalyzing(true);
    setTimeout(() => {
      let matchName = '';
      let matchReason = '';

      if (advisorCat === 'industrial') {
        matchName = 'PEB Structure + PUF Sandwich Panels';
        matchReason = 'Industrial structures require rapid construction alongside advanced thermal insulation. PUF Sandwich Panels ensure energy savings and high resistance to temperature peaks.';
      } else if (advisorPriority === 'thermal') {
        matchName = 'Nano Tile Roofing';
        matchReason = 'Excellent choice for luxury residential homes in Trivandrum. Engineered tiles reflect solar rays and significantly lower interior temperature compared to standard clay tiles.';
      } else if (advisorPriority === 'solar') {
        matchName = 'Solar Tiles Roofing';
        matchReason = 'Perfect for Kerala homeowners looking to go green. Blends high-efficiency solar cells into a beautiful aesthetic roof structure that pays for itself.';
      } else if (advisorPriority === 'light') {
        matchName = 'Glass & Polycarbonate Roofing';
        matchReason = 'Ideal for modern open-air verandas, balconies, and skylights. UV-resistant polycarbonate or double-layered glass filters out heat while letting in beautiful natural light.';
      } else {
        matchName = 'UPVC Sheet Roofing';
        matchReason = 'A robust and cost-effective solution for carports, patios, and lightweight residential additions requiring low maintenance and zero rust risk.';
      }

      setAdvisorResult({ name: matchName, reason: matchReason });
      setIsAnalyzing(false);
    }, 1200);
  };

  const handleAdvisorInquiry = () => {
    if (advisorResult) {
      setModalPreFill(`Inquiry regarding ${advisorResult.name} recommended by the Roofing Advisor.`);
      openQuoteModal();
    }
  };

  return (
    <div className="page-transition-wrapper">
      {/* 1. HERO SECTION (Full-Width Background Banner Layout) */}
      <section 
        className="section-dark" 
        style={{ 
          position: 'relative', 
          padding: '180px 5% 120px 5%',
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.65)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          display: 'flex', 
          alignItems: 'center',
          minHeight: '85vh',
          overflow: 'hidden'
        }}
      >
        {/* Massive Watermarked Graphic Text */}
        <div 
          style={{
            position: 'absolute',
            top: '12%',
            left: '5%',
            fontSize: '12vw',
            fontWeight: '900',
            color: 'rgba(255, 255, 255, 0.05)',
            letterSpacing: '0.06em',
            zIndex: 1,
            pointerEvents: 'none',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-heading)',
            userSelect: 'none'
          }}
        >
          ROOFING
        </div>
        
        <div 
          style={{ 
            maxWidth: '1400px', 
            margin: '0 auto', 
            width: '100%',
            zIndex: 2,
            position: 'relative'
          }}
        >
          <div style={{ maxWidth: '750px', display: 'flex', flexDirection: 'column', gap: '20px' }} className="animate-slide-up">
            {/* Subtitle / Badge */}
            <span style={{
              color: 'var(--brand-red-light)',
              fontSize: '0.9rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.15em'
            }}>
              Premium Service Provider
            </span>
            
            <h1 style={{ 
              fontSize: '3.8rem', 
              color: 'white', 
              lineHeight: '1.15', 
              fontWeight: '800',
              fontFamily: 'var(--font-heading)'
            }}>
              Shield Your Home with Sleek, <br />
              Modern Roofing Solutions
            </h1>
            
            <p style={{ 
              fontSize: '1.15rem', 
              color: 'rgba(255, 255, 255, 0.95)', 
              lineHeight: '1.6',
              maxWidth: '650px',
              margin: '10px 0 20px 0'
            }}>
              From innovative installations to swift repairs, our expert team delivers durability, style, and peace of mind in Trivandrum. Get your free estimate today!
            </p>
            
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <button 
                onClick={openQuoteModal} 
                className="btn-premium btn-red"
                style={{ borderRadius: '30px', padding: '14px 32px' }}
              >
                Get Your Free Estimate
              </button>
              <a 
                href="tel:+919876543210" 
                className="btn-premium"
                style={{ 
                  borderRadius: '30px', 
                  padding: '14px 32px',
                  backgroundColor: '#ffffff',
                  color: '#09090b',
                  border: 'none',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <PhoneIcon className="w-4 h-4" style={{ color: '#09090b' }} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION (Clean White Background Layout) */}
      <section style={{ backgroundColor: '#ffffff', borderBottom: '1px solid rgba(9, 9, 11, 0.08)', padding: '50px 5%' }}>
        <div className="grid-4" style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
          {[
            { metric: '20+ Yrs', desc: 'Regional Kerala Expertise' },
            { metric: '1,500+', desc: 'Bespoke Roofs Completed' },
            { metric: '100%', desc: 'Satisfaction Guarantee' },
            { metric: '50+ Crew', desc: 'In-House Professional Staff' }
          ].map((item, idx) => (
            <div 
              key={idx} 
              style={{ 
                textAlign: 'center', 
                padding: '15px', 
                borderRight: idx < 3 ? '1px solid rgba(9, 9, 11, 0.08)' : 'none' 
              }}
              className="stat-card"
            >
              <h3 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-heading)', color: '#09090b', marginBottom: '5px' }}>
                <span className="red-highlight">{item.metric}</span>
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#4b5563', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '600' }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. WHY CHOOSE ALCO ROOFING (Architectural Arched Center Layout) */}
      <section className="section-light" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="section-container">
          
          {/* Header Layout: Left Title, Right brief desc */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start', 
            gap: '40px',
            marginBottom: '40px',
            flexWrap: 'wrap'
          }}>
            <div style={{ flex: '1 1 300px' }}>
              <span className="section-subtitle" style={{ marginBottom: '8px' }}>Why Choose Us</span>
              <h2 style={{ fontSize: '3rem', color: '#09090b', fontFamily: 'var(--font-heading)', fontWeight: '800', lineHeight: '1.15' }}>
                Why Choose <br />Alco Roofing
              </h2>
            </div>
            <div style={{ flex: '1.5 1 400px', alignSelf: 'flex-end' }}>
              <p style={{ fontSize: '1rem', color: '#4b5563', lineHeight: '1.7', margin: 0 }}>
                We provide premium roofing solutions with structural guarantees. We are the leading roofing contractor in Trivandrum, always bringing the best materials and engineering for our residential and commercial clients. We never compromise on structural integrity.
              </p>
            </div>
          </div>

          {/* Dotted Arch Line Graphic */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: '-50px', position: 'relative', zIndex: 1 }}>
            <svg width="100%" height="80" viewBox="0 0 1000 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ maxWidth: '1000px', width: '100%' }}>
              <path d="M10 75 Q500 -15 990 75" stroke="rgba(225, 29, 72, 0.25)" strokeWidth="2" strokeDasharray="6 6" fill="none" />
            </svg>
          </div>

          {/* 3-Column Layout */}
          <div className="grid-3" style={{ position: 'relative', zIndex: 2, alignItems: 'center', marginTop: '30px' }} id="whychoose-layout-grid">
            
            {/* Column 1: Left details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', textAlign: 'left' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#09090b', marginBottom: '6px' }}>
                  Local Experts
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--brand-red)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '10px' }}>
                  20+ Years Kerala Expertise
                </span>
                <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
                  Serving Trivandrum and nearby areas with deep regional knowledge. We understand coastal wind loads, high moisture, and intense monsoon rainfall patterns.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#09090b', marginBottom: '6px' }}>
                  Personalized Service
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--brand-red)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '10px' }}>
                  Tailored Structural Design
                </span>
                <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
                  Every roof layout is custom designed to maximize thermal comfort, calculate precise water drainage paths, and complement your home's aesthetics.
                </p>
              </div>
            </div>

            {/* Column 2: Center Square Image */}
            <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
              {/* Square image container backing shadow glow */}
              <div style={{
                position: 'absolute',
                top: '-10px',
                bottom: '-10px',
                left: '10px',
                right: '10px',
                backgroundColor: 'rgba(225, 29, 72, 0.05)',
                borderRadius: '16px',
                filter: 'blur(10px)',
                zIndex: -1
              }} />
              
              <div style={{
                width: '100%',
                maxWidth: '350px',
                aspectRatio: '1/1',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1.5px solid rgba(225, 29, 72, 0.25)',
                boxShadow: '0 20px 40px -15px rgba(0,0,0,0.15)'
              }}>
                <img 
                  src={whyalcoImg} 
                  alt="Alco Roofing Premium Craftsmanship" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              </div>
            </div>

            {/* Column 3: Right details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', textAlign: 'left' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#09090b', marginBottom: '6px' }}>
                  Proven Success
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--brand-red)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '10px' }}>
                  100% Satisfaction Guarantee
                </span>
                <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
                  We stand firmly behind our work with comprehensive warranties. Every joint, truss, and flashing cap is strictly inspected before final sign-off.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#09090b', marginBottom: '6px' }}>
                  Industry Recognition
                </h3>
                <span style={{ fontSize: '0.85rem', color: 'var(--brand-red)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '10px' }}>
                  Trusted By Hundreds
                </span>
                <p style={{ fontSize: '0.9rem', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>
                  Highly reviewed across Kerala for luxury villa tiles, industrial PEB, and specialty glass installs. Delivering certified engineering standards.
                </p>
              </div>
            </div>

          </div>
        </div>
        <style>{`
          @media (max-width: 1024px) {
            #whychoose-layout-grid {
              grid-template-columns: 1fr !important;
              gap: 40px !important;
            }
          }
        `}</style>
      </section>

      {/* 4. INTERACTIVE ROOFING ADVISOR WIDGET */}
      <section className="section-dark" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.05)', position: 'relative' }}>
        <div className="section-container" style={{ maxWidth: '1000px' }}>
          <div className="section-header">
            <span className="section-subtitle">Interactive Helper</span>
            <h2 className="section-title">Roofing Material Selector</h2>
            <p>Not sure which roofing type is best for your property? Use our premium analyzer tool below to match materials with your architectural goals.</p>
          </div>

          <div 
            style={{
              backgroundColor: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '12px',
              padding: '40px 30px',
              boxShadow: 'var(--shadow-premium)'
            }}
          >
            <form onSubmit={handleAdvisorSubmit}>
              <div className="grid-2" style={{ marginBottom: '30px' }}>
                {/* Select 1 */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: 'white', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    1. Property Category
                  </label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {['residential', 'commercial', 'industrial'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setAdvisorCat(type)}
                        style={{
                          flexGrow: 1,
                          padding: '12px',
                          borderRadius: '6px',
                          border: '1.5px solid',
                          borderColor: advisorCat === type ? 'var(--brand-red)' : 'rgba(255,255,255,0.1)',
                          backgroundColor: advisorCat === type ? 'rgba(225, 29, 72, 0.08)' : 'transparent',
                          color: advisorCat === type ? 'white' : 'var(--text-light-secondary)',
                          cursor: 'pointer',
                          fontWeight: '600',
                          textTransform: 'capitalize',
                          transition: 'var(--transition-fast)'
                        }}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select 2 */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: '600', color: 'white', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    2. Primary Technical Need
                  </label>
                  <select
                    value={advisorPriority}
                    onChange={(e) => setAdvisorPriority(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '6px',
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1.5px solid rgba(255, 255, 255, 0.1)',
                      color: 'white',
                      fontSize: '0.95rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="thermal" style={{ backgroundColor: 'var(--bg-dark)' }}>Maximum Heat Resistance (Lower energy bills)</option>
                    <option value="solar" style={{ backgroundColor: 'var(--bg-dark)' }}>Clean Energy Generation (Solar grid integrated)</option>
                    <option value="light" style={{ backgroundColor: 'var(--bg-dark)' }}>Natural Daylighting & Sun Balconies</option>
                    <option value="low-maintenance" style={{ backgroundColor: 'var(--bg-dark)' }}>Durability & Zero Rusting (Coastal/Wet Areas)</option>
                  </select>
                </div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="btn-premium btn-red"
                  style={{ minWidth: '220px' }}
                >
                  {isAnalyzing ? 'Scanning Materials...' : 'Analyze Roofing Options'}
                </button>
              </div>
            </form>

            {/* Results popup area */}
            {advisorResult && (
              <div 
                style={{
                  marginTop: '40px',
                  backgroundColor: 'rgba(255, 255, 255, 0.01)',
                  border: '1px solid rgba(225, 29, 72, 0.3)',
                  borderRadius: '8px',
                  padding: '25px',
                  animation: 'slideUp 0.4s ease-out',
                  boxShadow: 'var(--shadow-red-glow)'
                }}
              >
                <span style={{ fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--brand-red-light)', letterSpacing: '0.1em' }}>
                  Recommended Solution:
                </span>
                <h3 style={{ fontSize: '1.5rem', color: 'white', margin: '8px 0 12px 0' }}>
                  {advisorResult.name}
                </h3>
                <p style={{ color: 'var(--text-light-secondary)', fontSize: '0.95rem', marginBottom: '20px' }}>
                  {advisorResult.reason}
                </p>
                <button 
                  onClick={handleAdvisorInquiry}
                  className="btn-premium btn-outline-white"
                  style={{ padding: '8px 18px', fontSize: '0.8rem' }}
                >
                  Request Customized Quote for this Roof
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="section-light-offset" style={{ position: 'relative' }}>
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">Reviews From You</span>
            <h2 className="section-title">What Property Owners Say</h2>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="testimonial-bubble" style={{ backgroundColor: 'white', border: '1px solid rgba(0,0,0,0.06)' }}>
              <QuoteIcon className="red-highlight" style={{ opacity: 0.1, position: 'absolute', top: '20px', left: '20px' }} />
              <div style={{ display: 'flex', gap: '4px', marginBottom: '15px' }}>
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <StarIcon key={i} className="red-highlight" style={{ width: '20px', height: '20px' }} />
                ))}
              </div>
              <p style={{ fontSize: '1.15rem', fontStyle: 'italic', color: 'var(--text-dark-primary)', marginBottom: '25px', position: 'relative', zIndex: 2 }}>
                "{testimonials[activeTestimonial].text}"
              </p>
              <div>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--text-dark-primary)', margin: 0 }}>
                  {testimonials[activeTestimonial].name}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-dark-muted)', margin: 0 }}>
                  {testimonials[activeTestimonial].role}
                </p>
              </div>
            </div>

            {/* Testimonials controls */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '30px' }}>
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: activeTestimonial === idx ? 'var(--brand-red)' : 'rgba(0,0,0,0.1)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Dynamic styles to handle home page specifics */}
      <style>{`
        @media (max-width: 1024px) {
          .why-alco-grid-right {
            padding-left: 0 !important;
            margin-top: 40px;
          }
        }
      `}</style>
    </div>
  );
}
