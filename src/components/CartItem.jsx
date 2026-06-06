import React from "react";

const CartItem = ({ item, updateQty }) => {
  return (
    <div className="cart-item">
      <h4>{item.title}</h4>

      <p>${item.price.toFixed(2)}</p>

      <p>Qty: {item.quantity}</p>

      <div className="cart-buttons">
        <button
          className="increase-btn"
          onClick={() => updateQty(item.id, item.quantity + 1)}
        >
          +
        </button>

        <button
          className="decrease-btn"
          onClick={() => updateQty(item.id, item.quantity - 1)}
        >
          -
        </button>

        <button className="remove-btn" onClick={() => updateQty(item.id, 0)}>
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
