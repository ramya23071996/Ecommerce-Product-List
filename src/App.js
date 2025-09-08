import React, { useState } from 'react';
import productsData from './data/products';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './styles.css';

function App() {
  const [category, setCategory] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [cart, setCart] = useState([]);

  const filteredProducts = productsData.filter(p =>
    (!category || p.category === category) &&
    (!maxPrice || p.price <= parseInt(maxPrice))
  );

  const addToCart = (product) => setCart([...cart, product]);

  return (
    <div className="container mt-4">
      <h2>🛍️ Product List</h2>
      <FilterBar
        category={category}
        setCategory={setCategory}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />
      <ProductList products={filteredProducts} addToCart={addToCart} />
      <Cart cart={cart} />
    </div>
  );
}

export default App;