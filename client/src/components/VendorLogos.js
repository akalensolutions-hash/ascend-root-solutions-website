import React from 'react';

const VendorLogos = () => {
  const vendors = [
    { name: 'React', color: 'bg-blue-100 text-blue-600' },
    { name: 'Node.js', color: 'bg-green-100 text-green-600' },
    { name: 'MySQL', color: 'bg-orange-100 text-orange-600' },
    { name: 'AWS', color: 'bg-yellow-100 text-yellow-600' },
    { name: 'Docker', color: 'bg-blue-100 text-blue-600' },
    { name: 'Kubernetes', color: 'bg-purple-100 text-purple-600' }
  ];

  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-600 mb-4">Technologies We Use</h3>
          <p className="text-gray-500">Built with industry-leading tools and frameworks</p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8">
          {vendors.map((vendor, index) => (
            <div
              key={index}
              className={`px-6 py-3 rounded-lg font-semibold text-lg ${vendor.color}`}
            >
              {vendor.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VendorLogos;
