import React, { useState, useRef } from 'react';
import './../styles/App.css';

const PRODUCTS = [
  { id: 1, name: 'Product 1' },
  { id: 2, name: 'Product 2' },
  { id: 3, name: 'Product 3' },
];

const App = () => {
  const [cart, setCart] = useState([]);
  const nextId = useRef(1);

  const addItem = (product) => {
    setCart((prev) => [...prev, { cartId: nextId.current++, name: product.name }]);
  };

  const removeItem = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  return (
    <div>
      {/* Do not remove the main div */}
      <div className="container">
        {PRODUCTS.map((product) => (
          <div className="item" key={product.id}>
            <span>{product.name}</span>
            <button onClick={() => addItem(product)}>Add Item</button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Cart</h2>
        {cart.length === 0 ? (
          <p>No items in the cart</p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.cartId}>
              <span>{item.name}</span>
              <button onClick={() => removeItem(item.cartId)}>Remove</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default App;