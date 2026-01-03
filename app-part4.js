// ==================== CHECKOUT PAGE ====================
const CheckoutPage = () => {
  const { cart, getCartTotal, calculateTax, user, setShowAuthModal, placeOrder, setCurrentPage } = useApp();
  const [step, setStep] = useState(1);
  const [orderDetails, setOrderDetails] = useState({
    orderType: 'delivery',
    address: '',
    city: 'Salt Lake City',
    state: 'UT',
    zip: '',
    date: '',
    time: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
    tip: 0.15,
    customTip: '',
    notes: ''
  });
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const subtotal = getCartTotal();
  const tax = calculateTax(subtotal);
  const deliveryFee = orderDetails.orderType === 'delivery' ? 3.99 : 0;
  const tipAmount = orderDetails.tip === 'custom' 
    ? parseFloat(orderDetails.customTip || 0) 
    : subtotal * orderDetails.tip;
  const total = subtotal + tax + deliveryFee + tipAmount;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center glass-dark p-12 rounded-2xl max-w-md">
          <i className="fas fa-lock text-6xl text-orange-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-white mb-4">
            Sign In Required
          </h2>
          <p className="text-gray-300 mb-6">
            Please sign in to continue with checkout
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

  if (cart.length === 0 && !orderConfirmation) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center glass-dark p-12 rounded-2xl max-w-md">
          <i className="fas fa-shopping-cart text-6xl text-gray-600 mb-4"></i>
          <h2 className="text-2xl font-bold text-white mb-4">
            Your cart is empty
          </h2>
          <p className="text-gray-300 mb-6">
            Add some delicious items to get started!
          </p>
          <button
            onClick={() => setCurrentPage('menu')}
            className="btn-primary"
          >
            <i className="fas fa-utensils mr-2"></i>
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    const order = placeOrder({
      ...orderDetails,
      deliveryFee,
      tip: tipAmount,
      user: user.email
    });
    setOrderConfirmation(order);
    setStep(4);
  };

  if (orderConfirmation) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-20">
        <div className="text-center glass-dark p-12 rounded-2xl max-w-2xl animate-fade-in-up">
          <div className="mb-6">
            <div className="inline-block bg-green-500 text-white rounded-full w-20 h-20 flex items-center justify-center text-4xl mb-4">
              <i className="fas fa-check"></i>
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Order Confirmed!
            </h2>
            <p className="text-gray-300">
              Thank you for your order
            </p>
          </div>

          <div className="glass rounded-xl p-6 mb-6 text-left">
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Order Number</span>
              <span className="text-white font-bold">{orderConfirmation.id}</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Total Amount</span>
              <span className="text-orange-400 font-bold text-2xl">
                ${orderConfirmation.total.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-400">Estimated Time</span>
              <span className="text-white font-medium">
                {orderDetails.orderType === 'delivery' ? '30-40 minutes' : '15-20 minutes'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Order Type</span>
              <span className="text-white font-medium capitalize">
                {orderDetails.orderType}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCurrentPage('orders')}
              className="btn-primary"
            >
              <i className="fas fa-receipt mr-2"></i>
              Track Order
            </button>
            <button
              onClick={() => setCurrentPage('home')}
              className="btn-secondary"
            >
              <i className="fas fa-home mr-2"></i>
              Back to Home
            </button>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <button className="text-gray-400 hover:text-white transition-colors">
              <i className="fab fa-instagram text-2xl"></i>
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <i className="fab fa-facebook text-2xl"></i>
            </button>
            <button className="text-gray-400 hover:text-white transition-colors">
              <i className="fas fa-share-alt text-2xl"></i>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 pt-24 pb-32">
      <div className="max-w-6xl mx-auto">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div className={`flex items-center justify-center w-12 h-12 rounded-full font-bold ${
                step >= s
                  ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                  : 'bg-gray-700 text-gray-400'
              }`}>
                {s}
              </div>
              {s < 3 && (
                <div className={`w-16 h-1 mx-2 ${
                  step > s ? 'bg-gradient-to-r from-orange-500 to-yellow-500' : 'bg-gray-700'
                }`}></div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Step 1: Delivery or Pickup */}
            {step === 1 && (
              <div className="glass-dark rounded-2xl p-8 animate-fade-in-up">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Delivery or Pickup?
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <button
                    onClick={() => setOrderDetails({...orderDetails, orderType: 'delivery'})}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      orderDetails.orderType === 'delivery'
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <i className="fas fa-truck text-4xl text-orange-400 mb-3"></i>
                    <h3 className="text-white font-bold text-lg mb-2">Delivery</h3>
                    <p className="text-gray-400 text-sm">30-40 minutes • $3.99 fee</p>
                  </button>

                  <button
                    onClick={() => setOrderDetails({...orderDetails, orderType: 'pickup'})}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      orderDetails.orderType === 'pickup'
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <i className="fas fa-store text-4xl text-orange-400 mb-3"></i>
                    <h3 className="text-white font-bold text-lg mb-2">Pickup</h3>
                    <p className="text-gray-400 text-sm">15-20 minutes • No fee</p>
                  </button>
                </div>

                {orderDetails.orderType === 'delivery' && (
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-gray-300 mb-2">Street Address</label>
                      <input
                        type="text"
                        value={orderDetails.address}
                        onChange={(e) => setOrderDetails({...orderDetails, address: e.target.value})}
                        className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                        placeholder="123 Main St"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2">
                        <label className="block text-gray-300 mb-2">City</label>
                        <input
                          type="text"
                          value={orderDetails.city}
                          onChange={(e) => setOrderDetails({...orderDetails, city: e.target.value})}
                          className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 mb-2">ZIP</label>
                        <input
                          type="text"
                          value={orderDetails.zip}
                          onChange={(e) => setOrderDetails({...orderDetails, zip: e.target.value})}
                          className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                          placeholder="84111"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {orderDetails.orderType === 'pickup' && (
                  <div className="glass rounded-xl p-4 mb-6">
                    <h4 className="text-white font-semibold mb-2">Pickup Location</h4>
                    <p className="text-gray-300">
                      <i className="fas fa-map-marker-alt mr-2 text-orange-400"></i>
                      155 E 900 S, Salt Lake City, UT 84111
                    </p>
                    <p className="text-gray-400 text-sm mt-2">
                      <i className="fas fa-phone mr-2"></i>
                      (385) 295-4371
                    </p>
                  </div>
                )}

                <button
                  onClick={() => setStep(2)}
                  disabled={orderDetails.orderType === 'delivery' && (!orderDetails.address || !orderDetails.zip)}
                  className="w-full btn-primary"
                >
                  Continue
                  <i className="fas fa-arrow-right ml-2"></i>
                </button>
              </div>
            )}

            {/* Step 2: Time Selection */}
            {step === 2 && (
              <div className="glass-dark rounded-2xl p-8 animate-fade-in-up">
                <h2 className="text-2xl font-bold text-white mb-6">
                  When do you want it?
                </h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-gray-300 mb-2">Date</label>
                    <input
                      type="date"
                      value={orderDetails.date}
                      onChange={(e) => setOrderDetails({...orderDetails, date: e.target.value})}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">Time</label>
                    <select
                      value={orderDetails.time}
                      onChange={(e) => setOrderDetails({...orderDetails, time: e.target.value})}
                      className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                    >
                      <option value="">Select a time</option>
                      <option value="asap">ASAP (20-25 min)</option>
                      <option value="08:00">8:00 AM</option>
                      <option value="08:30">8:30 AM</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="09:30">9:30 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="10:30">10:30 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="11:30">11:30 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="12:30">12:30 PM</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="13:30">1:30 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="14:30">2:30 PM</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2">Special Instructions (Optional)</label>
                    <textarea
                      value={orderDetails.notes}
                      onChange={(e) => setOrderDetails({...orderDetails, notes: e.target.value})}
                      className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                      rows="3"
                      placeholder="Ring doorbell, leave at door, etc."
                    ></textarea>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 btn-secondary"
                  >
                    <i className="fas fa-arrow-left mr-2"></i>
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!orderDetails.date || !orderDetails.time}
                    className="flex-1 btn-primary"
                  >
                    Continue
                    <i className="fas fa-arrow-right ml-2"></i>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="glass-dark rounded-2xl p-8 animate-fade-in-up">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Payment Details
                </h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-gray-300 mb-2">Card Number</label>
                    <input
                      type="text"
                      value={orderDetails.cardNumber}
                      onChange={(e) => setOrderDetails({...orderDetails, cardNumber: e.target.value})}
                      className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        value={orderDetails.cardExpiry}
                        onChange={(e) => setOrderDetails({...orderDetails, cardExpiry: e.target.value})}
                        className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                        placeholder="MM/YY"
                        maxLength="5"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2">CVC</label>
                      <input
                        type="text"
                        value={orderDetails.cardCVC}
                        onChange={(e) => setOrderDetails({...orderDetails, cardCVC: e.target.value})}
                        className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none"
                        placeholder="123"
                        maxLength="4"
                      />
                    </div>
                  </div>

                  {/* Tip Selection */}
                  <div>
                    <label className="block text-gray-300 mb-2">Add a tip</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[0.15, 0.18, 0.20].map((tip) => (
                        <button
                          key={tip}
                          onClick={() => setOrderDetails({...orderDetails, tip, customTip: ''})}
                          className={`py-2 rounded-lg font-medium transition-colors ${
                            orderDetails.tip === tip && orderDetails.tip !== 'custom'
                              ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                              : 'bg-gray-800 text-gray-300 hover:text-white'
                          }`}
                        >
                          {(tip * 100).toFixed(0)}%
                        </button>
                      ))}
                      <button
                        onClick={() => setOrderDetails({...orderDetails, tip: 'custom'})}
                        className={`py-2 rounded-lg font-medium transition-colors ${
                          orderDetails.tip === 'custom'
                            ? 'bg-gradient-to-r from-orange-500 to-yellow-500 text-white'
                            : 'bg-gray-800 text-gray-300 hover:text-white'
                        }`}
                      >
                        Custom
                      </button>
                    </div>
                    {orderDetails.tip === 'custom' && (
                      <input
                        type="number"
                        value={orderDetails.customTip}
                        onChange={(e) => setOrderDetails({...orderDetails, customTip: e.target.value})}
                        className="w-full bg-gray-800 text-white rounded-lg p-3 border border-gray-700 focus:border-orange-500 focus:outline-none mt-2"
                        placeholder="Enter custom tip amount"
                        step="0.01"
                        min="0"
                      />
                    )}
                  </div>
                </div>

                <div className="glass rounded-xl p-4 mb-6">
                  <p className="text-gray-400 text-sm">
                    <i className="fas fa-lock mr-2 text-green-400"></i>
                    Your payment information is secure and encrypted
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 btn-secondary"
                  >
                    <i className="fas fa-arrow-left mr-2"></i>
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={!orderDetails.cardNumber || !orderDetails.cardExpiry || !orderDetails.cardCVC}
                    className="flex-1 btn-primary animate-pulse-glow"
                  >
                    <i className="fas fa-lock mr-2"></i>
                    Place Order ${total.toFixed(2)}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-dark rounded-2xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-4">
                Order Summary
              </h3>

              <div className="space-y-3 mb-6">
                {cart.map((item, index) => (
                  <div key={index} className="flex gap-3 pb-3 border-b border-gray-700">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="text-white text-sm font-medium">{item.name}</h4>
                      <p className="text-gray-400 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-orange-400 font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pb-4 border-b border-gray-700">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Tax (8.35%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {deliveryFee > 0 && (
                  <div className="flex justify-between text-gray-300">
                    <span>Delivery Fee</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                {tipAmount > 0 && (
                  <div className="flex justify-between text-gray-300">
                    <span>Tip</span>
                    <span>${tipAmount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between text-white text-xl font-bold mt-4">
                <span>Total</span>
                <span className="text-orange-400">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Component continues in next part...
