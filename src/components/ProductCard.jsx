import React, { useState } from 'react';

const ProductCard = ({ 
  id,
  name, 
  price, 
  image, 
  description, 
  category,
  rating = 0,
  inStock = true,
  onAddToCart 
}) => {
  const [isLiked, setIsLiked] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({ id, name, price, quantity });
    }
  };

  const renderStars = () => {
    return Array.from({ length: 5 }, (_, index) => (
      <span 
        key={index} 
        className={`text-sm ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
      >
        ★
      </span>
    ));
  };

  return (
    <div className="w-80 bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200 m-4">
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
        <button 
          className={`absolute top-3 right-3 w-9 h-9 rounded-full border-none shadow-md transition-all duration-200 hover:scale-110 ${
            isLiked ? 'bg-red-100 text-red-500' : 'bg-white text-gray-600'
          }`}
          onClick={() => setIsLiked(!isLiked)}
        >
          ♡
        </button>
        {!inStock && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            Out of Stock
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="text-gray-500 text-xs uppercase tracking-wide mb-2">{category}</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2 leading-tight">{name}</h3>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">
            {renderStars()}
          </div>
          <span className="text-xs text-gray-500">({rating}/5)</span>
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">{description}</p>
        
        <div className="flex flex-col gap-3">
          <div className="flex items-center">
            <span className="text-xl font-bold text-gray-800">${price.toFixed(2)}</span>
          </div>
          
          {inStock && (
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-gray-300 rounded-md overflow-hidden">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-gray-100 hover:bg-gray-200 px-3 py-2 font-bold transition-colors duration-200"
                >
                  -
                </button>
                <span className="px-3 py-2 bg-white min-w-[40px] text-center font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-gray-100 hover:bg-gray-200 px-3 py-2 font-bold transition-colors duration-200"
                >
                  +
                </button>
              </div>
              <button 
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-md font-semibold transition-colors duration-200"
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;