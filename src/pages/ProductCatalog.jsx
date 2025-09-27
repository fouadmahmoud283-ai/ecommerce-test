import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const ProductCatalog = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Sample product data (in real app, this would come from an API)
  const sampleProducts = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 99.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop",
      description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
      category: "Electronics",
      rating: 4.5,
      inStock: true
    },
    {
      id: 2,
      name: "Organic Cotton T-Shirt",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop",
      description: "Comfortable and sustainable organic cotton t-shirt in various colors.",
      category: "Clothing",
      rating: 4.2,
      inStock: true
    },
    {
      id: 3,
      name: "Smart Fitness Watch",
      price: 249.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop",
      description: "Track your fitness goals with this advanced smartwatch featuring GPS and heart rate monitoring.",
      category: "Electronics",
      rating: 4.7,
      inStock: false
    },
    {
      id: 4,
      name: "Ceramic Coffee Mug",
      price: 15.99,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=300&h=200&fit=crop",
      description: "Handcrafted ceramic mug perfect for your morning coffee or tea.",
      category: "Home",
      rating: 4.0,
      inStock: true
    },
    {
      id: 5,
      name: "Yoga Mat Pro",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
      description: "Premium non-slip yoga mat with alignment lines and carrying strap.",
      category: "Sports",
      rating: 4.6,
      inStock: true
    },
    {
      id: 6,
      name: "Leather Backpack",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop",
      description: "Stylish and durable leather backpack with multiple compartments for work and travel.",
      category: "Accessories",
      rating: 4.4,
      inStock: true
    }
  ];

  const categories = ['all', ...new Set(sampleProducts.map(product => product.category))];

  useEffect(() => {
    setProducts(sampleProducts);
    setFilteredProducts(sampleProducts);
  }, []);

  useEffect(() => {
    let filtered = products;
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
  }, [selectedCategory, searchTerm, products]);

  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      }
      return [...prevCart, product];
    });
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16 px-5 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-3">Product Catalog</h1>
          <p className="text-xl mb-8 opacity-90">Discover amazing products for every need</p>
          
          <div className="flex justify-center items-center gap-5 flex-wrap">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="py-3 px-5 border-none rounded-full w-80 text-base text-gray-800 shadow-lg focus:shadow-xl focus:outline-none transition-shadow duration-200"
              />
            </div>
            
            <button 
              className="bg-white/20 text-white border-2 border-white/30 py-2.5 px-5 rounded-full text-base cursor-pointer transition-all duration-300 hover:bg-white/30 hover:-translate-y-0.5 backdrop-blur-sm"
              onClick={() => setShowCart(!showCart)}
            >
              🛒 Cart ({getTotalItems()})
            </button>
          </div>
        </div>
      </header>

      <div className="bg-white py-5 mx-5 rounded-xl shadow-lg -mt-8 relative z-10 flex justify-between items-center flex-wrap gap-4 px-5">
        <div className="flex items-center gap-2.5">
          <label className="font-semibold text-gray-800">Category:</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="py-2 px-4 border border-gray-300 rounded-md text-sm bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>
        
        <div className="text-gray-600 text-sm">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      </div>

      {showCart && (
        <div className="fixed top-0 right-0 w-96 h-screen bg-white shadow-xl z-50 p-5 overflow-y-auto">
          <div className="flex justify-between items-center mb-5 pb-2.5 border-b border-gray-200">
            <h3 className="text-xl font-semibold">Shopping Cart</h3>
            <button 
              onClick={() => setShowCart(false)}
              className="bg-none border-none text-2xl cursor-pointer text-gray-600 hover:text-gray-800"
            >
              ×
            </button>
          </div>
          <div className="mb-5">
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Your cart is empty</p>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex justify-between py-2.5 border-b border-gray-100 last:border-b-0">
                  <span className="text-sm">{item.name}</span>
                  <span className="text-sm font-medium">{item.quantity}x ${item.price}</span>
                </div>
              ))
            )}
          </div>
          {cart.length > 0 && (
            <div className="p-4 bg-gray-50 rounded-lg text-center text-lg font-semibold">
              Total: ${getTotalPrice().toFixed(2)}
            </div>
          )}
        </div>
      )}

      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 py-10 px-5 max-w-7xl mx-auto">
        {filteredProducts.map(product => (
          <ProductCard
            key={product.id}
            {...product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </main>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16 px-5 text-gray-600">
          <h3 className="text-2xl mb-2.5 text-gray-800">No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default ProductCatalog;