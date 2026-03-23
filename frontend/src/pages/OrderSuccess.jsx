import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Mail, ArrowRight } from 'lucide-react';
import { formatPrice } from '../utils/currency';

const OrderSuccess = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/orders/${orderId}`);
        if (response.ok) {
          const data = await response.json();
          setOrder(data);
        }
      } catch (error) {
        console.error('Error fetching order:', error);
      }
    };
    fetchOrder();
  }, [orderId]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>

          <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
            Thank You for Your Order!
          </h1>

          <p className="text-gray-600 mb-2">
            Your order has been placed successfully.
          </p>

          <div className="bg-gray-50 rounded-lg px-6 py-3 inline-block mb-8">
            <p className="text-sm text-gray-600">Order Number</p>
            <p className="text-2xl font-bold text-gray-900">{orderId}</p>
          </div>

          {order && (
            <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-semibold text-gray-900 mb-4">Order Details</h3>
              
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex items-center space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-16 object-cover rounded"
                      />
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t mt-4 pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(order.totals.subtotal)}</span>
                </div>
                {order.totals.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-{formatPrice(order.totals.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>
                    {order.totals.shipping === 0 ? (
                      <span className="text-green-600 font-medium">Free</span>
                    ) : (
                      formatPrice(order.totals.shipping)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-900 mt-3 pt-3 border-t">
                  <span>Total</span>
                  <span>{formatPrice(order.totals.total)}</span>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="flex flex-col items-center p-4">
              <Mail className="w-8 h-8 text-primary-600 mb-2" />
              <h4 className="font-semibold text-gray-900">Confirmation Email</h4>
              <p className="text-sm text-gray-600 text-center">
                A confirmation email has been sent to your email address
              </p>
            </div>
            <div className="flex flex-col items-center p-4">
              <Package className="w-8 h-8 text-primary-600 mb-2" />
              <h4 className="font-semibold text-gray-900">Processing</h4>
              <p className="text-sm text-gray-600 text-center">
                We're preparing your order for shipment
              </p>
            </div>
            <div className="flex flex-col items-center p-4">
              <Truck className="w-8 h-8 text-primary-600 mb-2" />
              <h4 className="font-semibold text-gray-900">Shipping</h4>
              <p className="text-sm text-gray-600 text-center">
                You'll receive tracking info soon
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="btn-primary inline-flex items-center justify-center space-x-2">
              <span>Continue Shopping</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
