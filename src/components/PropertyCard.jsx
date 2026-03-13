import React from 'react';

const PropertyCard = ({ city, bedrooms, bathrooms, sqft }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4">
      <h2 className="text-xl font-semibold mb-2">{city}</h2>
      <p className="text-gray-600">
        {bedrooms} bed{bedrooms > 1 ? 's' : ''} · {bathrooms} bath{bathrooms > 1 ? 's' : ''}
      </p>
      <p className="text-gray-600">{sqft} sqft</p>
    </div>
  );
};

export default PropertyCard;
