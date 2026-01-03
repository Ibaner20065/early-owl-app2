// ==================== LOCATION & CONTACT SECTION ====================
const LocationSection = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section className="relative py-20 md:py-32 px-4" id="location-section">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Visit Us
          </h2>
          <p className="text-xl text-gray-300">
            We're waiting to serve you
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map */}
          <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <div className="glass-dark rounded-2xl overflow-hidden h-[400px] hover-lift">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2175771748257!2d-111.87564968459438!3d40.75101997932626!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8752f5b3b3b3b3b3%3A0x1234567890abcdef!2s155%20E%20900%20S%2C%20Salt%20Lake%20City%2C%20UT%2084111!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus&style=feature:all|element:geometry|color:0x1a1d29&style=feature:all|element:labels.text.fill|color:0x9db4a5&style=feature:all|element:labels.text.stroke|color:0x0a1128&style=feature:water|element:geometry|color:0x2d1b69"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'brightness(0.9) contrast(1.1)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Early Owl Cafe Location"
              ></iframe>
            </div>
          </div>

          {/* Contact Info */}
          <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="glass-dark rounded-2xl p-8 h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-white mb-6">
                Get in Touch
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-map-marker-alt text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Address</h4>
                    <a
                      href="https://goo.gl/maps/your-address"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-orange-400 transition-colors"
                    >
                      155 E 900 S<br />
                      Salt Lake City, UT 84111
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-phone text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Phone</h4>
                    <a
                      href="tel:+13852954371"
                      className="text-gray-300 hover:text-orange-400 transition-colors"
                    >
                      (385) 295-4371
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-clock text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-2">Hours</h4>
                    <div className="text-gray-300 space-y-1">
                      <div className="flex justify-between gap-8">
                        <span>Monday - Sunday</span>
                        <span>8:00 AM - 3:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Parking */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-parking text-white"></i>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Parking</h4>
                    <p className="text-gray-300">
                      Street parking available
                    </p>
                  </div>
                </div>
              </div>

              <button className="btn-primary mt-8 w-full">
                <i className="fas fa-directions mr-2"></i>
                Get Directions
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==================== FOOTER ====================
const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="relative py-12 px-4 bg-black/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Column 1: Brand */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Early Owl Cafe
            </h3>
            <p className="text-gray-400 mb-6">
              Where Night Owls Meet Morning Fresh. Australian-inspired brunch in the heart of Salt Lake City.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/early_owl_cafe"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-orange-400 hover:scale-110 transition-all"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href="https://www.facebook.com/earlyowlslc"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-orange-400 hover:scale-110 transition-all"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href="https://www.yelp.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-orange-400 hover:scale-110 transition-all"
              >
                <i className="fab fa-yelp"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    const { setCurrentPage } = useApp();
                    setCurrentPage('menu');
                  }}
                  className="text-gray-400 hover:text-orange-400 transition-colors"
                >
                  Menu
                </button>
              </li>
              <li>
                <a href="#about-section" className="text-gray-400 hover:text-orange-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    const { setShowCartModal } = useApp();
                    setShowCartModal(true);
                  }}
                  className="text-gray-400 hover:text-orange-400 transition-colors"
                >
                  Order Now
                </button>
              </li>
              <li>
                <a href="#location-section" className="text-gray-400 hover:text-orange-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Stay Updated</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for special offers and updates.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="w-full btn-primary"
              >
                {subscribed ? (
                  <>
                    <i className="fas fa-check mr-2"></i>
                    Subscribed!
                  </>
                ) : (
                  <>
                    <i className="fas fa-envelope mr-2"></i>
                    Subscribe
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Early Owl Cafe. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ==================== HOME PAGE ====================
const HomePage = () => {
  const { navHovered } = useApp();

  return (
    <div className={`content-blur ${navHovered ? 'blurred' : ''}`}>
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <TestimonialsSection />
      <LocationSection />
      <Footer />
    </div>
  );
};

// ==================== MENU PAGE ====================
const MenuPage = () => {
  const { navHovered } = useApp();

  return (
    <div className={`content-blur ${navHovered ? 'blurred' : ''} pt-20`}>
      <MenuSection />
      <Footer />
    </div>
  );
};

// ==================== MAIN APP ====================
const App = () => {
  const { currentPage, showCartModal, showAuthModal } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'menu':
        return <MenuPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'signin':
        return <UserDashboard />;
      case 'orders':
        return <OrdersPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      <Navigation />
      {renderPage()}
      {showCartModal && <CartModal />}
      {showAuthModal && <AuthModal />}
    </>
  );
};

// ==================== RENDER APP ====================
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AppProvider>
    <App />
  </AppProvider>
);
