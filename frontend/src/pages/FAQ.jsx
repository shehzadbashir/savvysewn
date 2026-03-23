import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const faqCategories = [
  {
    name: 'Orders & Shipping',
    questions: [
      {
        q: 'How long will my order take to arrive?',
        a: 'Standard shipping typically takes 3-5 business days within major cities and 5-7 business days for other areas in Pakistan. Express shipping (1-2 business days) is available for an additional fee. International orders take 7-14 business days depending on the destination country.'
      },
      {
        q: 'Can I track my order?',
        a: 'Yes! Once your order is shipped, you will receive an email with a tracking number. You can also track your order by logging into your account and visiting the "My Orders" section. For real-time tracking updates, you can use our Order Tracking page.'
      },
      {
        q: 'Do you ship internationally?',
        a: 'Yes, we ship to over 50 countries worldwide. International shipping rates and delivery times vary by destination. Please note that customs duties and taxes may apply for international orders and are the responsibility of the recipient.'
      },
      {
        q: 'What if my order is damaged during shipping?',
        a: 'If your order arrives damaged, please contact us within 48 hours of delivery with photos of the damaged items and packaging. We will arrange for a replacement or full refund as per your preference.'
      }
    ]
  },
  {
    name: 'Payments & Pricing',
    questions: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept Credit Cards (Visa, MasterCard, American Express), Debit Cards, JazzCash, EasyPaisa, Bank Transfers, and Cash on Delivery (COD). All online payments are secured with SSL encryption.'
      },
      {
        q: 'Is Cash on Delivery available?',
        a: 'Yes, Cash on Delivery is available for all orders within Pakistan. A small COD fee of PKR 150 applies to orders under PKR 1,000. There is no COD fee for orders above PKR 1,000.'
      },
      {
        q: 'Are your prices in Pakistani Rupees?',
        a: 'Yes, all prices displayed on our website are in Pakistani Rupees (PKR). International customers will see prices converted to their local currency at checkout.'
      },
      {
        q: 'Do you offer gift cards?',
        a: 'Gift cards are available in denominations of PKR 1,000, PKR 2,500, PKR 5,000, and PKR 10,000. They can be purchased on our website and redeemed at checkout.'
      }
    ]
  },
  {
    name: 'Returns & Exchanges',
    questions: [
      {
        q: 'How do I return or exchange an item?',
        a: 'Log into your account, go to "My Orders", select the order, and click "Return Item". Choose whether you want a refund or exchange. We will email you a prepaid return label. Items must be returned within 30 days of delivery.'
      },
      {
        q: 'What items cannot be returned?',
        a: 'The following items cannot be returned: intimate apparel, swimwear, personalized items, final sale items, and items that have been worn, washed, or had tags removed.'
      },
      {
        q: 'How long does it take to process a refund?',
        a: 'Refunds are processed within 5-7 business days after we receive your return. The refund will be credited to your original payment method. Bank transfers and COD refunds take 3-5 additional business days.'
      },
      {
        q: 'Can I exchange an item for a different size?',
        a: 'Yes! We offer free exchanges for different sizes. If the desired size is not available, we can offer a full refund or help you find an alternative product.'
      }
    ]
  },
  {
    name: 'Account & Profile',
    questions: [
      {
        q: 'How do I create an account?',
        a: 'Click on "Sign Up" at the top of the page, enter your email address and create a password. You can also sign up during checkout for a faster shopping experience.'
      },
      {
        q: 'I forgot my password. What do I do?',
        a: 'Click on "Login", then click "Forgot Password". Enter your email address and we will send you a link to reset your password. The link expires after 24 hours.'
      },
      {
        q: 'How do I update my profile information?',
        a: 'Log into your account and click on "My Account". From there, you can update your personal information, shipping addresses, and password.'
      },
      {
        q: 'Can I save multiple shipping addresses?',
        a: 'Yes, you can save multiple addresses in your address book. During checkout, you can select any saved address or add a new one.'
      }
    ]
  },
  {
    name: 'Products & Sizing',
    questions: [
      {
        q: 'How do I find my correct size?',
        a: 'We have a detailed Size Guide on our website. You can access it from any product page or visit our dedicated Size Guide page. If you are between sizes, we recommend sizing up for a comfortable fit.'
      },
      {
        q: 'Are your sizes true to size?',
        a: 'Our sizes are based on standard measurements, but fit may vary depending on the garment style and fabric. We recommend checking the size guide and product description for specific fit information.'
      },
      {
        q: 'What if an item I want is out of stock?',
        a: 'If an item is out of stock, you can click "Notify Me" to receive an email when it is back in stock. You can also check back regularly as we restock popular items frequently.'
      },
      {
        q: 'Do you offer custom tailoring or alterations?',
        a: 'Currently, we do not offer custom tailoring or alterations. However, we are working on introducing this service in the future. Stay tuned for updates!'
      }
    ]
  },
  {
    name: 'Discounts & Coupons',
    questions: [
      {
        q: 'How do I apply a coupon code?',
        a: 'Enter your coupon code in the "Apply Coupon" field on the cart page or checkout page. Click "Apply" and the discount will be reflected in your order total.'
      },
      {
        q: 'Can I use multiple coupon codes?',
        a: 'Only one coupon code can be used per order. Some exclusions may apply. Coupon codes cannot be combined with other offers unless specifically stated.'
      },
      {
        q: 'Do you have a loyalty program?',
        a: 'Yes! Sign up for our loyalty program to earn points on every purchase. Points can be redeemed for discounts on future orders. Check your account dashboard for more details.'
      },
      {
        q: 'Do you offer student or military discounts?',
        a: 'Yes, we offer 10% off for students and military personnel. Please contact our support team with your student ID or military ID to receive your discount code.'
      }
    ]
  }
];

const FAQ = () => {
  const [openCategory, setOpenCategory] = useState('Orders & Shipping');
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleQuestion = (category, index) => {
    if (openCategory !== category) {
      setOpenCategory(category);
      setOpenQuestion(index);
    } else {
      setOpenQuestion(openQuestion === index ? null : index);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow">
        <div className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-300">
              Find answers to the most common questions about our products and services
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Quick Search</h2>
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-4 sticky top-4">
                <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
                <nav className="space-y-2">
                  {faqCategories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => {
                        setOpenCategory(category.name);
                        setOpenQuestion(null);
                      }}
                      className={`w-full text-left px-4 py-2 rounded-lg transition ${
                        openCategory === category.name
                          ? 'bg-blue-600 text-white'
                          : 'hover:bg-gray-200 text-gray-700'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{openCategory}</h2>
              <div className="space-y-4">
                {faqCategories
                  .find((c) => c.name === openCategory)
                  ?.questions.map((item, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg overflow-hidden"
                    >
                      <button
                        onClick={() => toggleQuestion(openCategory, index)}
                        className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition"
                      >
                        <span className="font-semibold text-gray-900 text-left pr-4">
                          {item.q}
                        </span>
                        <svg
                          className={`h-5 w-5 text-gray-500 transform transition ${
                            openQuestion === index ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {openQuestion === index && (
                        <div className="p-4 bg-gray-50 border-t border-gray-200">
                          <p className="text-gray-700">{item.a}</p>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h2>
            <p className="text-gray-700 mb-6">
              Can't find what you're looking for? Our customer service team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Contact Us
              </Link>
              <a
                href="tel:+92211234567"
                className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                Call Us: 021-1234567
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQ;
