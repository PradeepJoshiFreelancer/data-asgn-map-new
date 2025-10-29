import React from "react";
import type { PlanNode } from "../util/types";

interface BarChartProps {
    plans: PlanNode[];
}

const BarChart: React.FC<BarChartProps> = ({ plans }) => {
    // Calculate chart data
    const chartData = plans.map((plan) => ({
        planId: plan.id,
        planName: plan.name,
        transactions: plan.trnsDetails.map((trns) => ({
            trnsId: trns.trnsId,
            dataAssignmentCount: trns.context.reduce(
                (sum, ctx) => sum + ctx.dataAssignments.length,
                0
            ),
        })),
    }));

    // Get all unique transaction IDs for color mapping
    const allTrnsIds = [
        ...new Set(
            chartData.flatMap((plan) => plan.transactions.map((t) => t.trnsId))
        ),
    ];

    // Color palette for different transactions
    const colors = [
        "bg-blue-500",
        "bg-green-500",
        "bg-yellow-500",
        "bg-red-500",
        "bg-purple-500",
        "bg-pink-500",
        "bg-indigo-500",
        "bg-gray-500",
    ];

    // Find max count for scaling
    const maxCount = Math.max(
        ...chartData.flatMap((plan) =>
            plan.transactions.map((t) => t.dataAssignmentCount)
        )
    );

    return (
        <div className="max-w-6xl w-full bg-white rounded-lg shadow-sm dark:bg-gray-800 p-4 md:p-6 mx-auto">
            <div className="flex justify-between pb-4 mb-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center me-3">
                        <svg
                            className="w-6 h-6 text-gray-500 dark:text-gray-400"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 20 19"
                        >
                            <path d="M14.5 0A3.987 3.987 0 0 0 11 2.1a4.977 4.977 0 0 1 3.9 5.858A3.989 3.989 0 0 0 14.5 0ZM9 13h2a4 4 0 0 1 4 4v2H5v-2a4 4 0 0 1 4-4Z" />
                            <path d="M5 19h10v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2ZM5 7a5.008 5.008 0 0 1 4-4.9 3.988 3.988 0 1 0-3.9 5.859A4.974 4.974 0 0 1 5 7Zm5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm5-1h-.424a5.016 5.016 0 0 1-1.942 2.232A6.007 6.007 0 0 1 17 17h2a1 1 0 0 0 1-1v-2a5.006 5.006 0 0 0-5-5ZM5.424 9H5a5.006 5.006 0 0 0-5 5v2a1 1 0 0 0 1 1h2a6.007 6.007 0 0 1 4.366-5.768A5.016 5.016 0 0 1 5.424 9Z" />
                        </svg>
                    </div>
                    <div>
                        <h5 className="leading-none text-2xl font-bold text-gray-900 dark:text-white pb-1">
                            {chartData.reduce(
                                (sum, plan) =>
                                    sum +
                                    plan.transactions.reduce(
                                        (tSum, t) => tSum + t.dataAssignmentCount,
                                        0
                                    ),
                                0
                            )}
                        </h5>
                        <p className="text-sm font-normal text-gray-500 dark:text-gray-400">
                            Total data assignments across all plans
                        </p>
                    </div>
                </div>
                <div>
                    <span className="bg-green-100 text-green-800 text-xs font-medium inline-flex items-center px-2.5 py-1 rounded-md dark:bg-green-900 dark:text-green-300">
                        <svg
                            className="w-2.5 h-2.5 me-1.5"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 10 14"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 13V1m0 0L1 5m4-4 4 4"
                            />
                        </svg>
                        {chartData.length} Plans
                    </span>
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-6">
                {allTrnsIds.map((trnsId, index) => (
                    <div key={trnsId} className="flex items-center">
                        <div
                            className={`w-3 h-3 rounded-sm me-2 ${colors[index % colors.length]}`}
                        ></div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                            Trns-ID: {trnsId}
                        </span>
                    </div>
                ))}
            </div>

            {/* Chart */}
            <div className="relative h-80 bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <div className="flex h-full">
                    {/* Y-axis */}
                    <div className="flex flex-col justify-between h-full w-12 pr-2">
                        {Array.from({ length: 6 }, (_, i) => {
                            const value = Math.round((maxCount * (5 - i)) / 5);
                            return (
                                <div key={i} className="text-xs text-gray-600 dark:text-gray-400 text-right leading-none">
                                    {value}
                                </div>
                            );
                        })}
                    </div>
                    
                    {/* Chart area */}
                    <div className="flex-1 relative">
                        {/* Horizontal grid lines */}
                        <div className="absolute inset-0">
                            {Array.from({ length: 6 }, (_, i) => (
                                <div
                                    key={i}
                                    className="absolute w-full border-t border-gray-300 dark:border-gray-600 opacity-30"
                                    style={{ top: `${(i * 100) / 5}%` }}
                                />
                            ))}
                        </div>
                        
                        {/* Bars */}
                        <div className="flex items-end justify-around h-full relative z-10 px-2">
                            {chartData.map((plan) => (
                                <div key={plan.planId} className="flex flex-col items-center h-full">
                                    <div className="flex items-end space-x-1 h-full">
                                        {plan.transactions.map((trns) => {
                                            const colorIndex = allTrnsIds.indexOf(trns.trnsId);
                                            // Calculate height as percentage of available space (minus space for labels)
                                            const heightPercentage = maxCount > 0 ? (trns.dataAssignmentCount / maxCount) * 100 : 0;
                                            const height = Math.max(heightPercentage, 1); // Minimum 1% height for visibility
                                            return (
                                                <div
                                                    key={trns.trnsId}
                                                    className={`w-8 ${colors[colorIndex % colors.length]} rounded-t-sm relative group cursor-pointer`}
                                                    style={{ height: `${height}%` }}
                                                    title={`Trns-ID: ${trns.trnsId}, Count: ${trns.dataAssignmentCount}`}
                                                >
                                                    <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                                                        Trns: {trns.trnsId}
                                                        <br />
                                                        Count: {trns.dataAssignmentCount}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <span className="text-xs text-gray-600 dark:text-gray-400 text-center max-w-16 truncate mt-2">
                                        {plan.planName}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BarChart;