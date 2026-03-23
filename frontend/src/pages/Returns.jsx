import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Returns = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow">
        <div className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Returns & Exchanges</h1>
            <p className="text-xl text-gray-300">
              Our hassle-free return and exchange policy ensures your satisfaction
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Return Policy</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <p className="text-gray-700 mb-4">
                  We want you to be completely satisfied with your purchase. If for any reason you are not happy 
                  with your order, we offer a hassle-free return and exchange policy.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Returns accepted within <strong>30 days</strong> of delivery date</li>
                  <li>Items must be unworn, unwashed, and have all original tags attached</li>
                  <li>Proof of purchase (order confirmation) required</li>
                  <li>Final sale items cannot be returned (marked as "Non-Returnable")</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Return an Item</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4">1</div>
                  <h3 className="font-semibold text-lg mb-2">Log into Your Account</h3>
                  <p className="text-gray-600">Go to your account dashboard and click on "My Orders" to initiate a return request.</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4">2</div>
                  <h3 className="font-semibold text-lg mb-2">Select Items to Return</h3>
                  <p className="text-gray-600">Choose the items you wish to return and provide a reason for the return.</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mb-4">3</div>
                  <h3 className="font-semibold text-lg mb-2">Ship Items Back</h3>
                  <p className="text-gray-600">Print the prepaid return label and ship the items back to us within 7 days.</p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Exchange Policy</h2>
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="text-gray-700 mb-4">
                  Need a different size or color? We offer free exchanges on all orders!
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Exchanges can be made for different sizes of the same product</li>
                  <li>Color exchanges are available for select products</li>
                  <li>Contact our support team to check availability</li>
                  <li>Exchanges are subject to product availability</li>
                </ul>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Refund Information</h2>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-6">
                <h3 className="font-semibold text-lg mb-3 text-yellow-800">Important Note</h3>
                <p className="text-yellow-800">
                  Refunds are processed within 5-7 business days after we receive your return. 
                  The refund will be credited to your original payment method.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3">Refund Timeline</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Credit Card: 5-7 business days</li>
                    <li>• Debit Card: 5-7 business days</li>
                    <li>• Bank Transfer: 3-5 business days</li>
                    <li>• Cash on Delivery: 5-7 business days</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3">What Cannot Be Returned</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Intimate apparel and swimwear</li>
                    <li>• Personalized or custom-made items</li>
                    <li>• Items marked as "Final Sale"</li>
                    <li>• Items without tags or washed items</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Return Shipping</h2>
              <div className="bg-green-50 rounded-lg p-6">
                <p className="text-gray-700 mb-4">
                  <strong>Free Returns:</strong> We offer free return shipping on all orders within Pakistan. 
                  A prepaid return label will be provided in your account.
                </p>
                <p className="text-gray-700">
                  <strong>International Returns:</strong> For international orders, return shipping costs are 
                  the responsibility of the customer unless the return is due to our error.
                </p>
              </div>
            </section>

            <section className="bg-gray-900 text-white rounded-lg p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Need Help with Your Return?</h2>
              <p className="text-gray-300 mb-6">
                Our customer service team is here to assist you with any questions about returns or exchanges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  Contact Us
                </Link>
                <a
                  href="mailto:returns@fashionstore.pk"
                  className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition"
                >
                  Email Us
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Returns;
