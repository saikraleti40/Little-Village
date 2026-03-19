import React, { useState, useEffect } from 'react';
import menu1Img from './assets/menu 1.png';
import menu2Img from './assets/menu 2.png';
import './index.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-content">
        <div className="logo">Little Village </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#ambience">Ambience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-cta">
          <a href="tel:09010038444" className="btn-call">Call Now</a>
        </div>
      </div>
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.4s ease;
          color: var(--white);
        }
        .nav-scrolled {
          background: rgba(254, 250, 224, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          box-shadow: 0 2px 20px rgba(0,0,0,0.1);
          border-bottom: 1px solid rgba(0,0,0,0.05);
          color: var(--text-dark);
        }
        .nav-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: var(--font-title);
          font-size: 2rem;
          font-weight: 800;
          color: #ff9f1c; /* High contrast warm gold/orange */
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }
        .nav-scrolled .logo {
          color: var(--primary);
          text-shadow: none;
        }
        .nav-links {
          display: flex;
          gap: 2.5rem;
        }
        .nav-links a {
          font-weight: 600;
          font-size: 1rem;
          color: inherit;
        }
        .nav-scrolled .nav-links a {
          color: var(--text-dark);
        }
        .nav-links a:hover {
          color: var(--primary-light);
        }
        .nav-scrolled .nav-links a:hover {
          color: var(--primary);
        }
        .btn-call {
          background: var(--primary);
          color: var(--white);
          padding: 0.7rem 1.8rem;
          border-radius: 30px;
          font-weight: 700;
          font-size: 0.9rem;
          box-shadow: 0 4px 15px rgba(188, 108, 37, 0.3);
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
        }
      `}</style>
    </nav>
  );
};

const Hero = () => (
  <header id="home" className="hero-section" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('/hero.png')` }}>
    <div className="container hero-content">
      <div className="hero-text fade-in">
        <span className="badge">Authentic Village Tastes</span>
        <h1>Experience Rustic Dining at Its Finest</h1>
        <p>A multi-cuisine culinary journey in the heart of Mangalagiri. Traditional Indian decor meets contemporary comfort.</p>
        <div className="hero-btns">
          <a href="#menu" className="btn-primary">View Menu</a>
          <a href="#ambience" className="btn-secondary">Explore Ambience</a>
        </div>
      </div>
      <div className="hero-meta">
        <div className="rating">
          <span className="star">★</span> 4.1 Rating
        </div>
        <div className="type">South Indian & Multi-Cuisine</div>
      </div>
    </div>
    <style>{`
      .hero-section {
        height: 100vh;
        background-size: cover;
        background-position: center;
        display: flex;
        align-items: center;
        color: var(--white);
        position: relative;
      }
      .hero-section::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 15vh;
        background: linear-gradient(to top, var(--bg-cream), transparent);
      }
      .hero-content {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 2rem;
        position: relative;
        z-index: 10;
      }
      .hero-text {
        max-width: 700px;
      }
      .badge {
        background: var(--primary);
        padding: 0.4rem 1rem;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 600;
        display: inline-block;
        margin-bottom: 1rem;
      }
      .hero-section h1 {
        font-size: 4rem;
        line-height: 1.1;
        margin-bottom: 1.5rem;
        color: var(--white);
      }
      .hero-section p {
        font-size: 1.2rem;
        margin-bottom: 2rem;
        opacity: 0.9;
      }
      .hero-btns {
        display: flex;
        gap: 1.5rem;
      }
      .btn-secondary {
        border: 2px solid var(--white);
        color: var(--white);
        padding: 0.8rem 2rem;
        border-radius: 50px;
        font-weight: 600;
      }
      .btn-secondary:hover {
        background: var(--white);
        color: var(--text-dark);
      }
      .hero-meta {
        display: flex;
        gap: 2rem;
        margin-top: 2rem;
      }
      .rating {
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .star { color: #f1c40f; }
      @media (max-width: 768px) {
        .hero-section h1 { font-size: 2.5rem; }
        .hero-section p { font-size: 1rem; }
      }
    `}</style>
  </header>
);

