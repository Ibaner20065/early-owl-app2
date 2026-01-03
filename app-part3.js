// ==================== MENU SECTION ====================
const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [ref, isVisible] = useScrollReveal();

  const categories = [
    { id: 'all', label: 'All', icon: 'fa-th' },
    { id: 'brunchFavorites', label: 'Brunch Favorites', icon: 'fa-star' },
    { id: 'toasts', label: 'Toasts', icon: 'fa-bread-slice' },
    { id: 'salads', label: 'Salads', icon: 'fa-leaf' },
    { id: 'bowls', label: 'Bowls', icon: 'fa-bowl-food' },
    { id: 'drinks', label: 'Drinks', icon: 'fa-mug-hot' }
  ];

  const getFilteredItems = () => {
    if (activeCategory === 'all') {
      return allMenuItems;
    }
    return allMenuItems.filter(item => item.category === activeCategory);
  };

  return (
    <section className="relative py-20 md:py-32 px-4" id="menu-section">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={ref} className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Menu
          </h2>
          <p className="text-xl text-gray-300">
            Crafted with love, served with style
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-lg scale-105'
                  : 'glass text-gray-300 hover:text-white hover:scale-105'
              }`}
            >
              <i className={`fas ${category.icon} mr-2`}></i>
              {category.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {getFilteredItems().map((item, index) => (
            <MenuItemCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== CART MODAL ====================
const CartModal = () => {
  const { cart, updateCartItemQuantity, removeFromCart, getCartTotal, calculateTax, showCartModal, setShowCartModal, setCurrentPage } = useApp();
  const [deliveryFee] = useState(3.99);

  if (!showCartModal) return null;

  const subtotal = getCartTotal();
  const tax = calculateTax(subtotal);
  const total = subtotal + tax + (cart.length > 0 ? deliveryFee : 0);

  const handleCheckout = () => {
    setShowCartModal(false);
    setCurrentPage('checkout');
  };

  return (
    <div className="modal-backdrop" onClick={() => setShowCartModal(false)}>
      <div 
        className="glass-dark rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">
            <i className="fas fa-shopping-cart mr-3 text-orange-400"></i>
            Your Cart
          </h2>
          <button
            onClick={() => setShowCartModal(false)}
            className="w-10 h-10 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition-colors"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <i className="fas fa-shopping-cart text-6xl text-gray-600 mb-4"></i>
              <p className="text-gray-400 text-lg">Your cart is empty</p>
              <button
                onClick={() => {
                  setShowCartModal(false);
                  setCurrentPage('menu');
                }}
                className="btn-primary mt-6"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item, index) => (
                <div key={index} className="glass rounded-xl p-4 flex gap-4">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-1">
                      {item.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-2">
                      ${item.price.toFixed(2)} each
                    </p>
                    {item.customizations && item.customizations.length > 0 && (
                      <p className="text-gray-500 text-xs mb-2">
                        {item.customizations.join(', ')}
                      </p>
                    )}
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateCartItemQuantity(index, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-gray-700 text-white hover:bg-gray-600 transition-colors text-sm"
                      >
                        <i className="fas fa-minus"></i>
                      </button>
                      <span className="text-white font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartItemQuantity(index, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-gray-700 text-white hover:bg-gray-600 transition-colors text-sm"
                      >
                        <i className="fas fa-plus"></i>
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                    <span className="text-orange-400 font-bold text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="border-t border-gray-700 p-6">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Tax (8.35%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-300">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-white text-xl font-bold pt-2 border-t border-gray-700">
                <span>Total</span>
                <span className="text-orange-400">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full btn-primary animate-pulse-glow"
            >
              <i className="fas fa-lock mr-2"></i>
              Proceed to Checkout
            </button>

            <button
              onClick={() => setShowCartModal(false)}
              className="w-full mt-3 btn-secondary"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== AUTH MODAL ====================
const AuthModal = () => {
  const { showAuthModal, setShowAuthModal, login, signup } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (!showAuthModal) return null;

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin) {
      if (!formData.name) {
        newErrors.name = 'Name is required';
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await signup(formData.email, formData.password, formData.name);
      }
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error for this field
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  return (
    <div className="modal-backdrop" onClick={() => setShowAuthModal(false)}>
      <div 
        className="glass-dark rounded-2xl max-w-md w-full p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            {isLogin ? 'Sign In' : 'Create Account'}
          </h2>
          <button
            onClick={() => setShowAuthModal(false)}
            className="w-10 h-10 rounded-full bg-gray-800 text-white hover:bg-gray-700 transition-colors"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => {
              setIsLogin(true);
              setErrors({});
            }}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              isLogin
                ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => {
              setIsLogin(false);
              setErrors({});
            }}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              !isLogin
                ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-gray-300 mb-2 text-sm">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-gray-800 text-white rounded-lg p-3 border ${
                  errors.name ? 'border-red-500' : 'border-gray-700'
                } focus:border-orange-500 focus:outline-none transition-colors`}
                placeholder="John Doe"
              />
              {errors.name && (
                <p className="text-red-400 text-sm mt-1">{errors.name}</p>
              )}
            </div>
          )}

          <div>
            <label className="block text-gray-300 mb-2 text-sm">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full bg-gray-800 text-white rounded-lg p-3 border ${
                errors.email ? 'border-red-500' : 'border-gray-700'
              } focus:border-orange-500 focus:outline-none transition-colors`}
              placeholder="your@email.com"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-2 text-sm">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full bg-gray-800 text-white rounded-lg p-3 border ${
                errors.password ? 'border-red-500' : 'border-gray-700'
              } focus:border-orange-500 focus:outline-none transition-colors`}
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-red-400 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {!isLogin && (
            <div>
              <label className="block text-gray-300 mb-2 text-sm">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full bg-gray-800 text-white rounded-lg p-3 border ${
                  errors.confirmPassword ? 'border-red-500' : 'border-gray-700'
                } focus:border-orange-500 focus:outline-none transition-colors`}
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          {errors.submit && (
            <p className="text-red-400 text-sm">{errors.submit}</p>
          )}

          {isLogin && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-300">
                <input
                  type="checkbox"
                  className="mr-2"
                />
                Remember me
              </label>
              <button
                type="button"
                className="text-orange-400 hover:text-orange-300 transition-colors"
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary"
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin mr-2"></i>
                Processing...
              </>
            ) : (
              <>
                <i className={`fas ${isLogin ? 'fa-sign-in-alt' : 'fa-user-plus'} mr-2`}></i>
                {isLogin ? 'Sign In' : 'Create Account'}
              </>
            )}
          </button>
        </form>

        {/* Social Login */}
        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-900 text-gray-400">
                Or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6">
            <button className="flex items-center justify-center gap-2 bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
              <i className="fab fa-google"></i>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-700 transition-colors">
              <i className="fab fa-facebook-f"></i>
              Facebook
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Component continues in next part...
