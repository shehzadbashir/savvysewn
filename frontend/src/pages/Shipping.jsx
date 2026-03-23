import { Truck, Clock, MapPin, Package, Shield, RefreshCw } from 'lucide-react';

const Shipping = () => {
  const shippingOptions = [
    {
      name: 'Standard Shipping',
      price: 2800,
      time: '5-7 business days',
      description: 'Perfect for non-urgent orders'
    },
    {
      name: 'Express Shipping',
      price: 5600,
      time: '2-3 business days',
      description: 'Fast delivery for urgent orders'
    },
    {
      name: 'Next Day Delivery',
      price: 8400,
      time: 'Next business day',
      description: 'Available in major cities only'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">Shipping Information</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer multiple shipping options to meet your needs. Free shipping on orders over 21,000 PKR!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {shippingOptions.map((option) => (
            <div key={option.name} className="bg-white rounded-2xl shadow-sm p-8 text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{option.name}</h3>
              <p className="text-3xl font-bold text-primary-600 mb-2">
                {option.price === 0 ? 'FREE' : `${option.price.toLocaleString()} PKR`}
              </p>
              <p className="text-gray-600 mb-2">{option.time}</p>
              <p className="text-sm text-gray-500">{option.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Delivery Process</h2>
          <div className="space-y-4">
            {[
              { icon: Package, title: 'Order Processing', desc: '1-2 business days', detail: 'We prepare your order for shipment' },
              { icon: Truck, title: 'Shipped', desc: 'Within 24 hours', detail: 'Your order is handed to our delivery partner' },
              { icon: MapPin, title: 'In Transit', desc: '2-5 business days', detail: 'Package is on its way to you' },
              { icon: Clock, title: 'Delivered', desc: 'Based on shipping method', detail: 'Track your package using our tracking system' }
            ].map((step, index) => (
              <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="p-3 bg-primary-100 rounded-lg">
                  <step.icon className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                  <p className="text-sm text-gray-500">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-bold text-gray-900">Secure Delivery</h3>
            </div>
            <p className="text-gray-600 mb-4">
              All packages are shipped with tracking numbers and insurance coverage. We ensure your order arrives safely.
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>Signature confirmation</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>Insurance coverage</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-green-500" />
                <span>Real-time tracking</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="flex items-center space-x-3 mb-4">
              <MapPin className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-bold text-gray-900">Delivery Areas</h3>
            </div>
            <p className="text-gray-600 mb-4">
              We deliver to all major cities and towns across Pakistan:
            </p>
            <div className="grid grid-cols-2 gap-2 text-gray-600 text-sm">
              {['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta'].map((city) => (
                <div key={city} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span>{city}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Check = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export default Shipping;
