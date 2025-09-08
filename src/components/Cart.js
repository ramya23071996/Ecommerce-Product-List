import React from 'react';

function Cart({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="mt-4">
      <h4>🛒 Cart</h4>
      {cart.length === 0 ? <p>No items in cart.</p> : (
        <>
          <ul className="list-group">
            {cart.map((item, index) => (
              <li key={index} className="list-group-item">
                {item.name} - ₹{item.price}
              </li>
            ))}
          </ul>
          <p className="mt-2"><strong>Total:</strong> ₹{total}</p>
        </>
      )}
    </div>
  );
}

export default Cart;