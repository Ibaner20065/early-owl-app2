// ==================== HERO SECTION ====================
const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Particles />
      
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600)',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 drop-shadow-2xl">
            Early Owl Cafe
          </h1>
        </div>
        
        <div className="animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
          <p className="text-2xl md:text-4xl text-orange-300 mb-4 font-light">
            Where Night Owls Meet Morning Fresh
          </p>
        </div>
        
        <div className="animate-fade-in-up" style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}>
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            Australian-Inspired Brunch in Salt Lake City
          </p>
        </div>

        {/* Hours Card */}
        <div className="animate-fade-in-up mb-12" style={{ animationDelay: '0.8s', opacity: 0, animationFillMode: 'forwards' }}>
          <div className="inline-block glass px-8 py-4 rounded-full">
            <p className="text-white font-medium">
              <i className="fas fa-clock mr-2 text-orange-400"></i>
              Open Daily 8:00 AM – 3:00 PM
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center items-center" style={{ animationDelay: '1s', opacity: 0, animationFillMode: 'forwards' }}>
          <button 
            onClick={() => {
              const { setCurrentPage } = useApp();
              setCurrentPage('menu');
            }}
            className="btn-primary animate-pulse-glow"
          >
            <i className="fas fa-shopping-bag mr-2"></i>
            Order Now
          </button>
          <button 
            onClick={() => {
              document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-secondary"
          >
            <i className="fas fa-utensils mr-2"></i>
            View Menu
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float">
          <i className="fas fa-chevron-down text-white text-2xl opacity-50"></i>
        </div>
      </div>
    </section>
  );
};

// ==================== ABOUT SECTION ====================
const AboutSection = () => {
  const [ref, isVisible] = useScrollReveal();
  const [statsRef, statsVisible] = useScrollReveal();
  const [customersCount, setCustomersCount] = useState(0);
  const [menuItemsCount, setMenuItemsCount] = useState(0);

  useEffect(() => {
    if (statsVisible) {
      // Animate counter
      const duration = 2000;
      const steps = 60;
      const customerIncrement = 500 / steps;
      const menuIncrement = 50 / steps;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setCustomersCount(Math.min(Math.floor(customerIncrement * currentStep), 500));
        setMenuItemsCount(Math.min(Math.floor(menuIncrement * currentStep), 50));
        
        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [statsVisible]);

  return (
    <section className="relative py-20 md:py-32 px-4" id="about-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div ref={ref} className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl hover-lift">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800" 
                alt="Early Owl Cafe Interior"
                className="w-full h-[400px] md:h-[600px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>

          {/* Content */}
          <div ref={ref} className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-gray-300 text-lg leading-relaxed">
              <p>
                Welcome to <span className="text-orange-400 font-semibold">Early Owl Cafe</span>, where the magic of Australian brunch culture meets Salt Lake City's vibrant food scene.
              </p>
              <p>
                Opened in May 2024 by Maneerut & Apinan, we're passionate about bringing you fresh, Instagram-worthy dishes that taste as amazing as they look. From our signature Shakshouka to the beloved Salmon Scramble, every dish is crafted with love and the finest ingredients.
              </p>
              <p>
                Whether you're an early bird or a night owl, we're here to fuel your day with flavors that transport you straight to a sunny Sydney morning.
              </p>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">
                  {customersCount}+
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Happy Customers
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">
                  {menuItemsCount}+
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Menu Items
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">
                  4.5★
                </div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">
                  Rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ==================== MENU ITEM CARD ====================
const MenuItemCard = ({ item, index }) => {
  const [ref, isVisible] = useScrollReveal();
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [customizations, setCustomizations] = useState([]);

  const handleAddToCart = () => {
    addToCart(item, quantity, customizations);
    // Show success feedback
    const button = document.getElementById(`add-to-cart-${item.id}`);
    if (button) {
      button.innerHTML = '<i class="fas fa-check mr-2"></i>Added!';
      setTimeout(() => {
        button.innerHTML = '<i class="fas fa-shopping-cart mr-2"></i>Add to Cart';
      }, 2000);
    }
  };

  const animationClass = item.featured ? 'animate-fade-in-rotate' : 'animate-fade-in-up';
  const animationDelay = `${index * 0.1}s`;

  return (
    <>
      <div 
        ref={ref}
        className={`${isVisible ? animationClass : 'opacity-0'} glass-dark rounded-2xl overflow-hidden hover-lift group cursor-pointer`}
        style={{ animationDelay, animationFillMode: 'forwards' }}
      >
        {/* Image */}
        <div className="relative overflow-hidden h-64">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            {item.badges.map(badge => (
              <span key={badge} className={`badge badge-${badge.toLowerCase()}`}>
                {badge}
              </span>
            ))}
          </div>

          {/* Featured Badge */}
          {item.featured && (
            <div className="absolute top-4 right-4">
              <span className="badge bg-orange-500 text-white">
                <i className="fas fa-star mr-1"></i>
                Popular
              </span>
            </div>
          )}

          {/* Quick View Button */}
          <button
            onClick={() => setShowModal(true)}
            className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30"
          >
            <i className="fas fa-search-plus mr-2"></i>
            Quick View
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-2xl font-bold text-white mb-2 font-accent">
            {item.name}
          </h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {item.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-3xl font-bold text-orange-400">
              ${item.price.toFixed(2)}
            </span>

            <button
              id={`add-to-cart-${item.id}`}
              onClick={handleAddToCart}
              className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-6 py-2 rounded-full font-medium hover:scale-105 transition-transform active:scale-95"
            >
              <i className="fas fa-shopping-cart mr-2"></i>
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div 
            className="glass-dark rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img 
                src={item.image} 
                alt={item.name}
                className="w-full h-80 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 bg-black/50 text-white w-10 h-10 rounded-full hover:bg-black/70 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="p-8">
              <h3 className="text-3xl font-bold text-white mb-4 font-accent">
                {item.name}
              </h3>
              <p className="text-gray-300 mb-6">
                {item.description}
              </p>

              <div className="flex gap-2 mb-6">
                {item.badges.map(badge => (
                  <span key={badge} className={`badge badge-${badge.toLowerCase()}`}>
                    {badge}
                  </span>
                ))}
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-gray-300">Quantity:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-full bg-gray-700 text-white hover:bg-gray-600 transition-colors"
                  >
                    <i className="fas fa-minus"></i>
                  </button>
                  <span className="text-white font-bold text-xl w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-full bg-gray-700 text-white hover:bg-gray-600 transition-colors"
                  >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </div>

              {/* Special Requests */}
              <div className="mb-6">
                <label className="text-gray-300 mb-2 block">
                  Special Requests (Optional)
                </label>
                <textarea
                  className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                  rows="3"
                  placeholder="e.g., No cheese, extra avocado..."
                  onChange={(e) => setCustomizations(e.target.value ? [e.target.value] : [])}
                ></textarea>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-4xl font-bold text-orange-400">
                  ${(item.price * quantity).toFixed(2)}
                </span>
                <button
                  onClick={() => {
                    handleAddToCart();
                    setShowModal(false);
                  }}
                  className="btn-primary"
                >
                  <i className="fas fa-shopping-cart mr-2"></i>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Component continues in next part...
