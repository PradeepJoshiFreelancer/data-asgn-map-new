import React from "react";
import type { TrnsDetailNode } from "../util/types";

interface ContextPieChartProps {
  transaction: TrnsDetailNode;
  setContextIndex: (index: number) => void;
}

const ContextPieChart: React.FC<ContextPieChartProps> = ({ transaction, setContextIndex }) => {
  // Calculate data for pie chart based on contexts
  const chartData = transaction.context.map((ctx, index) => ({
    contextId: ctx.name,
    index,
    count: ctx.dataAssignments.length,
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
    { bg: "bg-indigo-500", fill: "#6366F1", text: "text-indigo-500", border: "border-indigo-500" },
    { bg: "bg-gray-500", fill: "#6B7280", text: "text-gray-500", border: "border-gray-500" },
  ];

  // Calculate percentages and angles for pie chart
  let cumulativeAngle = 0;
  const segments = chartData.map((item, index) => {
    const percentage = totalCount > 0 ? (item.count / totalCount) * 100 : 0;
    const angle = totalCount > 0 ? (item.count / totalCount) * 360 : 0;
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
    <div className="w-full max-w-sm bg-white rounded-lg shadow-sm dark:bg-gray-800 p-4 md:p-6">
      <div className="flex justify-between items-start w-full mb-4">
        <div className="flex-col items-center">
          <div className="flex items-center mb-1">
            <h5 className="text-lg font-bold leading-none text-gray-900 dark:text-white me-1">
              {transaction.name}
            </h5>
          </div>
          <p className="text-sm font-normal text-gray-500 dark:text-gray-400">
            Context distribution
          </p>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="py-4 flex flex-col items-center">
        <div className="relative">
          <svg width="160" height="160" className="transform rotate-0">
            {segments.map((segment) => (
              <path
                key={segment.contextId}
                d={createPieSegment(80, 80, 60, segment.startAngle, segment.endAngle)}
                fill={segment.color.fill}
                stroke="white"
                strokeWidth="2"
                className="hover:opacity-80 cursor-pointer"
                onClick={() => setContextIndex(segment.index)}
              />
            ))}
            {/* Center circle */}
            <circle
              cx="80"
              cy="80"
              r="25"
              className="fill-white dark:fill-gray-800"
            />
            <text
              x="80"
              y="75"
              textAnchor="middle"
              className="text-sm font-bold fill-gray-900 dark:fill-white"
            >
              {totalCount}
            </text>
            <text
              x="80"
              y="88"
              textAnchor="middle"
              className="text-xs fill-gray-500 dark:fill-gray-400"
            >
              Total
            </text>
          </svg>
        </div>

        {/* Legend */}
        <div className="mt-3 space-y-1 w-full">
          {segments.map((segment) => (
            <div 
              key={segment.contextId} 
              className="flex items-center justify-between cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded transition-colors"
              onClick={() => setContextIndex(segment.index)}
            >
              <div className="flex items-center">
                <div className={`w-2 h-2 rounded-sm me-2 ${segment.color.bg}`}></div>
                <span className="text-xs text-gray-700 dark:text-gray-300">
                  Ctx: {segment.contextId}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-gray-900 dark:text-white">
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

export default ContextPieChart;