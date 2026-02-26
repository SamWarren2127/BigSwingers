import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col border border-sand-300">
      {/* Product image */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </Link>

      <div className="p-4 flex flex-col flex-1">
        {/* Category badge */}
        <span className="text-xs font-semibold text-sand-600 uppercase tracking-wider">
          {product.category}
        </span>

        {/* Name */}
        <Link to={`/product/${product.id}`}>
          <h3 className="font-heading text-bark font-bold text-base mt-1 hover:text-forest-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Brand */}
        <p className="text-gray-400 text-sm">{product.brand}</p>

        {/* Price + CTA */}
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-forest-600 font-bold text-lg">
            ${product.price.toFixed(2)}
          </span>
          {product.inStock ? (
            <button
              onClick={() => addToCart(product)}
              className="bg-forest-600 hover:bg-forest-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Add to Cart
            </button>
          ) : (
            <span className="text-sm text-red-400 font-medium">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
}
