import React from 'react';
import PropertyCard from './PropertyCard';

const PropertyGrid = ({ properties }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((prop, idx) => (
          <PropertyCard key={idx} {...prop} />
        ))}
      </div>
    </div>
  );
};

export default PropertyGrid;
