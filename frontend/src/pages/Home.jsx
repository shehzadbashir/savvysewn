import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RefreshCw, CreditCard, Star, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featuredRes, newRes, saleRes] = await Promise.all([
          fetch('http://localhost:5000/api/products-featured/list'),
          fetch('http://localhost:5000/api/products-new/list'),
          fetch('http://localhost:5000/api/products-on-sale/list'),
        ]);

        const [featuredData, newData, saleData] = await Promise.all([
          featuredRes.json(),
          newRes.json(),
          saleRes.json(),
        ]);

        setFeaturedProducts(featuredData.slice(0, 4));
        setNewArrivals(newData.slice(0, 4));
        setSaleProducts(saleData.slice(0, 4));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const categories = [
    {
      name: 'Men',
      slug: 'men',
      image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600',
      description: 'Sophisticated styles for the modern man'
    },
    {
      name: 'Women',
      slug: 'women',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600',
      description: 'Elegant fashion for every occasion'
    },
    {
      name: 'Kids',
      slug: 'kids',
      image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600',
      description: 'Comfortable and fun for little ones'
    },
    {
      name: 'Accessories',
      slug: 'accessories',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600',
      description: 'Complete your look with perfect accessories'
    },
  ];

  const features = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Free Shipping',
      description: 'On orders over $75'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure Payment',
      description: '100% secure checkout'
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: 'Easy Returns',
      description: '30-day return policy'
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: 'Flexible Payment',
      description: 'Multiple payment options'
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-gray-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-primary-600/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Star className="w-5 h-5 text-primary-300" />
                <span className="text-sm font-medium">New Collection 2024</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight">
                Discover Your <span className="text-primary-400">Perfect</span> Style
              </h1>
              <p className="text-xl text-gray-300 max-w-lg">
                Explore our curated collection of premium fashion that speaks to your unique personality. Quality meets elegance in every piece.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/shop" className="btn-primary inline-flex items-center justify-center space-x-2">
                  <span>Shop Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/category/new-arrivals" className="btn-outline border-white text-white hover:bg-white hover:text-gray-900 inline-flex items-center justify-center space-x-2">
                  <span>View Lookbook</span>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800"
                alt="Fashion"
                className="rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -bottom-6 -left-6 bg-white text-gray-900 p-6 rounded-xl shadow-xl">
                <div className="text-4xl font-bold text-primary-600">50K+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-600/10 rounded-full blur-3xl"></div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="text-primary-600 mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle mx-auto">
              Find exactly what you're looking for across our carefully curated categories
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-300 mb-4">{category.description}</p>
                  <div className="flex items-center text-white font-medium group-hover:text-primary-300 transition-colors">
                    <span>Shop Now</span>
                    <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="section-title mb-2">New Arrivals</h2>
                <p className="section-subtitle">Fresh styles just landed</p>
              </div>
              <Link to="/shop?sort=new" className="btn-outline hidden md:inline-flex items-center space-x-2">
                <span>View All</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link to="/shop?sort=new" className="btn-outline inline-flex items-center space-x-2">
                <span>View All New Arrivals</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Promo Banner */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
                Limited Time Offer
              </div>
              <h2 className="text-4xl lg:text-5xl font-display font-bold mb-6">
                Get 20% Off Your First Order
              </h2>
              <p className="text-xl text-primary-100 mb-8">
                Sign up today and receive an exclusive discount code for your first purchase. Plus, be the first to know about new arrivals and special promotions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-6 py-4 rounded-lg text-gray-900 w-full sm:w-auto sm:flex-1"
                />
                <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Get 20% Off
                </button>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600"
                alt="Fashion"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sale Products */}
      {saleProducts.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="section-title mb-2">On Sale</h2>
                <p className="section-subtitle">Grab these deals before they're gone</p>
              </div>
              <Link to="/shop?onSale=true" className="btn-outline hidden md:inline-flex items-center space-x-2">
                <span>View All</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {saleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link to="/shop?onSale=true" className="btn-outline inline-flex items-center space-x-2">
                <span>View All Sale Items</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="section-title mb-2">Customer Favorites</h2>
                <p className="section-subtitle">Our most loved pieces this season</p>
              </div>
              <Link to="/shop?sort=rating" className="btn-outline hidden md:inline-flex items-center space-x-2">
                <span>View All</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link to="/shop?sort=rating" className="btn-outline inline-flex items-center space-x-2">
                <span>View All Favorites</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Instagram Feed */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title">Follow Us on Instagram</h2>
            <p className="section-subtitle mx-auto">@clothify</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400',
              'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400',
              'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400',
              'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400',
              'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=400',
              'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400',
            ].map((src, index) => (
              <a key={index} href="#" className="group relative aspect-square overflow-hidden rounded-lg">
                <img src={src} alt={`Instagram ${index}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-3xl">♥</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
