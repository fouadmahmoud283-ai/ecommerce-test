import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductCatalog from './pages/ProductCatalog'
import ProductCard from './components/ProductCard'

function App() {
  const handleAddToCart = (product) => {
    console.log('Added to cart:', product);
    // In a real app, this would update global state
  };

  const featuredProduct = {
    id: 999,
    name: "Featured: Premium Wireless Earbuds",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=200&fit=crop",
    description: "Experience crystal-clear audio with these premium wireless earbuds featuring active noise cancellation.",
    category: "Electronics",
    rating: 4.8,
    inStock: true
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="text-center py-8 bg-white shadow-sm">
        <div className="flex justify-center items-center gap-4 mb-4">
          <a href="https://vite.dev" target="_blank" className="inline-block">
            <img src={viteLogo} className="logo h-16 hover:drop-shadow-lg transition-all duration-300" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank" className="inline-block">
            <img src={reactLogo} className="logo react h-16 hover:drop-shadow-lg transition-all duration-300" alt="React logo" />
          </a>
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-6">E-Commerce Store</h1>

        {/* Featured product component */}
        <div className="flex justify-center my-8">
          <ProductCard 
            {...featuredProduct}
            onAddToCart={handleAddToCart}
          />
        </div>

        <p className="text-gray-600 text-sm max-w-2xl mx-auto">
          This is now a functional e-commerce application with product cards and catalog!
        </p>
      </div>

      {/* Product catalog page */}
      <ProductCatalog />
    </div>
  )
}

export default App
