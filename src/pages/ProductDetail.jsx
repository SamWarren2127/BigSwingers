import { useParams, Link } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="text-center py-24">
        <p className="text-gray-400 text-xl">Product not found.</p>
        <Link to="/shop" className="text-forest-600 hover:text-sand-600 transition-colors mt-4 block">
          ← Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
      <Link to="/shop" className="text-forest-600 hover:text-sand-600 transition-colors text-sm mb-8 inline-block">
        ← Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-2xl shadow-md object-cover border border-sand-300"
        />

        {/* Details */}
        <div className="flex flex-col justify-center">
          <span className="text-sm font-semibold text-sand-600 uppercase tracking-wider mb-2">
            {product.category} · {product.brand}
          </span>
          <h1 className="font-heading text-4xl font-black text-bark mb-4">{product.name}</h1>
          <p className="text-gray-500 leading-relaxed mb-6">{product.description}</p>

          <div className="flex items-center gap-6">
            <span className="text-3xl font-bold text-forest-600">
              ${product.price.toFixed(2)}
            </span>
            {product.inStock ? (
              <button
                onClick={() => addToCart(product)}
                className="bg-forest-600 hover:bg-forest-500 text-white font-semibold px-8 py-3 rounded-xl text-lg transition-colors"
              >
                Add to Cart
              </button>
            ) : (
              <span className="text-red-400 font-semibold text-lg">Out of Stock</span>
            )}
          </div>

          {product.inStock && (
            <p className="text-forest-500 text-sm mt-3">✓ In stock — ready to ship</p>
          )}
        </div>
      </div>
    </div>
  );
}
