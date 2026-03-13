import React, { useState } from 'react';
import { predictPrice } from '../services/api';
import ResultCard from './ResultCard';

const initialForm = {
  city: '',
  area: 1500,
  bedrooms: 3,
  bathrooms: 2,
  age: 5,
  parking: 1,
};

const PredictionForm = () => {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [predictedPrice, setPredictedPrice] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setPredictedPrice(null);

    if (!formData.city.trim()) {
      setErrorMessage('Please enter a city.');
      return;
    }

    if (
      Number(formData.area) <= 0 ||
      Number(formData.bedrooms) <= 0 ||
      Number(formData.bathrooms) <= 0
    ) {
      setErrorMessage('Area, bedrooms, and bathrooms must be greater than 0.');
      return;
    }

    if (Number(formData.age) < 0 || Number(formData.parking) < 0) {
      setErrorMessage('Age and parking cannot be negative.');
      return;
    }

    try {
      setLoading(true);
      const response = await predictPrice({
        city: formData.city.trim(),
        area: Number(formData.area),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        age: Number(formData.age),
        parking: Number(formData.parking),
      });

      const value = Number(response.data.predicted_price);
      if (!Number.isFinite(value)) {
        throw new Error('Invalid prediction response');
      }
      setPredictedPrice(value);
    } catch (error) {
      console.error(error);
      const backendMessage =
        error.response?.data?.error ||
        error.response?.data?.detail ||
        error.response?.data?.message ||
        (error.request
          ? 'Could not reach backend at http://127.0.0.1:8000. Start Django server and try again.'
          : 'Prediction failed. Please check backend server.');
      setErrorMessage(backendMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-2xl md:p-7">
      <form className="grid grid-cols-1 gap-4 md:grid-cols-2" onSubmit={onSubmit}>
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">City</label>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none ring-0 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            name="city"
            onChange={onChange}
            placeholder="e.g. Gurgaon"
            type="text"
            value={formData.city}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Bedrooms</label>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            min="1"
            name="bedrooms"
            onChange={onChange}
            type="number"
            value={formData.bedrooms}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Bathrooms</label>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            min="1"
            name="bathrooms"
            onChange={onChange}
            type="number"
            value={formData.bathrooms}
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-medium text-slate-700">Area (sq ft)</label>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            min="200"
            name="area"
            onChange={onChange}
            type="number"
            value={formData.area}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Age of House (years)</label>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            min="0"
            name="age"
            onChange={onChange}
            type="number"
            value={formData.age}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Parking Spaces</label>
          <input
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            min="0"
            name="parking"
            onChange={onChange}
            type="number"
            value={formData.parking}
          />
        </div>

        <div className="md:col-span-2">
          <button
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
            disabled={loading}
            type="submit"
          >
            {loading ? 'Predicting...' : 'Predict Price'}
          </button>
        </div>
      </form>

      <ResultCard errorMessage={errorMessage} predictedPrice={predictedPrice} />
    </div>
  );
};

export default PredictionForm;
