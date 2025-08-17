import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

// Colors for the chart slices
const COLORS = ["#1d8b80", "#b7e000", "#ffd93b", "#8884d8"];

export default function VisitReasons({ reasons }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 w-128 mx-0">
      <h2 className="text-lg font-semibold mb-4">Top Patient Visit Reasons</h2>

      <div className="flex items-center gap-6">
        {/* Donut Chart */}
        <PieChart width={180} height={180}>
          <Pie
            data={reasons}
            dataKey="percent"
            nameKey="reason"
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={70}
          >
            {reasons.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>

        {/* Reason List */}
        <div className="flex-1 space-y-2">
          {reasons.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              {/* Colored dot + reason name */}
              <span className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></span>
                {item.reason}
              </span>

              {/* Percentage */}
              <span className="font-semibold">{item.percent}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
