/* Early Owl Cafe - Core Application Logic */

const { useState, useEffect, useRef, createContext, useContext } = React;

// ==================== CONTEXT ====================
const AppContext = createContext();

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

// ==================== MENU DATA ====================
const menuData = {
  brunchFavorites: [
    {
      id: 'avo-smash',
      name: 'Avo Smash',
      description: 'Creamy avocado, perfectly poached egg, mixed grains, feta cheese on toasted whole wheat',
      price: 16.00,
      category: 'brunchFavorites',
      image: 'https://images.unsplash.com/photo-1603046891726-36bfd957e2d7?w=600',
      badges: ['GF'],
      featured: false
    },
    {
      id: 'banana-french-toast',
      name: 'Banana French Toast',
      description: 'Fluffy whole wheat bread, caramelized banana, seasonal fruits, coconut flakes, roasted almond',
      price: 15.00,
      category: 'brunchFavorites',
      image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600',
      badges: ['V'],
      featured: true
    },
    {
      id: 'big-boy-brekkie',
      name: 'Big Boy Brekkie',
      description: 'Crispy smoked bacon, melted mozzarella, 2 farm-fresh eggs on toasted whole wheat',
      price: 16.00,
      category: 'brunchFavorites',
      image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600',
      badges: [],
      featured: false
    },
    {
      id: 'shakshouka',
      name: 'Shakshouka',
      description: 'Poached eggs in spiced tomato sauce, bell peppers, served with crusty bread',
      price: 16.00,
      category: 'brunchFavorites',
      image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600',
      badges: ['V', 'GF'],
      featured: false
    }
  ],
  toasts: [
    {
      id: 'banana-toast',
      name: 'Banana Toast',
      description: 'Whole wheat toast with creamy peanut butter, fresh banana, grapes, seasonal fruits, almond',
      price: 15.00,
      category: 'toasts',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600',
      badges: ['V', 'VG'],
      featured: false
    },
    {
      id: 'cheesy-sassy',
      name: 'Cheesy Sassy',
      description: 'Grilled toast with melted mozzarella, perfectly fried egg, cherry tomatoes, house salsa',
      price: 15.00,
      category: 'toasts',
      image: 'https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?w=600',
      badges: ['V'],
      featured: false
    }
  ],
  salads: [
    {
      id: 'caesar-salad',
      name: 'Caesar Salad',
      description: 'Crisp romaine, parmesan, croutons, classic Caesar dressing',
      price: 14.00,
      category: 'salads',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600',
      badges: ['V'],
      featured: false
    },
    {
      id: 'chicken-avocado',
      name: 'Chicken Avocado Salad',
      description: 'Grilled chicken, fresh avocado, mixed greens, cherry tomatoes, balsamic vinaigrette',
      price: 17.00,
      category: 'salads',
      image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=600',
      badges: ['GF'],
      featured: false
    }
  ],
  bowls: [
    {
      id: 'salmon-scramble',
      name: 'Salmon Scramble',
      description: 'Fluffy scrambled eggs with smoked salmon, cream cheese, chives, served with toast',
      price: 18.00,
      category: 'bowls',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600',
      badges: [],
      featured: true
    },
    {
      id: 'mini-pancakes',
      name: 'Mini Pancakes',
      description: 'Stack of fluffy mini pancakes, maple syrup, fresh berries, whipped cream',
      price: 12.00,
      category: 'bowls',
      image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=600',
      badges: ['V'],
      featured: false
    }
  ],
  drinks: [
    {
      id: 'berry-smoothie',
      name: 'Berry Smoothie',
      description: 'Blended strawberries, blueberries, banana, yogurt, topped with fresh berries',
      price: 8.00,
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600',
      badges: ['V', 'GF'],
      featured: true
    },
    {
      id: 'fresh-oj',
      name: 'Fresh Orange Juice',
      description: 'Freshly squeezed orange juice',
      price: 6.00,
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600',
      badges: ['VG', 'GF'],
      featured: false
    },
    {
      id: 'cappuccino',
      name: 'Cappuccino',
      description: 'Rich espresso with steamed milk and foam',
      price: 5.00,
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600',
      badges: ['V'],
      featured: false
    },
    {
      id: 'flat-white',
      name: 'Flat White',
      description: 'Smooth espresso with velvety microfoam',
      price: 5.50,
      category: 'drinks',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600',
      badges: ['V'],
      featured: false
    }
  ]
};

// Flatten all menu items
const allMenuItems = [
  ...menuData.brunchFavorites,
  ...menuData.toasts,
  ...menuData.salads,
  ...menuData.bowls,
  ...menuData.drinks
];

