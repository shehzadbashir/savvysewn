import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const OrderTracking = () => {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) {
      setError('Please enter an order ID');
      return;
    }
    
    setLoading(true);
    setError('');
    setOrder(null);
    
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${orderId}`);
      const data = await response.json();
      
      if (response.ok) {
        if (email && data.customerEmail !== email) {
          setError('This order does not match the email address provided');
        } else {
          setOrder(data);
        }
      } else {
        setError(data.message || 'Order not found');
      }
    } catch (err) {
      setError('Unable to track order. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusStep = (status) => {
    const steps = ['pending', 'processing', 'shipped', 'delivered'];
    const currentIndex = steps.indexOf(status);
    return currentIndex >= 0 ? currentIndex : 0;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-PK', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow">
        <div className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Track Your Order</h1>
            <p className="text-xl text-gray-300">
              Enter your order ID to see the latest status and delivery updates
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-8 mb-8">
              <h2 className="text-xl font-semibold mb-6">Enter Order Details</h2>
              <form onSubmit={handleTrack}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Order ID *
                    </label>
                    <input
                      type="text"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      placeholder="e.g., ORD-12345"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address (optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email for verification"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                
                {error && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-blue-400"
                >
                  {loading ? 'Tracking...' : 'Track Order'}
                </button>
              </form>
            </div>

            {order && (
              <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
                <div className="bg-gray-900 text-white px-6 py-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold">Order {order.orderId}</h3>
                      <p className="text-gray-300 text-sm">
                        Placed on {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                      order.status === 'delivered' ? 'bg-green-500' :
                      order.status === 'shipped' ? 'bg-blue-500' :
                      order.status === 'processing' ? 'bg-yellow-500' :
                      'bg-gray-500'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-8">
                    <h4 className="font-semibold mb-4">Order Progress</h4>
                    <div className="flex items-center justify-between">
                      {['Order Placed', 'Processing', 'Shipped', 'Delivered'].map((step, index) => {
                        const currentStep = getStatusStep(order.status);
                        const isCompleted = index <= currentStep;
                        const isCurrent = index === currentStep;
                        
                        return (
                          <div key={step} className="flex flex-col items-center flex-1">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${
                              isCompleted ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
                            } ${isCurrent ? 'ring-4 ring-blue-200' : ''}`}>
                              {isCompleted ? (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                              ) : (
                                <span>{index + 1}</span>
                              )}
                            </div>
                            <span className={`text-sm text-center ${isCompleted ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                              {step}
                            </span>
                            {index < 3 && (
                              <div className={`absolute h-1 w-full ${isCompleted ? 'bg-blue-600' : 'bg-gray-200'}`} style={{display: 'none'}} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className="relative mt-4">
                      <div className="flex justify-between">
                        {[0, 1, 2, 3].map((i) => (
                          <div key={i} className="flex-1">
                            <div className={`h-1 ${i <= getStatusStep(order.status) ? 'bg-blue-600' : 'bg-gray-200'}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="font-semibold mb-4">Order Details</h4>
                    <div className="space-y-3">
                      {order.items?.map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
                            <span className="text-2xl">👕</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-gray-500">
                              {item.size && `Size: ${item.size}`} {item.color && `| Color: ${item.color}`} | Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-semibold">PKR {item.price?.toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gray-200 mt-6 pt-6">
                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>PKR {order.subtotal?.toLocaleString()}</span>
                      </div>
                      {order.shippingFee > 0 && (
                        <div className="flex justify-between text-gray-600">
                          <span>Shipping</span>
                          <span>PKR {order.shippingFee?.toLocaleString()}</span>
                        </div>
                      )}
                      {order.discount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount</span>
                          <span>-PKR {order.discount?.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                        <span>Total</span>
                        <span>PKR {order.total?.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 mt-6 pt-6">
                    <h4 className="font-semibold mb-4">Shipping Address</h4>
                    <p className="text-gray-600">
                      {order.shippingAddress?.fullName}<br />
                      {order.shippingAddress?.addressLine1}<br />
                      {order.shippingAddress?.addressLine2 && <>{order.shippingAddress.addressLine2}<br /></>}
                      {order.shippingAddress?.city}, {order.shippingAddress?.postalCode}<br />
                      {order.shippingAddress?.country}
                    </p>
                  </div>

                  {order.trackingNumber && (
                    <div className="bg-blue-50 rounded-lg p-4 mt-6">
                      <p className="text-sm text-blue-800">
                        <strong>Tracking Number:</strong> {order.trackingNumber}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Need help?{' '}
                <Link to="/contact" className="text-blue-600 hover:underline">
                  Contact our support team
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default OrderTracking;
