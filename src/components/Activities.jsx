import React from "react";

const COLORS = ["#0f766e", "#84cc16", "#facc15", "#fbbf24", "#d1d5db"];

export default function Activities({ activities }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 w-128 mx-0">
      <h2 className="text-lg font-semibold mb-4">Professional Activities</h2>

      {/* Stacked Bar */}
      <div className="flex w-full h-8 rounded-2xl overflow-hidden mb-3">
        {activities.map((act, index) => (
          <div
            key={index}
            style={{
              width: `${act.percent}%`,
              backgroundColor: COLORS[index % COLORS.length],
            }}
            className="flex items-center justify-center text-white text-xs font-semibold"
          ></div>
        ))}
      </div>

      {/* Percentages Below */}
      <div className="flex justify-between text-sm font-semibold text-gray-800">
        {activities.map((act, index) => (
          <span key={index}>{act.percent}%</span>
        ))}
      </div>
    </div>
  );
}
