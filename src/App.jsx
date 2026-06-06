import React, { useEffect, useState } from "react";
import "./index.css";

import ProductCard from "./components/ProductCard";
import CartItem from "./components/CartItem";
import { FaShoppingCart } from "react-icons/fa";

const App = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showCart, setShowCart] = useState(false);

  // Cart state
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Calculate total price
  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  // Calculate total cart items
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Fetch products from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        setProducts(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter products based on search
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  // Add product to cart
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Update quantity or remove item
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      setCart(cart.filter((item) => item.id !== productId));
    } else {
      setCart(
        cart.map((item) =>
          item.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    }
  };

  return (
    <div className="container">
      {/* Search and cart section */}
      <div className="top-bar">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div
          className="cart-icon"
          onClick={() => setShowCart(!showCart)}
        >
          <FaShoppingCart />

          {cartCount > 0 && (
            <span className="cart-badge">
              {cartCount}
            </span>
          )}
        </div>
      </div>

      <h2>Products</h2>

      {/* Product listing */}
      <div className="main-content">
        <div className="products-section">
          {loading ? (
            <p className="loading">Loading...</p>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  addToCart={addToCart}
                />
              ))}
            </div>
          )}
        </div>

        {/* Cart drawer */}
        <div
          className={`cart-drawer ${
            showCart ? "active" : ""
          }`}
        >
          <div className="cart-header">
            <h2>Cart</h2>

            <button
              onClick={() => setShowCart(false)}
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <p className="empty">
              Cart is empty
            </p>
          ) : (
            cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                updateQty={updateQuantity}
              />
            ))
          )}

          <h3 className="cart-total">
            Total: ${total.toFixed(2)}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default App;