// ==================== APP PROVIDER ====================
const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [orders, setOrders] = useState([]);
  const [navHovered, setNavHovered] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('earlyOwlCart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to load cart:', e);
      }
    }

    const savedUser = localStorage.getItem('earlyOwlUser');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Failed to load user:', e);
      }
    }

    const savedOrders = localStorage.getItem('earlyOwlOrders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (e) {
        console.error('Failed to load orders:', e);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('earlyOwlCart', JSON.stringify(cart));
  }, [cart]);

  // Save user to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('earlyOwlUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('earlyOwlUser');
    }
  }, [user]);

  // Save orders to localStorage
  useEffect(() => {
    localStorage.setItem('earlyOwlOrders', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (item, quantity = 1, customizations = []) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(
        cartItem => cartItem.id === item.id && 
        JSON.stringify(cartItem.customizations) === JSON.stringify(customizations)
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { ...item, quantity, customizations }];
    });
  };

  const updateCartItemQuantity = (index, quantity) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    setCart(prevCart => {
      const newCart = [...prevCart];
      newCart[index].quantity = quantity;
      return newCart;
    });
  };

  const removeFromCart = (index) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const calculateTax = (subtotal) => {
    return subtotal * 0.0835; // Utah tax rate 8.35%
  };

  const login = (email, password) => {
    // Simulate login - in production, this would call Firebase Auth
    const mockUser = {
      id: Date.now(),
      email,
      name: email.split('@')[0],
      createdAt: new Date().toISOString()
    };
    setUser(mockUser);
    setShowAuthModal(false);
    return Promise.resolve(mockUser);
  };

  const signup = (email, password, name) => {
    // Simulate signup - in production, this would call Firebase Auth
    const mockUser = {
      id: Date.now(),
      email,
      name,
      createdAt: new Date().toISOString()
    };
    setUser(mockUser);
    setShowAuthModal(false);
    return Promise.resolve(mockUser);
  };

  const logout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const placeOrder = (orderDetails) => {
    const order = {
      id: `ORD-${Date.now()}`,
      ...orderDetails,
      items: [...cart],
      subtotal: getCartTotal(),
      tax: calculateTax(getCartTotal()),
      total: getCartTotal() + calculateTax(getCartTotal()) + (orderDetails.deliveryFee || 0) + (orderDetails.tip || 0),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setOrders(prevOrders => [order, ...prevOrders]);
    clearCart();
    return order;
  };

  const value = {
    currentPage,
    setCurrentPage,
    cart,
    addToCart,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    getCartCount,
    calculateTax,
    user,
    login,
    signup,
    logout,
    showAuthModal,
    setShowAuthModal,
    showCartModal,
    setShowCartModal,
    orders,
    placeOrder,
    navHovered,
    setNavHovered
  };

  return React.createElement(AppContext.Provider, { value }, children);
};

// ==================== NAVIGATION ====================
const Navigation = () => {
  const { currentPage, setCurrentPage, getCartCount, user, setShowAuthModal, setShowCartModal, navHovered, setNavHovered } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: 'fa-home' },
    { id: 'menu', label: 'Menu', icon: 'fa-utensils' },
    { id: 'cart', label: 'Cart', icon: 'fa-shopping-cart', badge: getCartCount() },
    { id: 'signin', label: user ? 'Account' : 'Sign In', icon: user ? 'fa-user' : 'fa-sign-in-alt' },
    { id: 'orders', label: 'Orders', icon: 'fa-receipt' }
  ];

  const handleNavClick = (itemId) => {
    if (itemId === 'cart') {
      setShowCartModal(true);
    } else if (itemId === 'signin' && !user) {
      setShowAuthModal(true);
    } else if (itemId === 'orders' && !user) {
      setShowAuthModal(true);
    } else {
      setCurrentPage(itemId);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav 
        className="fixed top-0 left-0 right-0 z-50 hidden md:block"
        onMouseEnter={() => setNavHovered(true)}
        onMouseLeave={() => setNavHovered(false)}
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  currentPage === item.id
                    ? 'glass scale-105 text-white'
                    : 'text-gray-300 hover:text-white'
                } hover:glass hover:scale-105 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500`}
              >
                <i className={`fas ${item.icon} mr-2`}></i>
                {item.label}
                {item.badge > 0 && (
                  <span className="cart-badge">{item.badge}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 md:hidden glass-dark">
        <div className="flex items-center justify-between px-4 py-3">
          <h1 className="text-xl font-bold text-white">Early Owl</h1>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white text-2xl focus-visible"
            aria-label="Toggle menu"
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
        
        {isMobileMenuOpen && (
          <div className="glass-dark border-t border-gray-700">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 flex items-center justify-between ${
                  currentPage === item.id ? 'bg-white/10 text-white' : 'text-gray-300'
                }`}
              >
                <span>
                  <i className={`fas ${item.icon} mr-3`}></i>
                  {item.label}
                </span>
                {item.badge > 0 && (
                  <span className="badge bg-orange-500 text-white">{item.badge}</span>
                )}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Bottom Mobile Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass-dark border-t border-gray-700">
        <div className="flex items-center justify-around py-2">
          {navItems.slice(0, 4).map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="relative flex flex-col items-center py-2 px-3 text-gray-300 hover:text-white transition-colors"
            >
              <i className={`fas ${item.icon} text-xl`}></i>
              <span className="text-xs mt-1">{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute top-0 right-0 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

// ==================== PARTICLES COMPONENT ====================
const Particles = () => {
  useEffect(() => {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDuration = `${10 + Math.random() * 20}s`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      container.appendChild(particle);
    }

    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return <div id="particles-container" className="absolute inset-0 overflow-hidden pointer-events-none"></div>;
};

// ==================== SCROLL REVEAL ====================
const useScrollReveal = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
};
