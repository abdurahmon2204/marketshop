import { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    saveCart(updated);
  };

  const changeCount = (id, delta) => {
    const updated = cart.map((item) => {
      if (item.id === id) {
        const newCount = item.count + delta;
        return { ...item, count: newCount > 0 ? newCount : 1 };
      }
      return item;
    });
    saveCart(updated);
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + (item.price || 10) * item.count,
    0
  );

  if (!cart.length) return <h2 className="empty-cart">Cart is empty</h2>;

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>
      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />
          <div className="item-info">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="counter">
              <button onClick={() => changeCount(item.id, -1)}>-</button>
              <span>{item.count}</span>
              <button onClick={() => changeCount(item.id, 1)}>+</button>
            </div>
          </div>
          <div className="item-actions">
            <p className="price">${(item.price || 10) * item.count}</p>
            <button className="remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <div className="total">
        <h2>Total: ${totalPrice}</h2>
      </div>
    </div>
  );
}

export default Cart;
