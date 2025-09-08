import React from 'react';

function ProductCard({ product, addToCart }) {
  return (
    <div className="card p-3 mb-3">
      <h5>{product.name}</h5>
      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price}</p>
      <button className="btn btn-primary" onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;