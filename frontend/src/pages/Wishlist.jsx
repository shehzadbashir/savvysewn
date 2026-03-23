import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';

const Wishlist = () => {
  const { items, removeFromWishlist } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addToCart);

  const handleMoveToCart = (product) => {
    addToCart(product.id, 1);
    removeFromWishlist(product.id);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-16 h-16 text-gray-400" />
          </div>
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">
            Your wishlist is empty
          </h2>
          <p className="text-gray-600 mb-8">
            Save items you love by clicking the heart icon on any product. They'll appear here so you can buy them later.
          </p>
          <Link to="/shop" className="btn-primary inline-flex items-center space-x-2">
            <span>Start Shopping</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-display font-bold text-gray-900 mb-8">
          My Wishlist ({items.length})
        </h1>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-200">
            {items.map((product) => (
              <div key={product.id} className="p-6 flex gap-6">
                <Link to={`/product/${product.slug}`} className="flex-shrink-0">
                  <img
                    src={product.images[0]?.src}
                    alt={product.name}
                    className="w-32 h-40 object-cover rounded-lg"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors"
                      >
                        {product.name}
                      </Link>
                      <p className="text-sm text-gray-600 mt-1">
                        {product.categories[0]?.name}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {product.salePrice ? product.salePrice.toLocaleString() : product.price.toLocaleString()} PKR
                      </p>
                      {product.salePrice && product.regularPrice && (
                        <p className="text-sm text-gray-500 line-through mt-1">
                          {product.regularPrice.toLocaleString()} PKR
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => handleMoveToCart(product)}
                      className="btn-primary flex items-center space-x-2"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
