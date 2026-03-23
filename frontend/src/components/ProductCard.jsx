import { Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { formatPrice } from '../utils/currency';

const ProductCard = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const discountPercentage = product.regularPrice
    ? Math.round((1 - product.salePrice / product.regularPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${product.slug}`} className="group">
      <div className="card">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={product.images[0]?.src}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Sale Badge */}
          {product.onSale && (
            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              -{discountPercentage}%
            </div>
          )}

          {/* New Badge */}
          {!product.onSale && product.totalReviews < 10 && (
            <div className="absolute top-4 left-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
              New
            </div>
          )}

          {/* Actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
            <button
              onClick={handleQuickAdd}
              className="bg-white text-gray-900 p-3 rounded-full hover:bg-primary-600 hover:text-white transition-all transform hover:scale-110"
            >
              <ShoppingBag className="w-5 h-5" />
            </button>
            <button
              onClick={handleWishlist}
              className={`bg-white p-3 rounded-full transition-all transform hover:scale-110 ${
                inWishlist ? 'text-red-500' : 'text-gray-900 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Stock Status */}
          {product.stockStatus === 'outofstock' && (
            <div className="absolute bottom-0 left-0 right-0 bg-gray-900/80 text-white text-center py-2 text-sm font-medium">
              Out of Stock
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-5">
          {/* Category */}
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
            {product.categories[0]?.name}
          </p>

          {/* Name */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.averageRating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">({product.totalReviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-900">
              {formatPrice(product.salePrice || product.price)}
            </span>
            {product.onSale && product.regularPrice && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.regularPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
