import React from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function Ratings({ doctor }) {
  if (!doctor) return null;

  const { rating, aiSummary, name, specialties } = doctor;

  const subRatings = [
    { label: "Wait Time", value: rating.waitTime },
    { label: "Bedside Manner", value: rating.bedsideManner },
    { label: "Clear Explanations", value: rating.clearExplanations },
  ];

  // Render stars dynamically
  const renderStars = (value) => {
    const fullStars = Math.floor(value);
    const halfStar = value % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} />
        ))}
        {halfStar && <FaStarHalfAlt />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} />
        ))}
      </>
    );
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 mr-0 mx-0 w-128">
      {/* Doctor Header */}
      <h2 className="text-2xl font-bold text-gray-900 mb-2">{name}</h2>
      <h4 className="text-base font-medium text-gray-600 mb-4">
        {specialties?.join(", ")}
      </h4>

      {/* Rating + AI Summary */}
      <div className="flex flex-col sm:flex-row items-stretch mb-6">
        {/* Overall Rating */}
        <div className="bg-[#defc03] text-black rounded-t-2xl sm:rounded-l-2xl sm:rounded-tr-none p-5 text-center w-full sm:w-32 flex flex-col justify-center">
          <h2 className="text-4xl font-extrabold">{rating.overall}</h2>
          <p className="text-xs text-gray-700 mt-1">{rating.reviews} reviews</p>
        </div>

        {/* AI Summary */}
        <div className="flex-1 bg-gray-50 border border-gray-200 rounded-b-2xl sm:rounded-r-2xl sm:rounded-bl-none p-5 text-sm text-gray-700 flex flex-col justify-center">
          <h3 className="font-bold text-gray-800 mb-2 text-xs tracking-wide">
            AI SUMMARY
          </h3>
          <p className="leading-relaxed">{aiSummary}</p>
        </div>
      </div>

      {/* Sub Ratings */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {subRatings.map((r, i) => (
          <div key={i} className="flex flex-col items-center">
            <p className="text-xs font-semibold mb-2 tracking-wide uppercase text-gray-600">
              {r.label}
            </p>
            <div
              className="flex items-center justify-center gap-1 text-yellow-400 mb-1"
              aria-label={`${r.value} out of 5 stars`}
            >
              {renderStars(r.value)}
            </div>
            <p className="text-base font-semibold text-gray-900">
              {r.value.toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
