import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const TermsOfService = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow">
        <div className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
            <p className="text-xl text-gray-300">
              Last updated: March 2025
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
              <p className="text-gray-700 mb-4">
                Welcome to Clothify. These Terms of Service ("Terms") govern your use of the Clothify website 
                and services operated by Clothify ("we," "us," or "our").
              </p>
              <p className="text-gray-700 mb-4">
                By accessing or using our website, you agree to be bound by these Terms. If you disagree with 
                any part of the terms, you may not access the website or use our services.
              </p>
              <p className="text-gray-700">
                By creating an account or making a purchase, you confirm that you are at least 18 years old 
                or have the consent of a parent or guardian.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. General Conditions</h2>
              <p className="text-gray-700 mb-4">
                We reserve the right to refuse service to anyone for any reason at any time.
              </p>
              <p className="text-gray-700 mb-4">
                You understand that your content (excluding payment information) may be transferred unencrypted 
                and involve transmissions over various networks and changes to conform to technical requirements.
              </p>
              <p className="text-gray-700">
                You agree not to reproduce, duplicate, copy, sell, resell, or exploit any portion of the 
                service without express written permission by us.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Products and Services</h2>
              <p className="text-gray-700 mb-4">
                All products and services are subject to availability. We reserve the right to limit quantities, 
                discontinue products, or make changes to specifications without notice.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Pricing:</strong> All prices are in Pakistani Rupees (PKR) and are subject to change 
                without notice. We make every effort to display accurate pricing, but errors may occur.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Colors:</strong> We have made every effort to display accurate colors of products. 
                We cannot guarantee that your device's display will accurately reflect the true color.
              </p>
              <p className="text-gray-700">
                <strong>Product Descriptions:</strong> We strive to provide accurate descriptions. However, 
                we do not warrant that product descriptions are accurate, complete, or error-free.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Orders and Payment</h2>
              <p className="text-gray-700 mb-4">
                By placing an order, you agree to provide current, complete, and accurate purchase and account 
                information.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Payment Methods:</strong> We accept Cash on Delivery, Credit Cards, Debit Cards, 
                JazzCash, EasyPaisa, and Bank Transfers.
              </p>
              <p className="text-gray-700 mb-4">
                <strong>Order Confirmation:</strong> We reserve the right to cancel or refuse any order for 
                any reason, including limitation of quantities available, inaccuracies in product or pricing 
                information, or problems with credit card verification.
              </p>
              <p className="text-gray-700">
                <strong>Cash on Delivery:</strong> A COD fee of PKR 150 applies to orders under PKR 1,000. 
                Orders above PKR 1,000 have free COD.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Shipping and Delivery</h2>
              <p className="text-gray-700 mb-4">
                Shipping rates and estimated delivery times vary based on location and shipping method selected. 
                For detailed information, please see our <Link to="/shipping" className="text-blue-600 hover:underline">Shipping Information</Link> page.
              </p>
              <p className="text-gray-700 mb-4">
                Risk of loss and title for items purchased pass to you upon delivery to the carrier. We are not 
                responsible for delays caused by customs or events beyond our control.
              </p>
              <p className="text-gray-700">
                <strong>Free Shipping:</strong> Orders above PKR 21,000 qualify for free standard shipping within Pakistan.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Returns and Refunds</h2>
              <p className="text-gray-700 mb-4">
                Please review our <Link to="/returns" className="text-blue-600 hover:underline">Returns & Exchanges</Link> policy, which forms part of these Terms.
              </p>
              <p className="text-gray-700 mb-4">
                Returns are accepted within 30 days of delivery. Items must be unworn, unwashed, and have all 
                original tags attached. Final sale items cannot be returned.
              </p>
              <p className="text-gray-700">
                Refunds are processed within 5-7 business days after receiving the returned item. The refund 
                will be credited to your original payment method.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Account Responsibilities</h2>
              <p className="text-gray-700 mb-4">
                If you create an account, you are responsible for maintaining the confidentiality of your account 
                and password. You agree to accept responsibility for all activities that occur under your account.
              </p>
              <p className="text-gray-700 mb-4">
                You agree to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>Provide accurate and current information</li>
                <li>Notify us immediately of any unauthorized access</li>
                <li>Not share your account credentials with others</li>
                <li>Use the service only for lawful purposes</li>
                <li>Not interfere with the proper functioning of the website</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Intellectual Property</h2>
              <p className="text-gray-700 mb-4">
                The website and its original content, features, and functionality are owned by Clothify and are 
                protected by international copyright, trademark, patent, trade secret, and other intellectual 
                property laws.
              </p>
              <p className="text-gray-700">
                You may not use our trademarks, logos, or branding without our express written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. User Comments and Feedback</h2>
              <p className="text-gray-700 mb-4">
                If you submit comments, feedback, suggestions, or other submissions, you grant us the right to 
                use, copy, modify, and distribute them in any way without obligation or compensation to you.
              </p>
              <p className="text-gray-700">
                You agree that your submissions will not violate any third-party rights, including copyright, 
                trademark, privacy, or personal rights.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Prohibited Uses</h2>
              <p className="text-gray-700 mb-4">
                You may not use our service for any illegal or unauthorized purpose. You agree not to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                <li>Violate any laws in your jurisdiction</li>
                <li>Submit false or misleading information</li>
                <li>Interfere with or disrupt the website</li>
                <li>Attempt to gain unauthorized access</li>
                <li>Use automated systems without permission</li>
                <li>Harvest user information without consent</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Disclaimer of Warranties</h2>
              <p className="text-gray-700 mb-4">
                YOUR USE OF THE SERVICE IS AT YOUR SOLE RISK. THE SERVICE IS PROVIDED ON AN "AS IS" AND 
                "AS AVAILABLE" BASIS.
              </p>
              <p className="text-gray-700">
                We do not warrant that the service will be uninterrupted, secure, or error-free. We do not 
                warrant that results from using the service will be accurate or reliable.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Limitation of Liability</h2>
              <p className="text-gray-700 mb-4">
                To the maximum extent permitted by law, Clothify shall not be liable for any indirect, incidental, 
                special, consequential, or punitive damages resulting from your use of the service.
              </p>
              <p className="text-gray-700">
                Our total liability shall not exceed the amount paid by you for the product or service in 
                question.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Indemnification</h2>
              <p className="text-gray-700">
                You agree to indemnify, defend, and hold harmless Clothify and our affiliates, partners, officers, 
                directors, agents, and employees from any claims, liabilities, damages, losses, or expenses 
                arising from your use of the service or violation of these Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Governing Law</h2>
              <p className="text-gray-700 mb-4">
                These Terms shall be governed by and construed in accordance with the laws of Pakistan. Any 
                disputes shall be subject to the exclusive jurisdiction of the courts of Karachi, Pakistan.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Changes to Terms</h2>
              <p className="text-gray-700 mb-4">
                We reserve the right to modify or replace these Terms at any time. We will provide notice of 
                significant changes by posting the updated terms on this page with a new "Last updated" date.
              </p>
              <p className="text-gray-700">
                Your continued use of the service after any changes constitutes acceptance of the new Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">16. Contact Information</h2>
              <p className="text-gray-700 mb-4">
                Questions about these Terms should be sent to us at:
              </p>
              <div className="bg-gray-50 rounded-lg p-6">
                <p className="text-gray-700"><strong>Clothify</strong></p>
                <p className="text-gray-700">Shop 123, Dolmen Mall</p>
                <p className="text-gray-700">Clifton, Karachi, Pakistan</p>
                <p className="text-gray-700">Email: <a href="mailto:legal@clothify.pk" className="text-blue-600 hover:underline">legal@clothify.pk</a></p>
                <p className="text-gray-700">Phone: 021-1234567</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