const About = () => (
  <section id="about">
    <div className="container about-grid">
      <div className="about-image">
        <img src="/ambience.png" alt="Little Village Ambience" className="rounded-img" />
      </div>
      <div className="about-text">
        <span className="subtitle">Our Story</span>
        <h2>Rustic Village Atmosphere Since 2017</h2>
        <p>Little Village Restaurant is a family-friendly, multi-cuisine dining establishment located near the NRI Y Junction in Mangalagiri. We are known for our rustic village-themed ambiance and diverse menu, blending traditional Indian decor with contemporary comfort.</p>
        <p>Whether you're a traveler on the Vijayawada–Guntur highway or a local looking for authentic flavors, our courtyard setting with earthy colors and wooden benches offers a cozy, photogenic environment for every occasion.</p>
        <div className="features">
          <div className="feature-item">
            <span className="icon">🏡</span>
            <div>
              <h4>Village Themed</h4>
              <p>Earthy decor & clay pots</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="icon">👨‍👩‍👧‍👦</span>
            <div>
              <h4>Family Friendly</h4>
              <p>Space for group gatherings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <style>{`
      .about-grid {
        display: grid;
        grid-template-columns: 1fr 1.2fr;
        gap: 4rem;
        align-items: center;
      }
      .rounded-img {
        border-radius: 30px;
        box-shadow: 20px 20px 60px rgba(0,0,0,0.1);
      }
      .subtitle {
        color: var(--primary);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 2px;
        font-size: 0.9rem;
      }
      .about-text h2 {
        font-size: 2.8rem;
        margin: 1rem 0 2rem;
        line-height: 1.2;
      }
      .about-text p {
        margin-bottom: 1.5rem;
        color: var(--text-muted);
      }
      .features {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 2rem;
        margin-top: 2rem;
      }
      .feature-item {
        display: flex;
        gap: 1rem;
        align-items: flex-start;
      }
      .icon {
        background: var(--bg-cream);
        width: 50px;
        height: 50px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        font-size: 1.5rem;
        box-shadow: 5px 5px 15px rgba(0,0,0,0.05);
      }
      .feature-item h4 {
        font-size: 1.1rem;
        margin-bottom: 0.2rem;
      }
      .feature-item p {
        font-size: 0.9rem;
        margin: 0;
      }
      @media (max-width: 768px) {
        .about-grid { grid-template-columns: 1fr; gap: 2rem; }
      }
    `}</style>
  </section>
);
const Ambience = ({ onImageClick }) => {
  const [showGallery, setShowGallery] = React.useState(false);

  return (
    <section id="ambience">
      <div className="container">
        <div className="text-center">
          <span className="subtitle">Step Inside</span>
          <h2>The Village Atmosphere</h2>
          <p style={{ maxWidth: "600px", margin: "1rem auto 2rem", color: "var(--text-muted)" }}>
            Our space evokes a traditional village courtyard, complete with earthy aesthetics, clay pots, and warm lighting. It's the perfect backdrop for family dining and gatherings.
          </p>
          <button
            className="btn-primary"
            onClick={() => setShowGallery(!showGallery)}
          >
            {showGallery ? 'Hide Ambience Gallery' : 'Explore Ambience Gallery'}
          </button>
        </div>

        <div className={`gallery-extension ${showGallery ? 'expanded' : ''}`}>
          <div className="gallery-grid">
            <div className="gallery-item" onClick={() => onImageClick('/outdoor.png')} style={{cursor: 'zoom-in'}}>
              <img src="/outdoor.png" alt="Outdoor Seating" />
            </div>
            <div className="gallery-item" onClick={() => onImageClick('/ambience.png')} style={{cursor: 'zoom-in'}}>
              <img src="/ambience.png" alt="Indoor Seating" />
            </div>
            <div className="gallery-item" onClick={() => onImageClick('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')} style={{cursor: 'zoom-in'}}>
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Warm Courtyard" />
            </div>
            <div className="gallery-item" onClick={() => onImageClick('https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')} style={{cursor: 'zoom-in'}}>
              <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Rustic Dining Area" />
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .gallery-extension {
          max-height: 0;
          overflow: hidden;
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
        }
        .gallery-extension.expanded {
          max-height: 2000px;
          opacity: 1;
          margin-top: 3rem;
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .gallery-item {
          border-radius: 20px;
          overflow: hidden;
          box-shadow: var(--shadow);
          height: 350px;
        }
        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .gallery-item:hover img {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .gallery-grid { grid-template-columns: 1fr; }
          .gallery-item { height: 250px; }
        }
      `}</style>
    </section>
  );
};

const Menu = ({ onImageClick }) => {
  const [showFullMenu, setShowFullMenu] = React.useState(false);

  return (
    <section id="menu" style={{ background: '#f5f1e4' }}>
      <div className="container">
        <div className="text-center">
          <span className="subtitle">Flavors of Village</span>
          <h2>Our Signature Creations</h2>
        </div>
        <div className="menu-grid">
          <div className="menu-card featured-card">
            <div className="card-img" style={{ backgroundImage: "url('/biryani.png')" }}></div>
            <div className="card-content">
              <h3>Chicken Fry Biryani</h3>
              <p>Our signature dish, cooked with traditional spices in a clay pot for that authentic village flavor.</p>
              <span className="price">Recommended</span>
            </div>
          </div>
          <div className="menu-list">
            <div className="menu-item-row">
              <h4>Mutton Dum Biryani</h4>
              <div className="dots"></div>
              <span>Specialty</span>
            </div>
            <div className="menu-item-row">
              <h4>Tandoori Specials</h4>
              <div className="dots"></div>
              <span>Classic</span>
            </div>
            <div className="menu-item-row">
              <h4>South Indian Thali</h4>
              <div className="dots"></div>
              <span>Hearty</span>
            </div>
            <div className="menu-item-row">
              <h4>Seafood Platters</h4>
              <div className="dots"></div>
              <span>Fresh</span>
            </div>
            <div className="menu-item-row">
              <h4>Chinese & Continental</h4>
              <div className="dots"></div>
              <span>Diverse</span>
            </div>
            <div className="menu-explore">
              <button
                className="btn-primary"
                onClick={() => setShowFullMenu(!showFullMenu)}
              >
                {showFullMenu ? 'Hide Full Menu' : 'View Full Menu'}
              </button>
            </div>
          </div>
        </div>

        {/* Full Menu Grid Extension */}
        <div className={`full-menu-extension ${showFullMenu ? 'expanded' : ''}`}>
          <div className="full-menu-grid">
            <div className="full-menu-item" onClick={() => onImageClick(menu1Img)} style={{cursor: 'zoom-in'}}>
              <img src={menu1Img} alt="Menu 1" />
              <div className="overlay">
                <h4>Authentic Thali</h4>
                <p>A wholesome village-style meal</p>
              </div>
            </div>
            <div className="full-menu-item" onClick={() => onImageClick(menu2Img)} style={{cursor: 'zoom-in'}}>
              <img src={menu2Img} alt="Menu 2" />
              <div className="overlay">
                <h4>Tandoori Platter</h4>
                <p>Spun in charcoal-fired clay ovens</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .menu-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-top: 4rem;
          margin-bottom: 2rem;
          align-items: center;
        }
        .menu-card {
          background: var(--white);
          border-radius: 30px;
          overflow: hidden;
          box-shadow: var(--shadow);
        }
        .card-img {
          height: 300px;
          background-size: cover;
          background-position: center;
        }
        .card-content {
          padding: 2.5rem;
        }
        .card-content h3 {
          font-size: 1.8rem;
          margin-bottom: 1rem;
        }
        .price {
          color: var(--primary);
          font-weight: 700;
          font-size: 1.1rem;
        }
        .menu-item-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px dotted rgba(0,0,0,0.1);
        }
        .dots {
          flex: 1;
          margin: 0 1rem;
        }
        .menu-item-row h4 {
          font-size: 1.3rem;
          margin: 0;
        }
        .menu-item-row span {
          font-weight: 600;
          color: var(--secondary);
        }
        .menu-explore {
          margin-top: 3rem;
        }
        
        /* Full Menu Extension Styling */
        .full-menu-extension {
          max-height: 0;
          overflow: hidden;
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
          opacity: 0;
          margin-top: 0;
        }
        .full-menu-extension.expanded {
          max-height: 2000px;
          opacity: 1;
          margin-top: 3rem;
        }
        .full-menu-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .full-menu-item {
          position: relative;
          border-radius: 30px;
          overflow: hidden;
          height: 400px;
          box-shadow: var(--shadow);
        }
        .full-menu-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .full-menu-item:hover img {
          transform: scale(1.1);
        }
        .full-menu-item .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 2rem;
          background: linear-gradient(transparent, rgba(0,0,0,0.8));
          color: white;
        }
        .full-menu-item h4 {
          color: white;
          font-size: 1.5rem;
          margin: 0;
        }
        .full-menu-item p {
          margin: 0.5rem 0 0;
          opacity: 0.8;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .menu-grid, .full-menu-grid { grid-template-columns: 1fr; }
          .full-menu-item { height: 300px; }
        }
      `}</style>
    </section>
  );
};

