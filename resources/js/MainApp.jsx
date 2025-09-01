import React from 'react';
import './MainApp.css';

function MainApp() {
  const products = [
    {
      id: 1,
      name: "yirgachefe Coffee Beans",
      amharicName: "የይርጋጨፊሽ ቡና",
      price: "249 ETB",
      image: "https://i.pinimg.com/1200x/f3/af/f0/f3aff0aef485688d121680225c767a4c.jpg",
      description: "Premium organic coffee beans from Jima region. Freshly harvested and sun-dried for optimal flavor.",
      rating: 4.8,
      origin: "yirgachefe, Oromia",
      category: "Food",
      seller: {
        name: "Ethio Coffee Farmers Coop",
        phone: "+251 911 234 567",
        rating: 4.9,
        itemsSold: 1247
      },
      stock: 50,
      reviews: [
        {
          customer: "ማርያም አለማየሁ",
          rating: 5,
          comment: "እጅግ ጥራት ያለው ቡና! እያለሁት ነው የምጠጣው ☕",
          date: "2024-01-15"
        },
        {
          customer: "John Smith",
          rating: 4,
          comment: "Great flavor and aroma. Will definitely buy again!",
          date: "2024-01-10"
        },
        {
          customer: "ሰለሞን ደምሴ",
          rating: 5,
          comment: "በጣም ጥራት ያለው እና አሮጌ የኢትዮጵያ ቡና ነው!",
          date: "2024-01-08"
        }
      ]
    },
    {
      id: 2,
      name: "tigray honey",
      amharicName: "የባህላዊ ሽቶ",
      price: "350 ETB",
      image: "https://i.pinimg.com/736x/47/38/40/473840c4df1b3a480929a556f753547d.jpg",
      description: "Pure Tigray honey, golden, organic, sweet, natural, healthy, traditional",
      rating: 4.5,
      origin: "tigray",
      category: "food",
      seller: {
        name: "freweyni baltina",
        phone: "+251 922 345 678",
        rating: 4.7,
        itemsSold: 892
      },
      stock: 25,
      reviews: [
        {
          customer: "አማን መኮንን",
          rating: 5,
          comment: "እጅግ ጥሩ ሽቶ! ሁሉም ይጠይቀኛል የት እንደገዛሁት",
          date: "2024-01-12"
        }
      ]
    },
    {
      id: 3,
      name: "Handwoven Shiti",
      amharicName: "ሺቲ",
      price: "899 ETB",
      image: "https://images.unsplash.com/photo-1591382386627-349b692688ff?w=400",
      description: "Traditional Ethiopian cotton fabric from Dire Dawa - perfect for cultural attire",
      rating: 4.7,
      origin: "Dire Dawa",
      category: "Clothing",
      seller: {
        name: "Habesha Textiles",
        phone: "+251 933 456 789",
        rating: 4.8,
        itemsSold: 1563
      },
      stock: 15,
      reviews: [
        {
          customer: "አማን መኮንን",
          rating: 5,
          comment: "እጅግ ጥሩ ሽቶ! ሁሉም ይጠይቀኛል የት እንደገዛሁት",
          date: "2024-01-12"
        }
      ]
    },
    // (You had multiple identical "etan" entries — I kept one below; you can duplicate if you need more)
    {
      id: 4,
      name: "Ethiopian Incense (Etan)",
      amharicName: "የወለ እንሾስ",
      price: "899 ETB",
      image: "https://i.pinimg.com/736x/d6/3e/a9/d63ea975cec4fa235dadaa121199aa1c.jpg",
      description: "Traditional Ethiopian incense from Wello, aromatic, spiritual, calming, cultural.",
      rating: 4.7,
      origin: "wello",
      category: "beauty",
      seller: {
        name: "Habesha perfume",
        phone: "+251 933 456 789",
        rating: 4.8,
        itemsSold: 153
      },
      stock: 15,
      reviews: [
        {
          customer: "አማን መኮንን",
          rating: 5,
          comment: "እጅግ ጥሩ ሽቶ! ሁሉም ይጠይቀኛል የት እንደገዛሁት",
          date: "2024-01-12"
        }
      ]
    }
  ];

  // Existing states (kept as you had them)
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [showAuthModal, setShowAuthModal] = React.useState(false);
  const [authMode, setAuthMode] = React.useState('login');
  const [user, setUser] = React.useState(null);
  const [quantity, setQuantity] = React.useState(1);

  // Forms (kept)
  const [loginForm, setLoginForm] = React.useState({ email: '', password: '' });
  const [buyerForm, setBuyerForm] = React.useState({ name: '', phone: '', email: '', address: '', photo: null });
  const [sellerForm, setSellerForm] = React.useState({ name: '', phone: '', email: '', address: '', businessName: '', tinNumber: '', products: '' });

  const categories = ['All', 'Food', 'Electronics', 'Clothing', 'Beverages', 'Beauty', 'Accessories', 'Kitchen'];
  const filteredProducts = selectedCategory === 'All' ? products : products.filter(p => p.category && p.category.toLowerCase() === selectedCategory.toLowerCase());

  // ---------- Cart system (ADDED) ----------
  const [cart, setCart] = React.useState([]);           // cart items
  const [showCartModal, setShowCartModal] = React.useState(false);

  // Parse prices like "12,999 ETB" or "249 ETB" -> number
  const parsePriceToNumber = (priceStr) => {
    if (!priceStr) return 0;
    const digits = priceStr.toString().replace(/[^0-9]/g, ''); // remove non-digits
    return parseInt(digits || '0', 10);
  };

  // Calculates total from price string and qty (keeps your calculateTotal API)
  const calculateTotal = (price, qty) => {
    const priceNumber = parsePriceToNumber(price);
    return (priceNumber * qty).toLocaleString() + ' ETB';
  };

  // Add product to cart
  const handleAddToCart = (product, qty = 1) => {
    if (!product) return;
    // prevent adding more than stock
    const existing = cart.find(c => c.id === product.id);
    const existingQty = existing ? existing.qty : 0;
    if (existingQty + qty > (product.stock || 9999)) {
      alert('Sorry, not enough stock available.');
      return;
    }

    setCart(prev => {
      const found = prev.find(i => i.id === product.id);
      if (found) {
        return prev.map(i => i.id === product.id ? {...i, qty: i.qty + qty} : i);
      } else {
        return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, seller: product.seller, qty }];
      }
    });

    // open cart to show user the updated cart
    setShowCartModal(true);
    // optionally close product modal
    setSelectedProduct(null);
    setQuantity(1);
  };

  // Update quantity in cart
  const updateCartQty = (productId, newQty) => {
    if (newQty < 1) return;
    setCart(prev => prev.map(i => i.id === productId ? {...i, qty: newQty} : i));
  };

  // Remove from cart
  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(i => i.id !== productId));
  };

  // Clear cart (checkout simulation)
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty.');
      return;
    }
    // In real app: go to checkout page / create order
    const itemsSummary = cart.map(i => `${i.name} x${i.qty}`).join('\n');
    alert(`Checkout\n\nItems:\n${itemsSummary}\n\nTotal: ${cartTotal.toLocaleString()} ETB\n\n(This demo clears the cart.)`);
    setCart([]);
    setShowCartModal(false);
  };

  // Cart totals & counts
  const cartItemCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + parsePriceToNumber(item.price) * item.qty, 0);

  // ---------- Existing auth handlers (kept) ----------
  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: 'Logged In User', type: 'buyer' });
    setShowAuthModal(false);
  };

  const handleBuyerSignup = (e) => {
    e.preventDefault();
    setUser({ name: buyerForm.name, type: 'buyer' });
    setShowAuthModal(false);
  };

  const handleSellerSignup = (e) => {
    e.preventDefault();
    setUser({ name: sellerForm.name, type: 'seller' });
    setShowAuthModal(false);
  };

  const handleLogout = () => setUser(null);
  const handleSignupChoice = (choice) => setAuthMode(choice);

  // ---------- Render ----------
  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <h1>🛒 የኢትዮጵያ የመስመር ላይ ሱቅ</h1>
          <p>Ethiopian Online Marketplace</p>
        </div>

        <nav className="auth-buttons">
          {/* CART BUTTON (always visible) */}
          <button className="cart-btn" onClick={() => setShowCartModal(true)}>
            🛒 Cart ({cartItemCount})
          </button>

          {user ? (
            <div className="user-menu">
              <span>👋 Welcome, {user.name}</span>
              {user.type === 'seller' && <button className="add-product-btn">➕ Add Product</button>}
              <button className="logout-btn" onClick={handleLogout}>🚪 Logout</button>
            </div>
          ) : (
            <>
              <button className="login-btn" onClick={() => { setShowAuthModal(true); setAuthMode('login'); }}>
                ግባ / Login
              </button>
              <button className="signup-btn" onClick={() => { setShowAuthModal(true); setAuthMode('signup-choose'); }}>
                ይመዝገቡ / Sign Up
              </button>
            </>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h2>🇪🇹 Discover Ethiopia's Best Products</h2>
          <p>ጥራት ያለው የኢትዮጵያ ምርቶች - From every region of Ethiopia</p>
          <button className="cta-button">ጨርሰህ ለማየት / Explore Now</button>
        </div>
      </section>

      {/* Category Filter */}
      <section className="categories-section">
        <h3>📦 ምድቦች / Categories</h3>
        <div className="categories-grid">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <h3>🛍️ የሚፈለጉ ምርቶች / Featured Products</h3>
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => { setSelectedProduct(product); setQuantity(1); }}
            >
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h4>{product.name}</h4>
                <p className="amharic-name">{product.amharicName}</p>
                <p className="origin">📍 {product.origin}</p>
                <p className="price">{product.price}</p>
                <div className="rating">⭐ {product.rating}</div>
                <span className="category-tag">{product.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Enhanced Product Modal (with Add to Cart) */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => { setSelectedProduct(null); setQuantity(1); }}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => { setSelectedProduct(null); setQuantity(1); }}>×</button>

            <div className="product-modal-grid">
              <div className="product-image-section">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
                <div className="product-badges">
                  <span className="stock-badge">📦 {selectedProduct.stock} in stock</span>
                  <span className="rating-badge">⭐ {selectedProduct.rating} ({selectedProduct.reviews?.length || 0} reviews)</span>
                </div>
              </div>

              <div className="product-details-section">
                <h2>{selectedProduct.name}</h2>
                <p className="amharic-name">{selectedProduct.amharicName}</p>
                <p className="origin">📍 From: {selectedProduct.origin}</p>
                <p className="category">📦 Category: {selectedProduct.category}</p>

                <div className="price-section">
                  <span className="price">{selectedProduct.price}</span>
                </div>

                <p className="description">{selectedProduct.description}</p>

                {/* Seller */}
                <div className="seller-info">
                  <h4>🏪 Seller Information</h4>
                  <div className="seller-details">
                    <span className="seller-name">{selectedProduct.seller?.name || "Unknown Seller"}</span>
                    <span className="seller-rating">⭐ {selectedProduct.seller?.rating || 4.5}/5</span>
                    <span className="seller-phone">📞 {selectedProduct.seller?.phone || "+251 900 000 000"}</span>
                    <span className="seller-sales">🛒 {selectedProduct.seller?.itemsSold || 100}+ items sold</span>
                  </div>
                </div>

                {/* Quantity Selector */}
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => setQuantity(q => Math.min(q + 1, selectedProduct.stock || 9999))}>+</button>
                  </div>
                  <span className="stock-info">{selectedProduct.stock} available</span>
                </div>

                {/* Total Price */}
                <div className="total-price">
                  Total: <span>{calculateTotal(selectedProduct.price, quantity)}</span>
                </div>

                {/* Action Buttons */}
                <div className="modal-actions">
                  <button className="add-to-cart" onClick={() => handleAddToCart(selectedProduct, quantity)}>🛒 Add to Cart ({quantity})</button>
                  <button className="buy-now" onClick={() => { handleAddToCart(selectedProduct, quantity); handleCheckout(); }}>⭐ Buy Now</button>
                </div>
              </div>

              {/* Customer Reviews Section */}
              <div className="reviews-section">
                <h4>✅ Customer Reviews ({selectedProduct.reviews?.length || 0})</h4>
                <div className="reviews-container">
                  {selectedProduct.reviews && selectedProduct.reviews.length > 0 ? (
                    selectedProduct.reviews.map((review, index) => (
                      <div key={index} className="review-card">
                        <div className="review-header">
                          <span className="customer-name">{review.customer}</span>
                          <span className="review-rating">⭐ {review.rating}/5</span>
                        </div>
                        <p className="review-comment">{review.comment}</p>
                        <span className="review-date">{review.date}</span>
                      </div>
                    ))
                  ) : (
                    <p className="no-reviews">No reviews yet. Be the first to review!</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART MODAL */}
      {showCartModal && (
        <div className="modal-overlay" onClick={() => setShowCartModal(false)}>
          <div className="modal-content cart-modal" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowCartModal(false)}>×</button>
            <h2>🛒 Your Cart ({cartItemCount})</h2>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty. Add products to see them here.</p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p className="cart-item-seller">Seller: {item.seller?.name || 'Unknown'}</p>
                        <p className="cart-item-price">{item.price}</p>
                        <div className="cart-qty-controls">
                          <button onClick={() => updateCartQty(item.id, Math.max(1, item.qty - 1))}>-</button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateCartQty(item.id, item.qty + 1)}>+</button>
                        </div>
                      </div>
                      <div className="cart-item-actions">
                        <button className="cart-remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="cart-subtotal">
                    <span>Subtotal:</span>
                    <span className="subtotal-value">{cartTotal.toLocaleString()} ETB</span>
                  </div>
                  <div className="cart-actions">
                    <button className="checkout-btn" onClick={handleCheckout}>✅ Checkout</button>
                    <button className="clear-cart-btn" onClick={() => setCart([])}>Clear Cart</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Auth Modal (kept unchanged) */}
      {showAuthModal && (
        <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="auth-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowAuthModal(false)}>×</button>

            {authMode === 'login' && (
              <div className="auth-form">
                <h2>🔐 ግባ / Login</h2>
                <form onSubmit={handleLogin}>
                  <div className="form-group">
                    <label>📧 Email:</label>
                    <input
                      type="email"
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>🔒 Password:</label>
                    <input
                      type="password"
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                      required
                    />
                  </div>
                  <button type="submit" className="auth-submit-btn">Login</button>
                </form>
                <p className="auth-switch">
                  Don't have an account? <span onClick={() => setAuthMode('signup-choose')}>Sign up now</span>
                </p>
              </div>
            )}

            {authMode === 'signup-choose' && (
              <div className="auth-form">
                <h2>👥 እንደ ማን መመዝገብ ይፈልጋሉ?</h2>
                <h3>Who would you like to sign up as?</h3>

                <div className="signup-choices">
                  <div className="choice-card" onClick={() => handleSignupChoice('signup-buyer')}>
                    <div className="choice-icon">🛒</div>
                    <h4>ገዢ / Buyer</h4>
                    <p>I want to shop and buy products</p>
                    <button className="choice-btn">Select Buyer</button>
                  </div>

                  <div className="choice-card" onClick={() => handleSignupChoice('signup-seller')}>
                    <div className="choice-icon">🏪</div>
                    <h4>ሻጭ / Seller</h4>
                    <p>I want to sell my products</p>
                    <button className="choice-btn">Select Seller</button>
                  </div>
                </div>

                <p className="auth-switch">
                  Already have an account? <span onClick={() => setAuthMode('login')}>Login here</span>
                </p>
              </div>
            )}

            {authMode === 'signup-buyer' && (
              <div className="auth-form">
                <div className="form-header">
                  <button className="back-btn" onClick={() => setAuthMode('signup-choose')}>← Back</button>
                  <h2>🛒 እገዛ እንደ ገዢ / Sign Up as Buyer</h2>
                </div>
                <form onSubmit={handleBuyerSignup}>
                  <div className="form-group">
                    <label>👤 Full Name:</label>
                    <input
                      type="text"
                      value={buyerForm.name}
                      onChange={(e) => setBuyerForm({...buyerForm, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>📞 Phone Number:</label>
                    <input
                      type="tel"
                      value={buyerForm.phone}
                      onChange={(e) => setBuyerForm({...buyerForm, phone: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>📧 Email:</label>
                    <input
                      type="email"
                      value={buyerForm.email}
                      onChange={(e) => setBuyerForm({...buyerForm, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>📍 Address:</label>
                    <input
                      type="text"
                      value={buyerForm.address}
                      onChange={(e) => setBuyerForm({...buyerForm, address: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>📸 Profile Photo:</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setBuyerForm({...buyerForm, photo: e.target.files[0]})}
                    />
                  </div>
                  <button type="submit" className="auth-submit-btn">Create Buyer Account</button>
                </form>
                <p className="auth-switch">
                  Want to sign up as seller instead? <span onClick={() => setAuthMode('signup-seller')}>Switch to Seller</span>
                </p>
              </div>
            )}

            {authMode === 'signup-seller' && (
              <div className="auth-form">
                <div className="form-header">
                  <button className="back-btn" onClick={() => setAuthMode('signup-choose')}>← Back</button>
                  <h2>🏪 እገዛ እንደ ሻጭ / Sign Up as Seller</h2>
                </div>
                <form onSubmit={handleSellerSignup}>
                  <div className="form-group">
                    <label>👤 Full Name:</label>
                    <input
                      type="text"
                      value={sellerForm.name}
                      onChange={(e) => setSellerForm({...sellerForm, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>📞 Phone Number:</label>
                    <input
                      type="tel"
                      value={sellerForm.phone}
                      onChange={(e) => setSellerForm({...sellerForm, phone: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>📧 Email:</label>
                    <input
                      type="email"
                      value={sellerForm.email}
                      onChange={(e) => setSellerForm({...sellerForm, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>🏢 Business Name:</label>
                    <input
                      type="text"
                      value={sellerForm.businessName}
                      onChange={(e) => setSellerForm({...sellerForm, businessName: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>📋 TIN Number:</label>
                    <input
                      type="text"
                      value={sellerForm.tinNumber}
                      onChange={(e) => setSellerForm({...sellerForm, tinNumber: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>📍 Business Address:</label>
                    <input
                      type="text"
                      value={sellerForm.address}
                      onChange={(e) => setSellerForm({...sellerForm, address: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>🛍️ Products You Sell:</label>
                    <textarea
                      value={sellerForm.products}
                      onChange={(e) => setSellerForm({...sellerForm, products: e.target.value})}
                      placeholder="List the types of products you want to sell..."
                      required
                    />
                  </div>
                  <button type="submit" className="auth-submit-btn">Create Seller Account</button>
                </form>
                <p className="auth-switch">
                  Want to sign up as buyer instead? <span onClick={() => setAuthMode('signup-buyer')}>Switch to Buyer</span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>🛒 ከኢትዮጵያ ሁሉ ክፍል - From every part of Ethiopia</p>
          <p>📍 Addis Ababa, Ethiopia | 📞 +251 911 234 567</p>
          <p>📧 info@ethiopiamarket.com | 🌐 www.ethiopiamarket.com</p>
          <p>&copy; 2024 Ethiopia Online Marketplace. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default MainApp;
