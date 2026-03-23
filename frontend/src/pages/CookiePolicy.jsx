import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const CookiePolicy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow">
        <div className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
            <p className="text-xl text-gray-300">
              Last updated: March 2025
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. What Are Cookies?</h2>
              <p className="text-gray-700 mb-4">
                Cookies are small text files that are stored on your computer or mobile device when you visit 
                a website. They are widely used to make websites work more efficiently, provide a better user 
                experience, and give website owners useful information.
              </p>
              <p className="text-gray-700">
                When we refer to "cookies" in this policy, we include similar technologies such as web beacons, 
                pixel tags, and local storage. These technologies work similarly to cookies and are used for the 
                same purposes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Why We Use Cookies</h2>
              <p className="text-gray-700 mb-4">
                We use cookies for several reasons:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>To remember your preferences and settings</li>
                <li>To keep you logged in to your account</li>
                <li>To understand how you use our website</li>
                <li>To improve your shopping experience</li>
                <li>To show you relevant advertisements</li>
                <li>To ensure our website is secure</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Types of Cookies We Use</h2>
              
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Essential Cookies</h3>
                <p className="text-gray-700 mb-3">
                  These cookies are necessary for the website to function properly. They enable core functionality 
                  such as security, network management, and accessibility.
                </p>
                <p className="text-gray-700"><strong>Examples:</strong> Session cookies, authentication tokens, shopping cart cookies</p>
                <p className="text-gray-700 mt-2"><strong>Duration:</strong> Session or persistent (up to 1 year)</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Performance Cookies</h3>
                <p className="text-gray-700 mb-3">
                  These cookies collect information about how visitors use our website, such as which pages are 
                  most visited and if they encounter error messages.
                </p>
                <p className="text-gray-700"><strong>Examples:</strong> Google Analytics, page view counts, load times</p>
                <p className="text-gray-700 mt-2"><strong>Duration:</strong> Session or up to 2 years</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Functionality Cookies</h3>
                <p className="text-gray-700 mb-3">
                  These cookies allow the website to remember choices you make and provide enhanced, personalized 
                  features.
                </p>
                <p className="text-gray-700"><strong>Examples:</strong> Language preferences, region settings, wishlist items</p>
                <p className="text-gray-700 mt-2"><strong>Duration:</strong> Up to 1 year</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Targeting/Advertising Cookies</h3>
                <p className="text-gray-700 mb-3">
                  These cookies are used to track browsing habits and deliver relevant advertisements based on 
                  your interests.
                </p>
                <p className="text-gray-700"><strong>Examples:</strong> Facebook Pixel, Google Ads, retargeting ads</p>
                <p className="text-gray-700 mt-2"><strong>Duration:</strong> Up to 90 days</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Third-Party Cookies</h2>
              <p className="text-gray-700 mb-4">
                Some cookies are placed by third-party services that appear on our pages. We use the following 
                third-party services:
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300 mb-6">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border border-gray-300 px-4 py-3 text-left">Provider</th>
                      <th className="border border-gray-300 px-4 py-3 text-left">Purpose</th>
                      <th className="border border-gray-300 px-4 py-3 text-left">Privacy Policy</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Google Analytics</td>
                      <td className="border border-gray-300 px-4 py-3">Website analytics and performance tracking</td>
                      <td className="border border-gray-300 px-4 py-3"><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Privacy Policy</a></td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Facebook</td>
                      <td className="border border-gray-300 px-4 py-3">Advertising and conversion tracking</td>
                      <td className="border border-gray-300 px-4 py-3"><a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Privacy Policy</a></td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-3">Stripe</td>
                      <td className="border border-gray-300 px-4 py-3">Payment processing</td>
                      <td className="border border-gray-300 px-4 py-3"><a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Privacy Policy</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. How Long Do Cookies Last?</h2>
              <p className="text-gray-700 mb-4">
                Cookies can be either session cookies or persistent cookies:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li><strong>Session Cookies:</strong> Deleted when you close your browser. They help remember your 
                actions during a single browsing session.</li>
                <li><strong>Persistent Cookies:</strong> Remain on your device for a set period or until manually 
                deleted. They help recognize you when you return to the website.</li>
              </ul>
              <p className="text-gray-700">
                Most cookies expire within 24 hours to 2 years, depending on their purpose.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Managing Your Cookies</h2>
              <p className="text-gray-700 mb-4">
                You have several options for managing cookies:
              </p>
              
              <div className="bg-blue-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-3">Browser Settings</h3>
                <p className="text-blue-800 mb-3">
                  Most browsers allow you to block or delete cookies through their settings. Here's how:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-blue-800">
                  <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies</li>
                  <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies</li>
                  <li><strong>Safari:</strong> Preferences → Privacy → Cookies</li>
                  <li><strong>Edge:</strong> Settings → Cookies and site permissions</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold text-green-900 mb-3">Browser Extensions</h3>
                <p className="text-green-800">
                  You can also use browser extensions like Ghostery or Privacy Badger to manage cookies across websites.
                </p>
              </div>

              <div className="bg-yellow-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-yellow-900 mb-3">Important Note</h3>
                <p className="text-yellow-800">
                  Disabling cookies may affect the functionality of our website. Some features may not work 
                  properly, and you may need to log in again each time you visit.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Do Not Track</h2>
              <p className="text-gray-700 mb-4">
                We respect "Do Not Track" browser settings. When we detect a DNT signal, we do not track or 
                store personal information. However, some third-party services may still track you even when 
                DNT is enabled.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Local Storage</h2>
              <p className="text-gray-700 mb-4">
                In addition to cookies, we use local storage to save information on your device. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li><strong>Wishlist:</strong> Items you save to your wishlist</li>
                <li><strong>Shopping Cart:</strong> Items in your cart (for guest users)</li>
                <li><strong>Preferences:</strong> Your display preferences and settings</li>
                <li><strong>Cached Data:</strong> To speed up page loading</li>
              </ul>
              <p className="text-gray-700">
                Local storage data persists until you clear it through your browser settings.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Mobile Devices</h2>
              <p className="text-gray-700 mb-4">
                If you access our website through a mobile device, similar technologies may be used. This includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>Mobile browser cookies and local storage</li>
                <li>Device identifiers for analytics</li>
                <li>App-specific storage (if using our mobile app)</li>
              </ul>
              <p className="text-gray-700">
                You can manage these through your device settings or by uninstalling our app.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Updates to This Policy</h2>
              <p className="text-gray-700 mb-4">
                We may update this Cookie Policy from time to time to reflect changes in our practices or 
                for legal, operational, or regulatory reasons.
              </p>
              <p className="text-gray-700">
                We encourage you to review this page periodically for the latest information on our cookie practices.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have questions about our use of cookies or this Cookie Policy, please contact us:
              </p>
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="text-gray-700"><strong>Clothify</strong></p>
                <p className="text-gray-700">Shop 123, Dolmen Mall</p>
                <p className="text-gray-700">Clifton, Karachi, Pakistan</p>
                <p className="text-gray-700">Email: <a href="mailto:privacy@clothify.pk" className="text-blue-600 hover:underline">privacy@clothify.pk</a></p>
                <p className="text-gray-700">Phone: 021-1234567</p>
              </div>
            </section>

            <section className="bg-blue-50 rounded-lg p-6">
              <h2 className="text-xl font-bold text-blue-900 mb-3">Summary</h2>
              <p className="text-blue-800">
                We use cookies to enhance your experience, analyze site traffic, and personalize content. You can 
                manage cookies through your browser settings. By continuing to use our site, you consent to our 
                use of cookies as described in this policy.
              </p>
              <p className="text-blue-800 mt-3">
                For more information, please also see our <Link to="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</Link>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CookiePolicy;
