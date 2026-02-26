import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

export default function Home() {
  // Show only 4 featured products on the homepage
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section
        className="text-white py-24 sm:py-36 px-6 text-center relative overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
        }}
      >
        {/* Dark overlay so text stays readable over the photo */}
        <div className="absolute inset-0 bg-forest-900 opacity-60" />

        {/* Content sits above the overlay */}
        <div className="relative z-10">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-black mb-4 tracking-tight drop-shadow-lg">Elevate Your Game</h1>
          <p className="text-lg sm:text-xl text-forest-200 mb-8 max-w-xl mx-auto drop-shadow">
            Premium golf equipment for every level of player. Drivers, irons, putters &amp; more.
          </p>
          <Link
            to="/shop"
            className="bg-sand-500 hover:bg-sand-400 text-bark font-bold px-10 py-3 rounded-full text-lg transition-colors shadow-lg"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl font-bold text-bark mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/shop"
            className="text-forest-600 font-semibold hover:text-sand-600 transition-colors text-lg"
          >
            View all products →
          </Link>
        </div>
      </section>

      {/* Category highlights */}
      <section className="bg-forest-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl font-bold text-bark mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {['Drivers', 'Irons', 'Putters', 'Balls', 'Wedges', 'Footwear', 'Bags', 'Fairway Woods'].map(
              (cat) => (
                <Link
                  key={cat}
                  to={`/shop?category=${cat}`}
                  className="bg-white border border-sand-300 rounded-xl p-4 text-center font-semibold text-forest-600 hover:bg-sand-300 hover:border-sand-500 transition-colors"
                >
                  {cat}
                </Link>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
