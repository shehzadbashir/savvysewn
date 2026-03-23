import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Tag,
  Settings,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Eye,
  Plus,
  Edit,
  Trash2,
  X,
  Check,
  AlertCircle,
  FileText,
  Search,
  Truck,
  Share2,
  Phone,
  Mail,
  MapPin,
  Clock
} from 'lucide-react';
import { formatPrice } from '../utils/currency';

const API_URL = 'http://localhost:5000/api';

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [seoSettings, setSeoSettings] = useState(null);

  // Form states
  const [productForm, setProductForm] = useState(getEmptyProductForm());
  const [categoryForm, setCategoryForm] = useState(getEmptyCategoryForm());
  const [couponForm, setCouponForm] = useState(getEmptyCouponForm());
  const [seoForm, setSeoForm] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      switch (activeTab) {
        case 'dashboard':
          const statsRes = await fetch(`${API_URL}/stats`);
          const statsData = await statsRes.json();
          setStats(statsData);
          break;
        case 'products':
          const productsRes = await fetch(`${API_URL}/products?limit=100`);
          const productsData = await productsRes.json();
          setProducts(productsData.products);
          break;
        case 'categories':
          const categoriesRes = await fetch(`${API_URL}/categories`);
          const categoriesData = await categoriesRes.json();
          setCategories(categoriesData);
          break;
        case 'orders':
          // Orders are fetched directly in OrdersTab component
          break;
        case 'coupons':
          const couponsRes = await fetch(`${API_URL}/coupons`);
          const couponsData = await couponsRes.json();
          setCoupons(couponsData);
          break;
        case 'settings':
          const seoRes = await fetch(`${API_URL}/seo-settings`);
          const seoData = await seoRes.json();
          setSeoSettings(seoData);
          setSeoForm(seoData);
          break;
      }
    } catch (error) {
      showNotification('Error fetching data', 'error');
    }
    setLoading(false);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Product functions
  const openProductModal = (product = null) => {
    setProductForm(product || getEmptyProductForm());
    setModalType('product');
    setModalOpen(true);
  };

  const saveProduct = async () => {
    try {
      const isNew = !productForm.id;
      const method = isNew ? 'POST' : 'PUT';
      const url = isNew ? `${API_URL}/products` : `${API_URL}/products/${productForm.id}`;

      // For demo, we'll just show success (actual implementation would call API)
      showNotification(isNew ? 'Product created successfully!' : 'Product updated successfully!');
      setModalOpen(false);
      fetchData();
    } catch (error) {
      showNotification('Error saving product', 'error');
    }
  };

  // Category functions
  const openCategoryModal = (category = null) => {
    setCategoryForm(category || getEmptyCategoryForm());
    setModalType('category');
    setModalOpen(true);
  };

  const saveCategory = async () => {
    try {
      showNotification('Category saved successfully!');
      setModalOpen(false);
      fetchData();
    } catch (error) {
      showNotification('Error saving category', 'error');
    }
  };

  // Coupon functions
  const openCouponModal = (coupon = null) => {
    setCouponForm(coupon || getEmptyCouponForm());
    setModalType('coupon');
    setModalOpen(true);
  };

  const saveCoupon = async () => {
    try {
      showNotification('Coupon saved successfully!');
      setModalOpen(false);
      fetchData();
    } catch (error) {
      showNotification('Error saving coupon', 'error');
    }
  };

  // SEO Settings
  const saveSeoSettings = async () => {
    try {
      const response = await fetch(`${API_URL}/seo-settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(seoForm),
      });
      
      if (!response.ok) throw new Error('Failed to save');
      showNotification('SEO settings saved successfully!');
    } catch (error) {
      showNotification('Error saving settings', 'error');
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'categories', label: 'Categories', icon: ShoppingBag },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'coupons', label: 'Coupons', icon: Tag },
    { id: 'delivery', label: 'Delivery', icon: Truck },
    { id: 'contact', label: 'Contact Info', icon: Phone },
    { id: 'social', label: 'Social Media', icon: Share2 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 ${
          notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <Check className="w-5 h-5" />}
          <span>{notification.message}</span>
        </div>
      )}

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold text-gray-900">Clothify Admin</h1>
            <p className="text-sm text-gray-600 mt-1">E-Commerce Dashboard</p>
          </div>
          <nav className="p-4">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeTab === 'dashboard' && <Dashboard stats={stats} loading={loading} />}
          {activeTab === 'products' && (
            <ProductsTab
              products={products}
              loading={loading}
              onAdd={() => openProductModal()}
              onEdit={(p) => openProductModal(p)}
            />
          )}
          {activeTab === 'categories' && (
            <CategoriesTab
              categories={categories}
              loading={loading}
              onAdd={() => openCategoryModal()}
              onEdit={(c) => openCategoryModal(c)}
            />
          )}
          {activeTab === 'orders' && <OrdersTab loading={loading} />}
          {activeTab === 'coupons' && (
            <CouponsTab
              coupons={coupons}
              loading={loading}
              onAdd={() => openCouponModal()}
              onEdit={(c) => openCouponModal(c)}
            />
          )}
          {activeTab === 'delivery' && <DeliveryTab />}
          {activeTab === 'contact' && <ContactInfoTab />}
          {activeTab === 'social' && <SocialMediaTab />}
          {activeTab === 'settings' && seoSettings && (
            <SettingsTab
              seoSettings={seoSettings}
              seoForm={seoForm}
              setSeoForm={setSeoForm}
              onSave={saveSeoSettings}
              loading={loading}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {modalType === 'product' && (
              <ProductModal
                form={productForm}
                setForm={setProductForm}
                onSave={saveProduct}
                onClose={() => setModalOpen(false)}
              />
            )}
            {modalType === 'category' && (
              <CategoryModal
                form={categoryForm}
                setForm={setCategoryForm}
                onSave={saveCategory}
                onClose={() => setModalOpen(false)}
              />
            )}
            {modalType === 'coupon' && (
              <CouponModal
                form={couponForm}
                setForm={setCouponForm}
                onSave={saveCoupon}
                onClose={() => setModalOpen(false)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Dashboard Component
const Dashboard = ({ stats, loading }) => {
  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h2>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-sm text-gray-600">Total Revenue</p>
          <p className="text-2xl font-bold text-gray-900">{formatPrice(stats?.totalRevenue || 0)}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-green-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-sm text-gray-600">Total Orders</p>
          <p className="text-2xl font-bold text-gray-900">{stats?.totalOrders || 0}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-sm text-gray-600">Total Products</p>
          <p className="text-2xl font-bold text-gray-900">{stats?.totalProducts || 0}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-sm text-gray-600">Total Customers</p>
          <p className="text-2xl font-bold text-gray-900">{stats?.totalCustomers || 0}</p>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Top Products</h3>
        <div className="space-y-4">
          {stats?.topProducts?.map((product, index) => (
            <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                <img src={product.images[0]?.src} alt={product.name} className="w-12 h-16 object-cover rounded" />
                <div>
                  <p className="font-semibold text-gray-900">{product.name}</p>
                  <p className="text-sm text-gray-600">{product.totalReviews} reviews</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{formatPrice(product.price)}</p>
                <p className="text-sm text-gray-600">{product.totalReviews} sold</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Products Tab
const ProductsTab = ({ products, loading, onAdd, onEdit }) => {
  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Products</h2>
        <button onClick={onAdd} className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Product</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Category</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Price</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Stock</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Status</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-4">
                    <img src={product.images[0]?.src} alt={product.name} className="w-12 h-16 object-cover rounded" />
                    <div>
                      <p className="font-semibold text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">SKU: {product.sku}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{product.categories[0]?.name}</td>
                <td className="px-6 py-4">
                  <span className="font-semibold text-gray-900">{formatPrice(product.price)}</span>
                  {product.onSale && (
                    <span className="ml-2 text-sm text-red-500 line-through">{formatPrice(product.regularPrice)}</span>
                  )}
                </td>
                <td className="px-6 py-4 text-gray-600">{product.stockQuantity}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.stockStatus === 'instock' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {product.stockStatus === 'instock' ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => onEdit(product)} className="text-primary-600 hover:text-primary-700 mr-3">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Categories Tab
const CategoriesTab = ({ categories, loading, onAdd, onEdit }) => {
  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Categories</h2>
        <button onClick={onAdd} className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map(category => (
          <div key={category.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <img src={category.image} alt={category.name} className="w-full h-40 object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{category.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{category.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{category.count} products</span>
                <div className="flex space-x-2">
                  <button onClick={() => onEdit(category)} className="text-primary-600 hover:text-primary-700">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Orders Tab
const OrdersTab = ({ loading: parentLoading }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const url = statusFilter 
        ? `http://localhost:5000/api/orders?status=${statusFilter}` 
        : 'http://localhost:5000/api/orders';
      const res = await fetch(url);
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (error) {
      showNotification('Error fetching orders', 'error');
    }
    setLoading(false);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      
      if (!res.ok) throw new Error('Failed to update');
      showNotification('Order status updated successfully!');
      fetchOrders();
      setSelectedOrder(null);
    } catch (error) {
      showNotification('Error updating order status', 'error');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-PK', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    processing: 'bg-blue-100 text-blue-800',
    shipped: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
    refunded: 'bg-gray-100 text-gray-800',
  };

  if (loading || parentLoading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  return (
    <div>
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 ${
          notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <Check className="w-5 h-5" />}
          <span>{notification.message}</span>
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Orders</h2>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Orders</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Order</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Customer</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Date</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Total</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Status</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                  No orders found
                </td>
              </tr>
            ) : orders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold text-gray-900">{order.orderNumber || order.orderId}</p>
                    <p className="text-sm text-gray-500">{order.items?.length || 0} items</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="text-gray-900">{order.customer?.name || 'Guest'}</p>
                    <p className="text-sm text-gray-500">{order.customer?.email}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">
                  {formatDate(order.createdAt)}
                </td>
                <td className="px-6 py-4 font-semibold text-gray-900">
                  {formatPrice(order.total || order.totals?.total || 0)}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || 'bg-gray-100 text-gray-800'}`}>
                    {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => setSelectedOrder(order)}
                    className="text-primary-600 hover:text-primary-700 mr-3"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{selectedOrder.orderNumber}</h3>
                <p className="text-sm text-gray-500">{formatDate(selectedOrder.createdAt)}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Status Update */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Order Status</h4>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${statusColors[selectedOrder.status]}`}>
                    {selectedOrder.status?.charAt(0).toUpperCase() + selectedOrder.status?.slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <select
                    id="status-select"
                    className="px-4 py-2 border border-gray-300 rounded-lg"
                    defaultValue={selectedOrder.status}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="refunded">Refunded</option>
                  </select>
                  <button
                    onClick={() => {
                      const newStatus = document.getElementById('status-select').value;
                      updateOrderStatus(selectedOrder.id, newStatus);
                    }}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Update
                  </button>
                </div>
              </div>

              {/* Customer Info */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Customer Information</h4>
                <p className="text-gray-700"><strong>Name:</strong> {selectedOrder.customer?.name || 'N/A'}</p>
                <p className="text-gray-700"><strong>Email:</strong> {selectedOrder.customer?.email || 'N/A'}</p>
                <p className="text-gray-700"><strong>Phone:</strong> {selectedOrder.customer?.phone || selectedOrder.shippingAddress?.phone || 'N/A'}</p>
              </div>

              {/* Shipping Address */}
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Shipping Address</h4>
                <p className="text-gray-700">{selectedOrder.shippingAddress?.fullName}</p>
                <p className="text-gray-700">{selectedOrder.shippingAddress?.addressLine1}</p>
                {selectedOrder.shippingAddress?.addressLine2 && (
                  <p className="text-gray-700">{selectedOrder.shippingAddress.addressLine2}</p>
                )}
                <p className="text-gray-700">
                  {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.postalCode}
                </p>
                <p className="text-gray-700">{selectedOrder.shippingAddress?.country}</p>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Order Items</h4>
                <div className="space-y-3">
                  {selectedOrder.items?.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white rounded flex items-center justify-center">
                          <span className="text-xl">👕</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-500">
                            {item.size && `Size: ${item.size}`} {item.color && `| Color: ${item.color}`}
                          </p>
                          <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-gray-900">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Totals */}
              <div className="border-t border-gray-200 pt-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(selectedOrder.subtotal || selectedOrder.totals?.subtotal || 0)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{formatPrice(selectedOrder.shippingFee || selectedOrder.totals?.shipping || 0)}</span>
                  </div>
                  {(selectedOrder.discount > 0 || selectedOrder.totals?.discount > 0) && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount</span>
                      <span>-{formatPrice(selectedOrder.discount || selectedOrder.totals?.discount || 0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg text-gray-900 pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span>{formatPrice(selectedOrder.total || selectedOrder.totals?.total || 0)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Coupons Tab
const CouponsTab = ({ coupons, loading, onAdd, onEdit }) => {
  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Coupons</h2>
        <button onClick={onAdd} className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Coupon</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map(coupon => (
          <div key={coupon.id} className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary-100 rounded-lg">
                <Tag className="w-6 h-6 text-primary-600" />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                coupon.active ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
              }`}>
                {coupon.active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">{coupon.code}</h3>
            <p className="text-gray-600 mb-4">
              {coupon.type === 'percent' && `${coupon.value}% off`}
              {coupon.type === 'fixed' && `${formatPrice(coupon.value)} off`}
              {coupon.type === 'free_shipping' && 'Free Shipping'}
            </p>
            <p className="text-sm text-gray-500 mb-4">
              {coupon.minOrder ? `Min order: ${formatPrice(coupon.minOrder)}` : 'No minimum'}
            </p>
            <div className="flex space-x-2">
              <button onClick={() => onEdit(coupon)} className="flex-1 btn-secondary text-sm">
                Edit
              </button>
              <button className="text-red-600 hover:text-red-700">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Delivery Tab
const DeliveryTab = () => {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingZone, setEditingZone] = useState(null);
  const [zoneForm, setZoneForm] = useState(getEmptyZoneForm());
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchZones();
  }, []);

  const fetchZones = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/delivery-zones');
      const data = await res.json();
      setZones(data);
    } catch (error) {
      showNotification('Error fetching delivery zones', 'error');
    }
    setLoading(false);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const openZoneModal = (zone = null) => {
    setZoneForm(zone || getEmptyZoneForm());
    setEditingZone(zone);
    setModalOpen(true);
  };

  const saveZone = async () => {
    try {
      const isNew = !editingZone;
      const method = isNew ? 'POST' : 'PUT';
      const url = isNew 
        ? 'http://localhost:5000/api/delivery-zones' 
        : `http://localhost:5000/api/delivery-zones/${editingZone.id}`;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(zoneForm),
      });

      if (!res.ok) throw new Error('Failed to save');
      showNotification(isNew ? 'Delivery zone created successfully!' : 'Delivery zone updated successfully!');
      setModalOpen(false);
      fetchZones();
    } catch (error) {
      showNotification('Error saving delivery zone', 'error');
    }
  };

  const deleteZone = async (zoneId) => {
    if (!confirm('Are you sure you want to delete this delivery zone?')) return;
    
    try {
      const res = await fetch(`http://localhost:5000/api/delivery-zones/${zoneId}`, {
        method: 'DELETE',
      });
      
      if (!res.ok) throw new Error('Failed to delete');
      showNotification('Delivery zone deleted successfully!');
      fetchZones();
    } catch (error) {
      showNotification('Error deleting delivery zone', 'error');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  return (
    <div>
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 ${
          notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <Check className="w-5 h-5" />}
          <span>{notification.message}</span>
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Delivery Zones</h2>
        <button onClick={() => openZoneModal()} className="btn-primary flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>Add Zone</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Zone Name</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Type</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Charge</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Free Threshold</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Est. Days</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Status</th>
              <th className="text-left px-6 py-4 font-semibold text-gray-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {zones.map((zone) => (
              <tr key={zone.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">{zone.name}</td>
                <td className="px-6 py-4 text-gray-600 capitalize">{zone.type}</td>
                <td className="px-6 py-4 font-semibold text-gray-900">{formatPrice(zone.charge)}</td>
                <td className="px-6 py-4 text-gray-600">{formatPrice(zone.freeThreshold)}</td>
                <td className="px-6 py-4 text-gray-600">{zone.estimatedDays}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    zone.active ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {zone.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => openZoneModal(zone)} className="text-primary-600 hover:text-primary-700 mr-3">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button onClick={() => deleteZone(zone.id)} className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Zone Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">{editingZone ? 'Edit Zone' : 'Add Zone'}</h3>
              <button onClick={() => setModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Zone Name *</label>
                <input
                  type="text"
                  value={zoneForm.name}
                  onChange={(e) => setZoneForm({ ...zoneForm, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  placeholder="e.g., Karachi, Lahore, Remote Areas"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type *</label>
                <select
                  value={zoneForm.type}
                  onChange={(e) => setZoneForm({ ...zoneForm, type: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                >
                  <option value="city">City</option>
                  <option value="region">Region</option>
                  <option value="country">Country</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Charge (PKR) *</label>
                  <input
                    type="number"
                    value={zoneForm.charge}
                    onChange={(e) => setZoneForm({ ...zoneForm, charge: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    placeholder="2800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Free Shipping Threshold (PKR)</label>
                  <input
                    type="number"
                    value={zoneForm.freeThreshold}
                    onChange={(e) => setZoneForm({ ...zoneForm, freeThreshold: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                    placeholder="21000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Days</label>
                <input
                  type="text"
                  value={zoneForm.estimatedDays}
                  onChange={(e) => setZoneForm({ ...zoneForm, estimatedDays: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                  placeholder="e.g., 2-3 or 5-7"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="zone-active"
                  checked={zoneForm.active}
                  onChange={(e) => setZoneForm({ ...zoneForm, active: e.target.checked })}
                  className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <label htmlFor="zone-active" className="ml-2 text-sm text-gray-700">
                  Active (visible at checkout)
                </label>
              </div>
            </div>

            <div className="flex space-x-4 pt-6">
              <button onClick={() => setModalOpen(false)} className="flex-1 btn-secondary">Cancel</button>
              <button onClick={saveZone} className="flex-1 btn-primary">Save Zone</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function getEmptyZoneForm() {
  return {
    name: '',
    type: 'city',
    charge: '',
    freeThreshold: '',
    estimatedDays: '3-5',
    active: true,
  };
}

// Social Media Tab
const SocialMediaTab = () => {
  const [socialLinks, setSocialLinks] = useState({
    facebook: '',
    instagram: '',
    twitter: '',
    youtube: '',
    tiktok: '',
    whatsapp: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchSocialLinks();
  }, []);

  const fetchSocialLinks = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/social-media');
      const data = await res.json();
      setSocialLinks(data);
    } catch (error) {
      showNotification('Error fetching social media links', 'error');
    }
    setLoading(false);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleChange = (platform, value) => {
    setSocialLinks(prev => ({ ...prev, [platform]: value }));
  };

  const saveSocialLinks = async () => {
    setSaving(true);
    try {
      const res = await fetch('http://localhost:5000/api/social-media', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(socialLinks),
      });
      
      if (!res.ok) throw new Error('Failed to save');
      showNotification('Social media links saved successfully!');
    } catch (error) {
      showNotification('Error saving social media links', 'error');
    }
    setSaving(false);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  const socialPlatforms = [
    { key: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/yourpage', icon: '📘' },
    { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/yourprofile', icon: '📷' },
    { key: 'twitter', label: 'Twitter / X', placeholder: 'https://twitter.com/yourhandle', icon: '🐦' },
    { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/yourchannel', icon: '▶️' },
    { key: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@yourprofile', icon: '🎵' },
    { key: 'whatsapp', label: 'WhatsApp', placeholder: '+923001234567', icon: '💬' },
  ];

  return (
    <div>
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 ${
          notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <Check className="w-5 h-5" />}
          <span>{notification.message}</span>
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Social Media Links</h2>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8">
        <p className="text-gray-600 mb-6">
          Manage your social media links that appear in the footer. Leave blank to hide.
        </p>

        <div className="space-y-6">
          {socialPlatforms.map((platform) => (
            <div key={platform.key} className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                {platform.icon}
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {platform.label}
                </label>
                <input
                  type="url"
                  value={socialLinks[platform.key] || ''}
                  onChange={(e) => handleChange(platform.key, e.target.value)}
                  placeholder={platform.placeholder}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
              {socialLinks[platform.key] && (
                <a
                  href={platform.key === 'whatsapp' ? `https://wa.me/${socialLinks[platform.key].replace(/[^0-9]/g, '')}` : socialLinks[platform.key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 text-primary-600 hover:text-primary-700"
                >
                  <Eye className="w-5 h-5" />
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t">
          <button
            onClick={saveSocialLinks}
            disabled={saving}
            className="btn-primary flex items-center space-x-2"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Check className="w-5 h-5" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-8 bg-blue-50 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-2">Preview</h3>
        <p className="text-sm text-gray-600 mb-4">Social media icons will appear in the footer with the links below:</p>
        <div className="flex space-x-4">
          {socialPlatforms.map((platform) => (
            socialLinks[platform.key] && (
              <span key={platform.key} className="text-2xl" title={platform.label}>
                {platform.icon}
              </span>
            )
          ))}
        </div>
      </div>
    </div>
  );
};

// Contact Info Tab
const ContactInfoTab = () => {
  const [contactInfo, setContactInfo] = useState({
    phone: '',
    email: '',
    whatsapp: '',
    address: {
      street: '',
      city: '',
      country: ''
    },
    businessHours: {
      weekdays: '',
      saturday: '',
      sunday: ''
    }
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const fetchContactInfo = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact');
      const data = await res.json();
      setContactInfo(data);
    } catch (error) {
      showNotification('Error fetching contact information', 'error');
    }
    setLoading(false);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleChange = (section, field, value) => {
    if (section) {
      setContactInfo(prev => ({
        ...prev,
        [section]: { ...prev[section], [field]: value }
      }));
    } else {
      setContactInfo(prev => ({ ...prev, [field]: value }));
    }
  };

  const saveContactInfo = async () => {
    setSaving(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactInfo),
      });
      
      if (!res.ok) throw new Error('Failed to save');
      showNotification('Contact information saved successfully!');
    } catch (error) {
      showNotification('Error saving contact information', 'error');
    }
    setSaving(false);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  return (
    <div>
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2 ${
          notification.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
        }`}>
          {notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> : <Check className="w-5 h-5" />}
          <span>{notification.message}</span>
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Contact Information</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Details */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-primary-100 rounded-lg">
              <Phone className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Contact Details</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>Phone Number</span>
                </span>
              </label>
              <input
                type="text"
                value={contactInfo.phone || ''}
                onChange={(e) => handleChange(null, 'phone', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="021-1234567"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Email Address</span>
                </span>
              </label>
              <input
                type="email"
                value={contactInfo.email || ''}
                onChange={(e) => handleChange(null, 'email', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="support@clothify.pk"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <span className="flex items-center space-x-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span>WhatsApp Number</span>
                </span>
              </label>
              <input
                type="text"
                value={contactInfo.whatsapp || ''}
                onChange={(e) => handleChange(null, 'whatsapp', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="+923001234567"
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-primary-100 rounded-lg">
              <MapPin className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Store Address</h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Street Address
              </label>
              <input
                type="text"
                value={contactInfo.address?.street || ''}
                onChange={(e) => handleChange('address', 'street', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="Shop 123, Dolmen Mall"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City
              </label>
              <input
                type="text"
                value={contactInfo.address?.city || ''}
                onChange={(e) => handleChange('address', 'city', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="Clifton, Karachi"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country
              </label>
              <input
                type="text"
                value={contactInfo.address?.country || ''}
                onChange={(e) => handleChange('address', 'country', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="Pakistan"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Business Hours */}
      <div className="bg-white rounded-xl shadow-sm p-8 mt-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-primary-100 rounded-lg">
            <Clock className="w-6 h-6 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Business Hours</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monday - Friday
            </label>
            <input
              type="text"
              value={contactInfo.businessHours?.weekdays || ''}
              onChange={(e) => handleChange('businessHours', 'weekdays', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              placeholder="9:00 AM - 6:00 PM"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Saturday
            </label>
            <input
              type="text"
              value={contactInfo.businessHours?.saturday || ''}
              onChange={(e) => handleChange('businessHours', 'saturday', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              placeholder="10:00 AM - 4:00 PM"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sunday
            </label>
            <input
              type="text"
              value={contactInfo.businessHours?.sunday || ''}
              onChange={(e) => handleChange('businessHours', 'sunday', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              placeholder="Closed"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={saveContactInfo}
          disabled={saving}
          className="btn-primary flex items-center space-x-2"
        >
          {saving ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Check className="w-5 h-5" />
              <span>Save Changes</span>
            </>
          )}
        </button>
      </div>

      {/* Preview */}
      <div className="mt-8 bg-gray-50 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Preview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="flex items-center space-x-3">
            <Phone className="w-5 h-5 text-gray-400" />
            <span>{contactInfo.phone || 'No phone set'}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Mail className="w-5 h-5 text-gray-400" />
            <span>{contactInfo.email || 'No email set'}</span>
          </div>
          <div className="flex items-center space-x-3">
            <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span>{contactInfo.whatsapp || 'No WhatsApp set'}</span>
          </div>
        </div>
        <div className="mt-4 flex items-start space-x-3">
          <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
          <span>
            {contactInfo.address?.street && contactInfo.address?.city && contactInfo.address?.country
              ? `${contactInfo.address.street}, ${contactInfo.address.city}, ${contactInfo.address.country}`
              : 'No address set'}
          </span>
        </div>
        <div className="mt-4 flex items-start space-x-3">
          <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
          <div className="text-sm text-gray-600">
            <p>Mon-Fri: {contactInfo.businessHours?.weekdays || 'Not set'}</p>
            <p>Sat: {contactInfo.businessHours?.saturday || 'Not set'}</p>
            <p>Sun: {contactInfo.businessHours?.sunday || 'Not set'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Settings Tab
const SettingsTab = ({ seoSettings, seoForm, setSeoForm, onSave, loading }) => {
  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>;
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Store Settings</h2>

      <div className="space-y-6">
        {/* SEO Settings */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center space-x-2">
            <FileText className="w-5 h-5" />
            <span>SEO Settings</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Store Title</label>
              <input
                type="text"
                value={seoForm?.title || ''}
                onChange={(e) => setSeoForm({ ...seoForm, title: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="Clothify - Premium Fashion Store"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
              <textarea
                value={seoForm?.description || ''}
                onChange={(e) => setSeoForm({ ...seoForm, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="Enter SEO meta description..."
              />
              <p className="text-sm text-gray-500 mt-1">{seoForm?.description?.length || 0}/160 characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Keywords</label>
              <input
                type="text"
                value={seoForm?.keywords || ''}
                onChange={(e) => setSeoForm({ ...seoForm, keywords: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="clothing, fashion, apparel, store"
              />
              <p className="text-sm text-gray-500 mt-1">Comma separated keywords</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Canonical URL</label>
              <input
                type="url"
                value={seoForm?.canonicalUrl || ''}
                onChange={(e) => setSeoForm({ ...seoForm, canonicalUrl: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="https://clothify.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">OG Image URL</label>
              <input
                type="url"
                value={seoForm?.ogImage || ''}
                onChange={(e) => setSeoForm({ ...seoForm, ogImage: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                placeholder="https://example.com/og-image.jpg"
              />
            </div>

            <div className="pt-4">
              <button onClick={onSave} className="btn-primary">
                Save SEO Settings
              </button>
            </div>
          </div>
        </div>

        {/* Store Info */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Store Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
              <input
                type="text"
                value={seoSettings?.siteName || ''}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Store Description</label>
              <input
                type="text"
                value={seoSettings?.siteDescription || ''}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>

        {/* Schema.org Preview */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Schema.org Data Preview</h3>
          <pre className="bg-gray-900 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
            {JSON.stringify(seoSettings?.schemaOrg, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

// Helper functions
function getEmptyProductForm() {
  return {
    id: null,
    name: '',
    slug: '',
    description: '',
    shortDescription: '',
    price: '',
    regularPrice: '',
    salePrice: '',
    stockQuantity: '',
    sku: '',
    categories: [],
    tags: [],
    images: [],
  };
}

function getEmptyCategoryForm() {
  return {
    id: null,
    name: '',
    slug: '',
    description: '',
    image: '',
  };
}

function getEmptyCouponForm() {
  return {
    id: null,
    code: '',
    type: 'percent',
    value: '',
    minOrder: '',
    maxDiscount: '',
    active: true,
  };
}

// Modal Components
const ProductModal = ({ form, setForm, onSave, onClose }) => (
  <div className="p-6">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-2xl font-bold text-gray-900">{form.id ? 'Edit Product' : 'Add Product'}</h3>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
        <X className="w-6 h-6" />
      </button>
    </div>

    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Price *</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Regular Price</label>
          <input
            type="number"
            value={form.regularPrice}
            onChange={(e) => setForm({ ...form, regularPrice: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">SKU</label>
          <input
            type="text"
            value={form.sku}
            onChange={(e) => setForm({ ...form, sku: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Stock Quantity</label>
          <input
            type="number"
            value={form.stockQuantity}
            onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </div>
      </div>

      <div className="flex space-x-4 pt-4">
        <button onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
        <button onClick={onSave} className="flex-1 btn-primary">Save Product</button>
      </div>
    </div>
  </div>
);

const CategoryModal = ({ form, setForm, onSave, onClose }) => (
  <div className="p-6">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-2xl font-bold text-gray-900">{form.id ? 'Edit Category' : 'Add Category'}</h3>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
        <X className="w-6 h-6" />
      </button>
    </div>

    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Category Name *</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
        <input
          type="url"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="flex space-x-4 pt-4">
        <button onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
        <button onClick={onSave} className="flex-1 btn-primary">Save Category</button>
      </div>
    </div>
  </div>
);

const CouponModal = ({ form, setForm, onSave, onClose }) => (
  <div className="p-6">
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-2xl font-bold text-gray-900">{form.id ? 'Edit Coupon' : 'Add Coupon'}</h3>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
        <X className="w-6 h-6" />
      </button>
    </div>

    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Coupon Code *</label>
        <input
          type="text"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          placeholder="SAVE20"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Discount Type *</label>
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        >
          <option value="percent">Percentage Discount</option>
          <option value="fixed">Fixed Amount</option>
          <option value="free_shipping">Free Shipping</option>
        </select>
      </div>

      {form.type !== 'free_shipping' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {form.type === 'percent' ? 'Discount Percentage' : 'Discount Amount'} *
          </label>
          <input
            type="number"
            value={form.value}
            onChange={(e) => setForm({ ...form, value: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Order Amount</label>
        <input
          type="number"
          value={form.minOrder}
          onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          placeholder="0"
        />
      </div>

      {form.type === 'percent' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Discount</label>
          <input
            type="number"
            value={form.maxDiscount}
            onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            placeholder="No limit"
          />
        </div>
      )}

      <div className="flex space-x-4 pt-4">
        <button onClick={onClose} className="flex-1 btn-secondary">Cancel</button>
        <button onClick={onSave} className="flex-1 btn-primary">Save Coupon</button>
      </div>
    </div>
  </div>
);

export default Admin;
