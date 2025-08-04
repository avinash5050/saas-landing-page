'use client';

import { FaBolt, FaLock, FaCloud, FaMobileAlt, FaChartLine, FaHeadset } from 'react-icons/fa';

const features = [
  {
    icon: <FaBolt className="text-blue-600 text-3xl" />,
    title: "Fast Performance",
    description: "Optimized for speed to help you get more done in less time.",
  },
  {
    icon: <FaLock className="text-blue-600 text-3xl" />,
    title: "Secure Platform",
    description: "Top-grade security to keep your data and users safe.",
  },
  {
    icon: <FaCloud className="text-blue-600 text-3xl" />,
    title: "Cloud Sync",
    description: "Sync data across devices and access your tools anywhere.",
  },
  {
    icon: <FaMobileAlt className="text-blue-600 text-3xl" />,
    title: "Mobile Friendly",
    description: "Fully responsive, works perfectly on any device.",
  },
  {
    icon: <FaChartLine className="text-blue-600 text-3xl" />,
    title: "Analytics",
    description: "Track performance with built-in, real-time analytics.",
  },
  {
    icon: <FaHeadset className="text-blue-600 text-3xl" />,
    title: "24/7 Support",
    description: "We're here for you any time, any day, via chat or email.",
  },
];

export function Feature() {
  return (
    <section id="features" className="py-20 bg-white px-4 md:px-16">
      <h2 className="text-4xl font-bold text-center mb-12">Powerful Features to Grow Faster</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {features.map((feature, index) => (
          <div key={index} className="p-6 border rounded-2xl hover:shadow-xl transition bg-gray-50 text-center">
            <div className="mb-4 flex justify-center">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