const Foot = () => (
  <footer id="contact" className="main-footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <h3>Little Village </h3>
        <p>Bringing the authentic taste and atmosphere of the Indian village to Mangalagiri. A popular stop for travelers and locals alike.</p>
        <div className="socials">
          <span>FB</span> <span>IG</span> <span>TW</span>
        </div>
      </div>
      <div className="footer-info">
        <h4>Location</h4>
        <p>Service Road, Mangalagiri, Chinnakakani,<br />Andhra Pradesh 522508, India</p>
        <p className="near">Near NRI Y Junction</p>
      </div>
      <div className="footer-contact">
        <h4>Contact</h4>
        <p><strong>Phone:</strong> 090100 38444</p>
        <p><strong>Hours:</strong> Open until 11:30 PM</p>
        <a href="tel:09010038444" className="btn-call-outline">Call for Reservations</a>
      </div>
    </div>
    <div className="footer-bottom">
      <div className="container">
        <p>&copy; 2024 Little Village Restaurant. All rights reserved.</p>
        <p>Price: $$ | Rating: 4.1 ★</p>
      </div>
    </div>
    <style>{`
      .main-footer {
        background: var(--secondary-deep);
        color: var(--bg-cream);
        padding: 6rem 0 2rem;
      }
      .footer-grid {
        display: grid;
        grid-template-columns: 1.5fr 1fr 1fr;
        gap: 4rem;
        margin-bottom: 4rem;
      }
      .footer-brand h3 {
        color: var(--white);
        font-size: 2rem;
        margin-bottom: 1.5rem;
      }
      .footer-brand p {
        opacity: 0.8;
        margin-bottom: 2rem;
      }
      .footer-grid h4 {
        color: var(--white);
        margin-bottom: 1.5rem;
        font-size: 1.2rem;
      }
      .socials {
        display: flex;
        gap: 1.5rem;
      }
      .socials span {
        width: 40px;
        height: 40px;
        border: 1px solid rgba(255,255,255,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        font-size: 0.8rem;
        cursor: pointer;
      }
      .socials span:hover {
        background: var(--primary);
        border-color: var(--primary);
      }
      .near {
        color: var(--primary-light);
        font-weight: 600;
        margin-top: 0.5rem;
      }
      .btn-call-outline {
        display: inline-block;
        margin-top: 1rem;
        padding: 0.7rem 1.5rem;
        border: 1px solid var(--primary-light);
        color: var(--primary-light);
        border-radius: 30px;
        font-weight: 600;
      }
      .btn-call-outline:hover {
        background: var(--primary-light);
        color: var(--secondary-deep);
      }
      .footer-bottom {
        border-top: 1px solid rgba(255,255,255,0.05);
        padding-top: 2rem;
        text-align: center;
        font-size: 0.9rem;
        opacity: 0.6;
      }
      .footer-bottom .container {
        display: flex;
        justify-content: space-between;
      }
      @media (max-width: 768px) {
        .footer-grid { grid-template-columns: 1fr; gap: 2rem; }
        .footer-bottom .container { flex-direction: column; gap: 1rem; }
      }
    `}</style>
  </footer>
);

const ImageModal = ({ image, onClose }) => {
  if (!image) return null;
  return (
    <div className="image-modal-overlay" onClick={onClose}>
      <span className="close-btn" onClick={onClose}>&times;</span>
      <img src={image} alt="Full Screen" onClick={(e) => e.stopPropagation()} />
      <style>{`
        .image-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          cursor: zoom-out;
          backdrop-filter: blur(5px);
        }
        .image-modal-overlay img {
          max-width: 90%;
          max-height: 90%;
          border-radius: 10px;
          box-shadow: 0 0 30px rgba(0,0,0,0.5);
          cursor: default;
        }
        .close-btn {
          position: absolute;
          top: 20px;
          right: 30px;
          color: white;
          font-size: 3rem;
          font-weight: 300;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .close-btn:hover {
          transform: scale(1.1);
          color: var(--primary-light);
        }
      `}</style>
    </div>
  );
};

function App() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Ambience onImageClick={setSelectedImage} />
      <Menu onImageClick={setSelectedImage} />
      <Foot />
      <ImageModal image={selectedImage} onClose={() => setSelectedImage(null)} />
    </div>
  );
}

export default App;
