import React, { useState } from 'react';
import { predictPrice } from '../services/api';

const SearchFilters = () => {
  const [city, setCity] = useState('');
  const [area, setArea] = useState(1500);
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [age, setAge] = useState(5);
  const [parking, setParking] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [predictedPrice, setPredictedPrice] = useState(null);

  const formatPrice = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setPredictedPrice(null);

    if (!city.trim()) {
      setError('Please enter a city.');
      return;
    }

    if (Number(area) <= 0 || Number(bedrooms) <= 0 || Number(bathrooms) <= 0) {
      setError('Area, bedrooms, and bathrooms must be greater than 0.');
      return;
    }

    if (Number(age) < 0 || Number(parking) < 0) {
      setError('Age and parking cannot be negative.');
      return;
    }

    try {
      setLoading(true);
      const response = await predictPrice({
        city: city.trim(),
        area: Number(area),
        bedrooms: Number(bedrooms),
        bathrooms: Number(bathrooms),
        age: Number(age),
        parking: Number(parking),
      });

      const value = Number(response?.data?.predicted_price);
      if (!Number.isFinite(value)) {
        throw new Error('Invalid prediction response');
      }

      setPredictedPrice(value);
    } catch (apiError) {
      console.error(apiError);
      setError('Prediction failed. Please check backend server and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl rounded-2xl bg-white/95 p-6 shadow-2xl ring-1 ring-gray-200">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-gray-700">City</label>
          <input
            type="text"
            placeholder="e.g. Gurgaon"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Bedrooms</label>
          <input
            type="number"
            min="1"
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Bathrooms</label>
          <input
            type="number"
            min="1"
            value={bathrooms}
            onChange={(e) => setBathrooms(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-gray-700">Area (sq ft)</label>
          <input
            type="number"
            min="1"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Age of House (years)</label>
          <input
            type="number"
            min="0"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Parking Spaces</label>
          <input
            type="number"
            min="0"
            value={parking}
            onChange={(e) => setParking(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {loading ? 'Predicting...' : 'Predict Price'}
          </button>
        </div>
      </form>

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {predictedPrice !== null && (
        <div className="mt-5 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-left shadow-sm">
          <p className="text-sm font-medium text-green-700">Prediction Result</p>
          <p className="mt-1 text-2xl font-bold text-green-900">
            Predicted Price: {formatPrice(predictedPrice)}
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;
