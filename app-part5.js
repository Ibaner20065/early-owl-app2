// ==================== USER DASHBOARD ====================
const UserDashboard = () => {
  const { user, logout, orders, setCurrentPage } = useApp();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center glass-dark p-12 rounded-2xl max-w-md">
          <i className="fas fa-user-lock text-6xl text-orange-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-white mb-4">
            Please Sign In
          </h2>
          <p className="text-gray-300 mb-6">
            Access your account dashboard
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 pt-24 pb-32">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Header */}
        <div className="glass-dark rounded-2xl p-8 mb-8 animate-fade-in-up">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Welcome back, {user.name}!
              </h1>
              <p className="text-gray-400">
                <i className="fas fa-envelope mr-2"></i>
                {user.email}
              </p>
            </div>
            <button
              onClick={logout}
              className="btn-secondary"
            >
              <i className="fas fa-sign-out-alt mr-2"></i>
              Sign Out
            </button>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="glass-dark rounded-2xl p-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-2xl font-bold text-white mb-6">
            <i className="fas fa-receipt mr-3 text-orange-400"></i>
            Recent Orders
          </h2>

          {orders.length === 0 ? (
            <div className="text-center py-12">
              <i className="fas fa-receipt text-6xl text-gray-600 mb-4"></i>
              <p className="text-gray-400 mb-6">No orders yet</p>
              <button
                onClick={() => setCurrentPage('menu')}
                className="btn-primary"
              >
                Start Ordering
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="glass rounded-xl p-6 hover-lift">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-white font-bold text-lg mb-1">
                        Order #{order.id}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {new Date(order.createdAt).toLocaleDateString()} at{' '}
                        {new Date(order.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 mt-2 md:mt-0">
                      <span className={`badge ${
                        order.status === 'pending' ? 'bg-yellow-500' :
                        order.status === 'preparing' ? 'bg-blue-500' :
                        order.status === 'ready' ? 'bg-green-500' :
                        'bg-gray-500'
                      } text-white`}>
                        {order.status}
                      </span>
                      <span className="text-orange-400 font-bold text-xl">
                        ${order.total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center gap-3 text-gray-300 text-sm">
                        <span className="text-orange-400">{item.quantity}x</span>
                        <span>{item.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <button
                      className="flex-1 bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <i className="fas fa-redo mr-2"></i>
                      Reorder
                    </button>
                    <button
                      className="flex-1 bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <i className="fas fa-eye mr-2"></i>
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ==================== ORDERS PAGE ====================
const OrdersPage = () => {
  const { user, orders, setShowAuthModal } = useApp();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center glass-dark p-12 rounded-2xl max-w-md animate-fade-in-up">
          <i className="fas fa-lock text-6xl text-orange-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-white mb-4">
            Sign In Required
          </h2>
          <p className="text-gray-300 mb-6">
            Please sign in to view your orders
          </p>
          <button
            onClick={() => setShowAuthModal(true)}
            className="btn-primary"
          >
            <i className="fas fa-sign-in-alt mr-2"></i>
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 pt-24 pb-32">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-4xl font-bold text-white mb-2">
            My Orders
          </h1>
          <p className="text-gray-400">
            Track and manage your orders
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="glass-dark rounded-2xl p-12 text-center animate-fade-in-up">
            <i className="fas fa-receipt text-6xl text-gray-600 mb-4"></i>
            <h2 className="text-2xl font-bold text-white mb-2">
              No orders yet
            </h2>
            <p className="text-gray-400 mb-6">
              Start your culinary journey today!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, index) => (
              <div 
                key={order.id} 
                className="glass-dark rounded-2xl p-6 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Order #{order.id}
                    </h3>
                    <p className="text-gray-400">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className="text-gray-400">
                      {new Date(order.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                  <span className={`badge text-lg px-4 py-2 ${
                    order.status === 'pending' ? 'bg-yellow-500' :
                    order.status === 'preparing' ? 'bg-blue-500' :
                    order.status === 'ready' ? 'bg-green-500' :
                    'bg-gray-500'
                  } text-white`}>
                    {order.status.toUpperCase()}
                  </span>
                </div>

                <div className="glass rounded-xl p-4 mb-6">
                  <h4 className="text-white font-semibold mb-3">Order Items</h4>
                  <div className="space-y-2">
                    {order.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <p className="text-white font-medium">{item.name}</p>
                            <p className="text-gray-400 text-sm">Qty: {item.quantity}</p>
                          </div>
                        </div>
                        <span className="text-orange-400 font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass rounded-xl p-4 mb-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-white font-semibold mb-2">Delivery Details</h4>
                      <p className="text-gray-300 capitalize">
                        <i className={`fas ${order.orderType === 'delivery' ? 'fa-truck' : 'fa-store'} mr-2 text-orange-400`}></i>
                        {order.orderType}
                      </p>
                      {order.orderType === 'delivery' && order.address && (
                        <p className="text-gray-400 text-sm mt-1">
                          {order.address}, {order.city}, {order.state} {order.zip}
                        </p>
                      )}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">Order Summary</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between text-gray-300">
                          <span>Subtotal</span>
                          <span>${order.subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                          <span>Tax</span>
                          <span>${order.tax.toFixed(2)}</span>
                        </div>
                        {order.deliveryFee > 0 && (
                          <div className="flex justify-between text-gray-300">
                            <span>Delivery</span>
                            <span>${order.deliveryFee.toFixed(2)}</span>
                          </div>
                        )}
                        {order.tip > 0 && (
                          <div className="flex justify-between text-gray-300">
                            <span>Tip</span>
                            <span>${order.tip.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-white font-bold text-lg pt-1 border-t border-gray-700">
                          <span>Total</span>
                          <span className="text-orange-400">${order.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 btn-secondary">
                    <i className="fas fa-redo mr-2"></i>
                    Reorder
                  </button>
                  <button className="flex-1 btn-secondary">
                    <i className="fas fa-headset mr-2"></i>
                    Get Help
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== GALLERY SECTION ====================
const GallerySection = () => {
  const [ref, isVisible] = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState('all');

  const galleryImages = [
    { url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600', category: 'food' },
    { url: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600', category: 'drinks' },
    { url: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600', category: 'food' },
    { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600', category: 'ambiance' },
    { url: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600', category: 'food' },
    { url: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600', category: 'drinks' },
    { url: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600', category: 'food' },
    { url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600', category: 'food' }
  ];

  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  return (
    <section className="relative py-20 md:py-32 px-4" id="gallery-section">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Gallery
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            A feast for your eyes
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {['all', 'food', 'drinks', 'ambiance'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                    : 'glass text-gray-300 hover:text-white'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className={`break-inside-avoid ${isVisible ? 'animate-fade-in-up' : 'opacity-0'} hover-lift cursor-pointer`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <img
                src={image.url}
                alt={`Gallery ${index + 1}`}
                className="w-full rounded-xl"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== TESTIMONIALS SECTION ====================
const TestimonialsSection = () => {
  const [ref, isVisible] = useScrollReveal();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      text: 'Best shakshouka in SLC! The flavors are incredible and the presentation is Instagram-worthy. Highly recommend!',
      date: '2 weeks ago'
    },
    {
      name: 'Michael Chen',
      rating: 5,
      text: 'Amazing salmon scramble and the staff is so friendly! The atmosphere is perfect for a relaxing brunch.',
      date: '1 month ago'
    },
    {
      name: 'Emma Rodriguez',
      rating: 5,
      text: 'Love their gluten-free options - finally a brunch spot that caters to everyone. The banana French toast is to die for!',
      date: '3 weeks ago'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative py-20 md:py-32 px-4" id="testimonials-section">
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className={`text-center mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            What People Say
          </h2>
          <p className="text-xl text-gray-300">
            Hear from our happy customers
          </p>
        </div>

        <div className={`relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          <div className="glass-dark rounded-2xl p-12">
            <div className="flex justify-center mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <i key={i} className="fas fa-star text-yellow-400 text-2xl mx-1"></i>
              ))}
            </div>

            <p className="text-gray-300 text-xl text-center mb-8 font-accent italic">
              "{testimonials[currentIndex].text}"
            </p>

            <div className="text-center">
              <p className="text-white font-bold text-lg">
                {testimonials[currentIndex].name}
              </p>
              <p className="text-gray-400 text-sm">
                {testimonials[currentIndex].date}
              </p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 glass rounded-full text-white hover:scale-110 transition-transform"
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 glass rounded-full text-white hover:scale-110 transition-transform"
          >
            <i className="fas fa-chevron-right"></i>
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-orange-500 w-8'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.yelp.com/biz/early-owl-salt-lake-city"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors"
          >
            <i className="fab fa-yelp text-2xl"></i>
            See all reviews on Yelp
          </a>
        </div>
      </div>
    </section>
  );
};

// Component continues in next part...
