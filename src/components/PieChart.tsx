// filepath: src/components/PieChart.tsx
import React from "react";
import type { PlanNode } from "../util/types";

interface PieChartProps {
  plan: PlanNode;
  setIndex: (index: number) => void;
}

const PieChart: React.FC<PieChartProps> = ({ plan, setIndex  }) => {
  // Calculate data for pie chart
  const chartData = plan.trnsDetails.map((trns) => ({
    trnsId: trns.trnsId,
    name: trns.name,
    count: trns.context.reduce(
      (sum, ctx) => sum + ctx.dataAssignments.length,
      0
    ),
  }));

  const totalCount = chartData.reduce((sum, item) => sum + item.count, 0);

  // Color palette
  const colors = [
    { bg: "bg-blue-500", fill: "#3B82F6", text: "text-blue-500", border: "border-blue-500" },
    { bg: "bg-green-500", fill: "#10B981", text: "text-green-500", border: "border-green-500" },
    { bg: "bg-yellow-500", fill: "#F59E0B", text: "text-yellow-500", border: "border-yellow-500" },
    { bg: "bg-red-500", fill: "#EF4444", text: "text-red-500", border: "border-red-500" },
    { bg: "bg-purple-500", fill: "#8B5CF6", text: "text-purple-500", border: "border-purple-500" },
    { bg: "bg-pink-500", fill: "#EC4899", text: "text-pink-500", border: "border-pink-500" },
  ];

  // Calculate percentages and angles for pie chart
  let cumulativeAngle = 0;
  const segments = chartData.map((item, index) => {
    const percentage = totalCount > 0 ? (item.count / totalCount) * 100 : 0;
    const angle = (item.count / totalCount) * 360;
    const startAngle = cumulativeAngle;
    cumulativeAngle += angle;
    
    return {
      ...item,
      percentage,
      startAngle,
      endAngle: cumulativeAngle,
      color: colors[index % colors.length],
    };
  });

  // Create SVG path for pie segments
  const createPieSegment = (centerX: number, centerY: number, radius: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(centerX, centerY, radius, endAngle);
    const end = polarToCartesian(centerX, centerY, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    
    return [
      "M", centerX, centerY,
      "L", start.x, start.y,
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      "Z"
    ].join(" ");
  };

  const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  return (
    <div className="max-w-sm w-full bg-white rounded-lg shadow-sm dark:bg-gray-800 p-4 md:p-6">
      <div className="flex justify-between items-start w-full">
        <div className="flex-col items-center">
          <div className="flex items-center mb-1">
            <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white me-1">
              {plan.name}
            </h5>
            <svg
              className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer ms-1"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm0 16a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm1-5.034V12a1 1 0 0 1-2 0v-1.418a1 1 0 0 1 1.038-.999 1.436 1.436 0 0 0 1.488-1.441 1.501 1.501 0 1 0-3-.116.986.986 0 0 1-1.037.961 1 1 0 0 1-.96-1.037A3.5 3.5 0 1 1 11 11.466Z" />
            </svg>
          </div>
          <p className="text-sm font-normal text-gray-500 dark:text-gray-400">
            Transaction distribution
          </p>
        </div>
        <button
          className="inline-flex items-center justify-center text-gray-500 w-8 h-8 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm"
          type="button"
        >
          <svg
            className="w-3.5 h-3.5 text-gray-800 dark:text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 16 3"
          >
            <path d="M2 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.041 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM14 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
          </svg>
        </button>
      </div>

      {/* Pie Chart */}
      <div className="py-6 flex flex-col items-center">
        <div className="relative">
          <svg width="200" height="200" className="transform rotate-0">
            {segments.map((segment, index) => (
              <path
                key={segment.trnsId}
                d={createPieSegment(100, 100, 80, segment.startAngle, segment.endAngle)}
                fill={segment.color.fill}
                stroke="white"
                strokeWidth="2"
                className="hover:opacity-80 cursor-pointer"
                onClick={() => setIndex(index)}
              />
            ))}
            {/* Center circle */}
            <circle
              cx="100"
              cy="100"
              r="30"
              className="fill-white dark:fill-gray-800"
            />
            <text
              x="100"
              y="95"
              textAnchor="middle"
              className="text-lg font-bold fill-gray-900 dark:fill-white"
            >
              {totalCount}
            </text>
            <text
              x="100"
              y="110"
              textAnchor="middle"
              className="text-xs fill-gray-500 dark:fill-gray-400"
            >
              Total
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-4 space-y-2 w-full">
          {segments.map((segment, index) => (
            <div 
              key={segment.trnsId} 
              className="flex items-center justify-between cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded transition-colors"
              onClick={() => setIndex(index)}
            >
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-sm me-2 ${segment.color.bg}`}></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Trns-ID: {segment.trnsId}
                </span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {segment.count}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                  ({segment.percentage.toFixed(1)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PieChart;