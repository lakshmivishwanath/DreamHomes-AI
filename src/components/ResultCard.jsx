import React from 'react';

const formatINR = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

const ResultCard = ({ predictedPrice, errorMessage }) => {
  if (errorMessage) {
    return (
      <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 shadow-sm">
        {errorMessage}
      </div>
    );
  }

  if (predictedPrice === null) {
    return null;
  }

  return (
    <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
        Estimated Value
      </p>
      <p className="mt-2 text-2xl font-bold text-emerald-900">
        Predicted Price: {formatINR(predictedPrice)}
      </p>
    </div>
  );
};

export default ResultCard;
