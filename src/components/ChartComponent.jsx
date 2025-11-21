// src/components/ChartComponent.jsx
import React, { useRef, useEffect } from "react";
import { Chart as ChartJS, registerables } from "chart.js";
import { Bar, Line, Doughnut, Pie } from "react-chartjs-2";

// Register all necessary Chart.js components
ChartJS.register(...registerables);

const ChartComponent = ({ type, data, options }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    // This ensures that the chart instance is destroyed and re-created
    // if its type or data changes, preventing rendering issues.
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [type, data]); // Re-run effect if type or data changes

  const ChartType =
    type === "bar"
      ? Bar
      : type === "line"
      ? Line
      : type === "doughnut"
      ? Doughnut
      : type === "pie"
      ? Pie
      : null;

  if (!ChartType) {
    return <div className="text-danger-red">Invalid chart type specified.</div>;
  }

  return (
    <div className="chart-container"> {/* Apply the CSS class for fixed height */}
      <ChartType ref={chartRef} data={data} options={options} />
    </div>
  );
};

export default ChartComponent;