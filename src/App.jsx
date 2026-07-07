import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import EstimationModal from './components/EstimationModal';

function App() {
  const [page, setPage] = useState('home');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [modalPreFill, setModalPreFill] = useState('');

  // Renders pages conditionally based on current navigation state
  const renderPage = () => {
    switch (page) {
      case 'home':
        return (
          <Home 
            setPage={setPage} 
            openQuoteModal={() => setIsQuoteOpen(true)}
            setModalPreFill={setModalPreFill}
          />
        );
      case 'about':
        return <About setPage={setPage} />;
      case 'services':
        return (
          <ServicesPage 
            openQuoteModal={() => setIsQuoteOpen(true)}
            setModalPreFill={setModalPreFill}
          />
        );
      case 'contact':
        return <ContactPage preFillMessage={modalPreFill} />;
      default:
        return (
          <Home 
            setPage={setPage} 
            openQuoteModal={() => setIsQuoteOpen(true)}
            setModalPreFill={setModalPreFill}
          />
        );
    }
  };

  return (
    <div className="app-container">
      {/* Premium Navigation Header */}
      <Header 
        currentPage={page} 
        setPage={setPage} 
        openQuoteModal={() => {
          setModalPreFill('');
          setIsQuoteOpen(true);
        }} 
      />

      {/* Main Structural Space */}
      <main className="main-content" style={{ marginTop: '80px' }}>
        {renderPage()}
      </main>

      {/* Layout Footer */}
      <Footer setPage={setPage} />

      {/* Global Estimation Calculator Popup Drawer */}
      <EstimationModal 
        isOpen={isQuoteOpen} 
        onClose={() => setIsQuoteOpen(false)}
        preFillMessage={modalPreFill}
        setPreFillMessage={setModalPreFill}
      />
    </div>
  );
}

export default App;
