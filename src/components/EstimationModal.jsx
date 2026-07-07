import React, { useState, useEffect } from 'react';
import { CloseIcon, CheckIcon } from './Icons';

export default function EstimationModal({ isOpen, onClose, preFillMessage, setPreFillMessage }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: 'residential',
    area: '500-1500',
    material: 'Nano Tile Roofing',
    details: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync pre-fill message from global triggers
  useEffect(() => {
    if (preFillMessage) {
      setFormData(prev => ({
        ...prev,
        details: preFillMessage,
        // Auto-match material drop-down if prefill contains it
        material: preFillMessage.includes('PEB Structure') ? 'PEB Structure'
                : preFillMessage.includes('Nano Tile') ? 'Nano Tile Roofing'
                : preFillMessage.includes('UPVC Sheet') ? 'UPVC Sheet Roofing'
                : preFillMessage.includes('PUF Sandwich') ? 'PUF Sandwich Panel'
                : preFillMessage.includes('Onduvilla') ? 'Onduvilla Roofing'
                : preFillMessage.includes('Glass') ? 'Glass Roofing'
                : preFillMessage.includes('Solar') ? 'Solar Tiles Roofing'
                : preFillMessage.includes('Tensile') ? 'Tensile Roofing'
                : preFillMessage.includes('Polycarbonate') ? 'Polycarbonate Roofing'
                : prev.material
      }));
    }
  }, [preFillMessage]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      category: 'residential',
      area: '500-1500',
      material: 'Nano Tile Roofing',
      details: ''
    });
    if (setPreFillMessage) setPreFillMessage('');
    onClose();
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    backgroundColor: '#f8f9fa',
    border: '1px solid #e5e7eb',
    borderRadius: '10px',
    color: '#09090b',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'all 0.2s ease'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.8rem',
    color: '#4b5563',
    fontWeight: '700',
    marginBottom: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  };

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw', height: '100vh',
        backgroundColor: 'rgba(9, 9, 11, 0.6)',
        backdropFilter: 'blur(6px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        animation: 'fadeIn 0.3s ease-out'
      }}
      onClick={handleClose}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{ 
          backgroundColor: 'white',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '850px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '40px',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.2), 0 0 40px rgba(225,29,72,0.1)',
          position: 'relative',
          animation: 'slideUp 0.4s cubic-bezier(0.16,1,0.3,1) forwards'
        }}
      >
        {/* Decorative Top Accent */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '6px',
          background: 'linear-gradient(90deg, #e11d48, #fb7185)'
        }} />

        {/* Close Button */}
        <button 
          onClick={handleClose}
          style={{
            position: 'absolute', top: '24px', right: '24px',
            width: '38px', height: '38px', borderRadius: '50%',
            backgroundColor: '#f3f4f6', border: 'none',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#4b5563', cursor: 'pointer',
            transition: 'all 0.2s ease', zIndex: 10
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#e11d48';
            e.currentTarget.style.color = 'white';
            e.currentTarget.style.transform = 'rotate(90deg)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#f3f4f6';
            e.currentTarget.style.color = '#4b5563';
            e.currentTarget.style.transform = 'rotate(0deg)';
          }}
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          /* Success Screen */
          <div style={{ textAlign: 'center', padding: '40px 20px', animation: 'slideUp 0.5s ease' }}>
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              border: '2px solid #10b981',
              color: '#10b981',
              width: '80px', height: '80px',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 24px auto'
            }}>
              <CheckIcon className="w-10 h-10" />
            </div>
            
            <h3 style={{ fontSize: '2rem', color: '#09090b', marginBottom: '12px', fontWeight: '800' }}>
              Request Received
            </h3>
            
            <p style={{ color: '#4b5563', fontSize: '1.05rem', lineHeight: '1.7', marginBottom: '30px', maxWidth: '500px', margin: '0 auto 30px auto' }}>
              Thank you, <strong style={{ color: '#09090b' }}>{formData.name}</strong>. Our structural roof estimator has calculated your request for <strong style={{ color: '#09090b' }}>{formData.material}</strong> covering approximately <strong style={{ color: '#09090b' }}>{formData.area} sq. ft</strong>. We will get back to you at <strong style={{ color: '#09090b' }}>{formData.phone}</strong> with a detailed price breakdown.
            </p>

            <button 
              onClick={handleClose} 
              style={{
                backgroundColor: '#e11d48', color: 'white',
                border: 'none', borderRadius: '12px',
                padding: '16px 32px', fontSize: '1rem', fontWeight: '700',
                cursor: 'pointer', boxShadow: '0 4px 14px rgba(225,29,72,0.3)',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#be123c'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#e11d48'}
            >
              Return to Website
            </button>
          </div>
        ) : (
          /* Parameter Calculator Form */
          <form onSubmit={handleSubmit} style={{ padding: '10px 0' }}>
            <div style={{ marginBottom: '30px' }}>
              <span style={{ 
                display: 'inline-block', fontSize: '0.72rem', fontWeight: '700', color: '#e11d48',
                backgroundColor: 'rgba(225,29,72,0.08)', padding: '6px 14px', borderRadius: '20px',
                textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px'
              }}>
                Instant Project Calculator
              </span>
              <h3 style={{ fontSize: '2rem', color: '#09090b', margin: '0 0 10px 0', fontWeight: '800' }}>
                Calculate Roof Estimate
              </h3>
              <p style={{ fontSize: '0.95rem', color: '#6b7280' }}>
                Fill in your specifications and contact info below for a detailed structural price analysis.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              {/* Category selector */}
              <div>
                <label style={labelStyle}>Property Type</label>
                <select name="category" value={formData.category} onChange={handleInputChange} style={inputStyle}>
                  <option value="residential">Residential Home</option>
                  <option value="commercial">Commercial Hub</option>
                  <option value="industrial">Industrial Shed / Warehouse</option>
                </select>
              </div>

              {/* Area selector */}
              <div>
                <label style={labelStyle}>Estimated Roof Area</label>
                <select name="area" value={formData.area} onChange={handleInputChange} style={inputStyle}>
                  <option value="under-500">Under 500 Sq. Ft (Porch/Balcony)</option>
                  <option value="500-1500">500 – 1,500 Sq. Ft (Standard Villa)</option>
                  <option value="1500-3000">1,500 – 3,000 Sq. Ft (Large Villa/Shop)</option>
                  <option value="over-3000">Over 3,000 Sq. Ft (Industrial/Resort)</option>
                </select>
              </div>
            </div>

            {/* Material selector */}
            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Preferred Roofing Material</label>
              <select name="material" value={formData.material} onChange={handleInputChange} style={inputStyle}>
                <option value="PEB Structure">PEB Structure (Steel Framing)</option>
                <option value="Nano Tile Roofing">Nano Tile Roofing (High-Heat Shield)</option>
                <option value="UPVC Sheet Roofing">UPVC Sheet Roofing (Anti-Corrosion)</option>
                <option value="PUF Sandwich Panel">PUF Sandwich Panel (Sound/Thermal Shield)</option>
                <option value="Onduvilla Roofing">Onduvilla Roofing (Classic Mediterranean)</option>
                <option value="Glass Roofing">Glass Roofing (Luxury Solar/Atrium)</option>
                <option value="Solar Tiles Roofing">Solar Tiles Roofing (Clean Energy Grid)</option>
                <option value="Tensile Roofing">Tensile Roofing (Geometric Canopy)</option>
                <option value="Polycarbonate Roofing">Polycarbonate Roofing (Daylighting)</option>
              </select>
            </div>

            <div style={{ height: '1px', backgroundColor: '#e5e7eb', margin: '30px 0' }} />

            {/* Customer Details */}
            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Contact Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} required style={inputStyle} placeholder="John Doe" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '20px' }}>
              <div>
                <label style={labelStyle}>Phone Number *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required style={inputStyle} placeholder="+91 98765 43210" />
              </div>
              <div>
                <label style={labelStyle}>Email Address *</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required style={inputStyle} placeholder="john@example.com" />
              </div>
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={labelStyle}>Additional Details / Slope specifications</label>
              <textarea name="details" value={formData.details} onChange={handleInputChange} style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }} placeholder="Any specific requirements or questions..." />
            </div>

            <button 
              type="submit" 
              style={{
                width: '100%', backgroundColor: '#e11d48', color: 'white',
                border: 'none', borderRadius: '12px',
                padding: '18px', fontSize: '1.05rem', fontWeight: '700',
                cursor: 'pointer', boxShadow: '0 4px 15px rgba(225,29,72,0.3)',
                transition: 'background-color 0.2s ease',
                display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px'
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#be123c'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#e11d48'}
            >
              Submit Estimation Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
