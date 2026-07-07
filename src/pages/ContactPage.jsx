import React, { useState } from 'react';
import { PhoneIcon, MapPinIcon, MailIcon, ClockIcon, ChevronDown, CheckIcon } from '../components/Icons';

export default function ContactPage({ preFillMessage = '' }) {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    roofType: 'nano-tile',
    message: preFillMessage
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // FAQ accordion state
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      q: 'How long does a typical villa roofing project take to install?',
      a: 'Generally, design and structural steel trusses take 5-7 days to assemble, and shingle/tile installation takes another 3-5 days depending on total square footage. We coordinate completely to minimize rain interruptions.'
    },
    {
      q: 'Do you offer structural warranties on your installations?',
      a: 'Yes! All Alco structural framing is covered by a 15-year warranty certificate. Material warranties range from 10 to 30 years, depending on the selected product (e.g. Nano Tile has 25 years).'
    },
    {
      q: 'Which roofing material is best for high heat resistance in Kerala?',
      a: 'Nano Tile Roofing and PUF Sandwich Panels are the absolute best for thermal insulation. They reflect solar rays and block external temperature transmission into the building, reducing AC usage.'
    },
    {
      q: 'Can Alco help customize polycarbonate verandas or glass balconies?',
      a: 'Absolutely. We design and install custom UV-resistant Polycarbonate skylights, architectural Glass balconies, and structural Tensile canopies for residential and commercial structures.'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const toggleFaq = (idx) => {
    setExpandedFaq(prev => (prev === idx ? null : idx));
  };

  return (
    <div className="page-transition-wrapper">
      {/* Contact Header */}
      <section 
        className="section-dark" 
        style={{ 
          padding: '160px 5% 60px 5%',
          background: 'linear-gradient(180deg, #08080a 0%, #121214 100%)',
          textAlign: 'center'
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <span className="section-subtitle">Get In Touch</span>
          <h1 style={{ fontSize: '3rem', color: 'white', marginBottom: '20px' }}>
            Request a Premium <span className="red-highlight">Roof Consultation</span>
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-light-secondary)' }}>
            Schedule an on-site structural audit and receive a customized roofing specification plan.
          </p>
        </div>
      </section>

      {/* Main Grid: Form & Info/FAQs */}
      <section className="section-light" style={{ paddingBottom: '100px' }}>
        <div className="section-container grid-2" style={{ alignItems: 'flex-start' }}>
          
          {/* Left Column: Details & FAQs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', width: '100%' }}>
            
            {/* Quick Details Cards */}
            <div>
              <h2 style={{ fontSize: '1.8rem', color: 'var(--text-dark-primary)', marginBottom: '25px' }}>
                Contact Information
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{ color: 'var(--brand-red)', marginTop: '3px' }}><MapPinIcon className="w-6 h-6" /></div>
                  <div>
                    <h4 style={{ color: 'var(--text-dark-primary)', fontSize: '1rem', marginBottom: '4px' }}>Office Address</h4>
                    <p style={{ fontSize: '0.92rem' }}>Alco Tower, bypass Road, Kazhakkoottam, Trivandrum, Kerala 695582</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{ color: 'var(--brand-red)' }}><PhoneIcon className="w-6 h-6" /></div>
                  <div>
                    <h4 style={{ color: 'var(--text-dark-primary)', fontSize: '1rem', marginBottom: '4px' }}>Phone Line</h4>
                    <p style={{ fontSize: '0.92rem' }}>+91 98765 43210</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{ color: 'var(--brand-red)' }}><MailIcon className="w-6 h-6" /></div>
                  <div>
                    <h4 style={{ color: 'var(--text-dark-primary)', fontSize: '1rem', marginBottom: '4px' }}>Email Inquiries</h4>
                    <p style={{ fontSize: '0.92rem' }}>info@alcoroofing.com</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                  <div style={{ color: 'var(--brand-red)' }}><ClockIcon className="w-6 h-6" /></div>
                  <div>
                    <h4 style={{ color: 'var(--text-dark-primary)', fontSize: '1rem', marginBottom: '4px' }}>Operation Hours</h4>
                    <p style={{ fontSize: '0.92rem' }}>Monday – Saturday: 9:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQs Accordion */}
            <div>
              <h2 style={{ fontSize: '1.8rem', color: 'var(--text-dark-primary)', marginBottom: '25px' }}>
                Frequently Asked Questions
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {faqs.map((faq, idx) => (
                  <div 
                    key={idx}
                    style={{
                      borderBottom: '1px solid rgba(0,0,0,0.08)',
                      paddingBottom: '15px'
                    }}
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        background: 'none',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        padding: '10px 0',
                        color: 'var(--text-dark-primary)',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: '600',
                        fontSize: '1.05rem',
                        transition: 'color 0.2s'
                      }}
                      onMouseEnter={(e) => e.target.style.color = 'var(--brand-red)'}
                      onMouseLeave={(e) => e.target.style.color = 'var(--text-dark-primary)'}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown 
                        className="w-5 h-5" 
                        style={{
                          transform: expandedFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                          color: expandedFaq === idx ? 'var(--brand-red)' : 'inherit'
                        }}
                      />
                    </button>
                    
                    {expandedFaq === idx && (
                      <div 
                        style={{
                          padding: '5px 0 10px 0',
                          fontSize: '0.92rem',
                          lineHeight: '1.6',
                          color: 'var(--text-dark-secondary)',
                          animation: 'fadeIn 0.3s ease-out'
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <div style={{ width: '100%' }}>
            <div 
              style={{
                backgroundColor: 'var(--bg-dark-card)',
                padding: '40px',
                borderRadius: '12px',
                color: 'white',
                boxShadow: 'var(--shadow-premium)',
                border: '1px solid rgba(255,255,255,0.05)',
                position: 'relative'
              }}
            >
              {/* Slanted red indicator card top edge */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: '40px',
                width: '60px',
                height: '4px',
                backgroundColor: 'var(--brand-red)'
              }} />

              {formSubmitted ? (
                /* Success State */
                <div 
                  style={{
                    textAlign: 'center',
                    padding: '40px 10px',
                    animation: 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  <div style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    border: '1.5px solid #10b981',
                    color: '#10b981',
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 25px auto'
                  }}>
                    <CheckIcon className="w-8 h-8" />
                  </div>
                  <h3 style={{ fontSize: '1.6rem', color: 'white', marginBottom: '10px' }}>
                    Consultation Requested
                  </h3>
                  <p style={{ color: 'var(--text-light-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '25px' }}>
                    Thank you, <strong style={{ color: 'white' }}>{formData.name}</strong>. Our senior roofing engineer has received your request regarding <strong style={{ color: 'white' }}>{formData.roofType.replace('-', ' ')} roofing</strong> and will call you within 2 business hours.
                  </p>
                  <button 
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', roofType: 'nano-tile', message: '' });
                    }} 
                    className="btn-premium btn-outline-white"
                    style={{ fontSize: '0.8rem', padding: '8px 20px' }}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                /* Interactive Form State */
                <form onSubmit={handleFormSubmit}>
                  <h3 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '30px', fontFamily: 'var(--font-heading)' }}>
                    Schedule Consultation
                  </h3>
                  
                  {/* Name field */}
                  <div className="form-group-premium">
                    <input
                      type="text"
                      name="name"
                      placeholder=" "
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="form-input-premium"
                    />
                    <label className="form-label-premium">Full Name *</label>
                  </div>

                  {/* Phone field */}
                  <div className="form-group-premium">
                    <input
                      type="tel"
                      name="phone"
                      placeholder=" "
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="form-input-premium"
                    />
                    <label className="form-label-premium">Phone Number *</label>
                  </div>

                  {/* Email field */}
                  <div className="form-group-premium">
                    <input
                      type="email"
                      name="email"
                      placeholder=" "
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="form-input-premium"
                    />
                    <label className="form-label-premium">Email Address *</label>
                  </div>

                  {/* Select Roof Type */}
                  <div className="form-group-premium" style={{ marginBottom: '30px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--brand-red)', fontWeight: '600', marginBottom: '8px', textTransform: 'uppercase' }}>
                      Target Roofing System
                    </label>
                    <select
                      name="roofType"
                      value={formData.roofType}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '16px',
                        backgroundColor: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '6px',
                        color: 'white',
                        fontFamily: 'var(--font-body)',
                        fontSize: '0.95rem',
                        outline: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      <option value="PEB Structure" style={{ backgroundColor: 'var(--bg-dark)' }}>PEB Structure</option>
                      <option value="Nano Tile Roofing" style={{ backgroundColor: 'var(--bg-dark)' }}>Nano Tile Roofing</option>
                      <option value="UPVC Sheet Roofing" style={{ backgroundColor: 'var(--bg-dark)' }}>UPVC Sheet Roofing</option>
                      <option value="PUF Sandwich Panel" style={{ backgroundColor: 'var(--bg-dark)' }}>PUF Sandwich Panel Roofing</option>
                      <option value="Onduvilla Roofing" style={{ backgroundColor: 'var(--bg-dark)' }}>Onduvilla Roofing</option>
                      <option value="Glass Roofing" style={{ backgroundColor: 'var(--bg-dark)' }}>Glass Roofing</option>
                      <option value="Solar Tiles Roofing" style={{ backgroundColor: 'var(--bg-dark)' }}>Solar Tiles Roofing</option>
                      <option value="Tensile Roofing" style={{ backgroundColor: 'var(--bg-dark)' }}>Tensile Roofing</option>
                      <option value="Polycarbonate Roofing" style={{ backgroundColor: 'var(--bg-dark)' }}>Polycarbonate Roofing</option>
                    </select>
                  </div>

                  {/* Message field */}
                  <div className="form-group-premium" style={{ marginBottom: '30px' }}>
                    <textarea
                      name="message"
                      placeholder=" "
                      value={formData.message}
                      onChange={handleInputChange}
                      className="form-textarea-premium"
                    />
                    <label className="form-label-premium">Project Specifications / Inquiries (Optional)</label>
                  </div>

                  <button
                    type="submit"
                    className="btn-premium btn-red"
                    style={{ width: '100%', padding: '16px 20px' }}
                  >
                    Send Inquiry Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Segment */}
      <section style={{ height: '350px', position: 'relative', overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        {/* Custom Visual map mockup matching premium colors */}
        <div style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#0c0c0e',
          backgroundImage: 'radial-gradient(rgba(225, 29, 72, 0.05) 1px, transparent 0)',
          backgroundSize: '24px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative'
        }}>
          {/* Sloped lines depicting geometric streets */}
          <div style={{ position: 'absolute', width: '200%', height: '2px', backgroundColor: 'rgba(255,255,255,0.02)', top: '30%', left: '-50%', transform: 'rotate(15deg)' }} />
          <div style={{ position: 'absolute', width: '200%', height: '2px', backgroundColor: 'rgba(255,255,255,0.02)', top: '65%', left: '-50%', transform: 'rotate(-25deg)' }} />
          <div style={{ position: 'absolute', width: '2px', height: '200%', backgroundColor: 'rgba(255,255,255,0.02)', left: '40%', top: '-50%', transform: 'rotate(10deg)' }} />
          <div style={{ position: 'absolute', width: '2px', height: '200%', backgroundColor: 'rgba(225, 29, 72, 0.04)', left: '60%', top: '-50%', transform: 'rotate(-5deg)' }} />

          {/* Location Pin */}
          <div style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            cursor: 'pointer'
          }}>
            <div style={{
              backgroundColor: 'var(--brand-red)',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              boxShadow: '0 0 30px var(--brand-red-glow)',
              border: '2px solid white',
              animation: 'slideUp 0.6s ease-out'
            }}>
              <MapPinIcon className="w-6 h-6" />
            </div>
            
            <div style={{
              backgroundColor: 'rgba(8, 8, 10, 0.95)',
              border: '1px solid rgba(255,255,255,0.08)',
              padding: '10px 15px',
              borderRadius: '4px',
              marginTop: '10px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-premium)'
            }}>
              <p style={{ fontWeight: '700', fontSize: '0.85rem', color: 'white', margin: 0 }}>ALCO ROOFING HEADQUARTERS</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--brand-red-light)', margin: '2px 0 0 0' }}>Trivandrum, Bypass Road</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
