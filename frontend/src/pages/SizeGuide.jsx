import { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const sizeCharts = {
  tops: {
    title: 'Tops, Shirts & T-Shirts',
    headers: ['Size', 'Chest (in)', 'Waist (in)', 'Length (in)'],
    rows: [
      ['XS', '32-34', '26-28', '26'],
      ['S', '34-36', '28-30', '27'],
      ['M', '38-40', '30-32', '28'],
      ['L', '42-44', '32-34', '29'],
      ['XL', '46-48', '36-38', '30'],
      ['XXL', '50-52', '40-42', '31'],
    ]
  },
  bottoms: {
    title: 'Pants, Jeans & Shorts',
    headers: ['Size', 'Waist (in)', 'Hip (in)', 'Inseam (in)'],
    rows: [
      ['XS', '26-28', '32-34', '30'],
      ['S', '28-30', '34-36', '30'],
      ['M', '30-32', '36-38', '31'],
      ['L', '32-34', '38-40', '31'],
      ['XL', '36-38', '42-44', '32'],
      ['XXL', '40-42', '46-48', '32'],
    ]
  },
  women: {
    title: "Women's Clothing",
    headers: ['Size', 'Bust (in)', 'Waist (in)', 'Hip (in)'],
    rows: [
      ['XS (0-2)', '32-33', '24-25', '34-35'],
      ['S (4-6)', '34-35', '26-27', '36-37'],
      ['M (8-10)', '36-37', '28-29', '38-39'],
      ['L (12-14)', '39-40', '31-32', '41-42'],
      ['XL (16-18)', '42-44', '34-36', '44-46'],
    ]
  },
  footwear: {
    title: 'Footwear',
    headers: ['EU Size', 'US Size', 'UK Size', 'Foot Length (cm)'],
    rows: [
      ['38', '6', '5', '23.5'],
      ['39', '7', '6', '24.5'],
      ['40', '8', '7', '25'],
      ['41', '9', '8', '26'],
      ['42', '10', '9', '27'],
      ['43', '11', '10', '28'],
      ['44', '12', '11', '29'],
    ]
  },
  accessories: {
    title: 'Belts',
    headers: ['Size', 'Waist (in)', 'Waist (cm)'],
    rows: [
      ['XS', '26-28', '66-71'],
      ['S', '28-30', '71-76'],
      ['M', '32-34', '81-86'],
      ['L', '36-38', '91-97'],
      ['XL', '40-42', '102-107'],
    ]
  }
};

const measurementTips = [
  {
    title: 'How to Measure Your Chest',
    description: 'Measure around the fullest part of your chest, keeping the tape horizontal and parallel to the ground.',
    icon: '📏'
  },
  {
    title: 'How to Measure Your Waist',
    description: 'Measure around your natural waistline, keeping the tape comfortably loose. This is typically the narrowest part of your torso.',
    icon: '📐'
  },
  {
    title: 'How to Measure Your Hips',
    description: 'Measure around the fullest part of your hips and buttocks, keeping the tape horizontal.',
    icon: '📊'
  },
  {
    title: 'How to Measure Your Inseam',
    description: 'Measure from the crotch seam to the bottom of the leg along the inner seam of your pants.',
    icon: '📏'
  }
];

const SizeGuide = () => {
  const [activeChart, setActiveChart] = useState('tops');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow">
        <div className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold mb-4">Size Guide</h1>
            <p className="text-xl text-gray-300">
              Find your perfect fit with our comprehensive size charts
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <div className="flex items-start">
              <span className="text-2xl mr-4">💡</span>
              <div>
                <h3 className="font-semibold text-lg text-yellow-800 mb-2">Tips for Finding Your Size</h3>
                <ul className="text-yellow-800 space-y-1">
                  <li>• Take your measurements wearing minimal clothing</li>
                  <li>• Use a flexible measuring tape for accuracy</li>
                  <li>• If between sizes, we recommend sizing up for a comfortable fit</li>
                  <li>• Check the product description for any specific fit notes</li>
                </ul>
              </div>
            </div>
          </div>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Measure</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {measurementTips.map((tip, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-6">
                  <span className="text-4xl mb-4 block">{tip.icon}</span>
                  <h3 className="font-semibold text-lg mb-2">{tip.title}</h3>
                  <p className="text-gray-600">{tip.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Size Charts</h2>
            <div className="flex flex-wrap gap-3 mb-6">
              {Object.keys(sizeCharts).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveChart(key)}
                  className={`px-6 py-3 rounded-lg font-medium transition ${
                    activeChart === key
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {sizeCharts[key].title}
                </button>
              ))}
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-900 text-white px-6 py-4">
                <h3 className="text-xl font-semibold">{sizeCharts[activeChart].title}</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      {sizeCharts[activeChart].headers.map((header, index) => (
                        <th
                          key={index}
                          className="px-6 py-3 text-left text-sm font-semibold text-gray-700"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {sizeCharts[activeChart].rows.map((row, rowIndex) => (
                      <tr key={rowIndex} className="hover:bg-gray-50">
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex} className="px-6 py-4 text-gray-700">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">International Size Conversion</h2>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">US</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">UK</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">EU</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">PK/BD</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50"><td className="px-6 py-4">XS</td><td className="px-6 py-4">6-8</td><td className="px-6 py-4">34-36</td><td className="px-6 py-4">Small</td></tr>
                    <tr className="hover:bg-gray-50"><td className="px-6 py-4">S</td><td className="px-6 py-4">8-10</td><td className="px-6 py-4">36-38</td><td className="px-6 py-4">Medium</td></tr>
                    <tr className="hover:bg-gray-50"><td className="px-6 py-4">M</td><td className="px-6 py-4">10-12</td><td className="px-6 py-4">38-40</td><td className="px-6 py-4">Large</td></tr>
                    <tr className="hover:bg-gray-50"><td className="px-6 py-4">L</td><td className="px-6 py-4">12-14</td><td className="px-6 py-4">40-42</td><td className="px-6 py-4">X-Large</td></tr>
                    <tr className="hover:bg-gray-50"><td className="px-6 py-4">XL</td><td className="px-6 py-4">14-16</td><td className="px-6 py-4">42-44</td><td className="px-6 py-4">XX-Large</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="bg-gray-100 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Still Unsure About Your Size?</h2>
            <p className="text-gray-700 mb-6">
              Our customer service team is here to help! We can provide personalized size recommendations based on your measurements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
              >
                Chat with Us
              </Link>
              <a
                href="mailto:sizing@fashionstore.pk"
                className="border-2 border-gray-900 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 hover:text-white transition text-center"
              >
                Email Us
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SizeGuide;
