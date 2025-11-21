// src/pages/AnalyticsPage.jsx
import React, { useState, useEffect } from 'react';
import { fetchAnalyticsData } from '../services/dataService';
import ChartComponent from '../components/ChartComponent';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';

function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getAnalyticsData = async () => {
      try {
        setLoading(true);
        const data = await fetchAnalyticsData();
        setAnalyticsData(data);
      } catch (err) {
        setError("Failed to load analytics data.");
        console.error("Error fetching analytics data:", err);
      } finally {
        setLoading(false);
      }
    };

    getAnalyticsData();
  }, []);

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Loading analytics...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-danger-red">{error}</div>;
  }

  if (!analyticsData) {
    return <div className="p-6 text-center text-gray-600">No analytics data available.</div>;
  }

  const { revenueData, trafficData, conversionData, geoData, topProducts } = analyticsData;

  // Chart Options - General template for all charts
  const getChartOptions = (titleText, legendPosition = 'top') => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: legendPosition,
        labels: { font: { family: 'Inter, sans-serif' } }
      },
      title: {
        display: true,
        text: titleText,
        font: { size: 18, family: 'Inter, sans-serif' },
        color: '#343a40'
      },
      tooltip: {
        titleFont: { family: 'Inter, sans-serif' },
        bodyFont: { family: 'Inter, sans-serif' }
      }
    },
    scales: {
        x: {
            ticks: { font: { family: 'Inter, sans-serif' } },
            grid: { display: false }
        },
        y: {
            ticks: { font: { family: 'Inter, sans-serif' } },
            grid: { color: '#e0e0e0' }
        }
    }
  });

  return (
    <div className="p-4 sm:p-6 bg-light-bg min-h-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Analytics Overview</h2>

      {/* Analytics Controls/Filters */}
      <div className="flex flex-wrap items-end gap-4 mb-8 bg-white p-6 rounded-lg shadow-card">
        <div className="flex-1 min-w-[200px] flex items-center space-x-2">
            <label htmlFor="dateRange" className="text-gray-600 font-medium whitespace-nowrap">Date Range:</label>
            <div className="relative flex-grow">
                <input
                    type="text"
                    id="dateRange"
                    placeholder="Last 30 days"
                    className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent text-gray-700 bg-gray-50"
                />
                <FontAwesomeIcon icon={faCalendarAlt} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
        </div>
        <div className="flex-1 min-w-[150px] flex items-center space-x-2">
            <label htmlFor="metricFilter" className="text-gray-600 font-medium">Metric:</label>
            <select
                id="metricFilter"
                className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent text-gray-700 bg-gray-50 appearance-none"
            >
                <option>All</option>
                <option>Sales</option>
                <option>Users</option>
                <option>Traffic</option>
            </select>
        </div>
        <button className="px-5 py-2 bg-primary-blue text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 flex items-center justify-center">
            <FontAwesomeIcon icon={faFilter} className="mr-2" /> Filter
        </button>
      </div>


      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <ChartComponent
            type="bar"
            data={{
              labels: revenueData.labels,
              datasets: [
                {
                  label: 'Revenue ($)',
                  data: revenueData.data,
                  backgroundColor: 'rgba(75, 192, 192, 0.6)',
                  borderColor: 'rgba(75, 192, 192, 1)',
                  borderWidth: 1,
                },
              ],
            }}
            options={getChartOptions('Quarterly Revenue')}
          />
        </div>

        {/* Traffic Source Chart (Doughnut) */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <ChartComponent
            type="doughnut"
            data={{
              labels: trafficData.labels,
              datasets: [
                {
                  label: 'Traffic Source (%)',
                  data: trafficData.data,
                  backgroundColor: [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                  ],
                  borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                  ],
                  borderWidth: 1,
                },
              ],
            }}
            options={getChartOptions('Traffic Sources', 'right')} // Doughnut/pie charts often look better with legend on right
          />
        </div>

        {/* Conversion Funnel Chart (Line) */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <ChartComponent
            type="line"
            data={{
              labels: conversionData.labels,
              datasets: [
                {
                  label: 'Conversion Steps',
                  data: conversionData.data,
                  borderColor: 'rgb(255, 159, 64)',
                  backgroundColor: 'rgba(255, 159, 64, 0.2)',
                  tension: 0.1,
                  fill: false,
                },
              ],
            }}
            options={getChartOptions('Conversion Funnel')}
          />
        </div>

        {/* Geographic Distribution Chart (Pie) */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <ChartComponent
            type="pie"
            data={{
              labels: geoData.labels,
              datasets: [
                {
                  label: 'Users by Region (%)',
                  data: geoData.data,
                  backgroundColor: [
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(201, 203, 207, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                  ],
                  borderColor: [
                    'rgba(153, 102, 255, 1)',
                    'rgba(201, 203, 207, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                  ],
                  borderWidth: 1,
                },
              ],
            }}
            options={getChartOptions('Geographic Distribution', 'right')}
          />
        </div>
      </div>

      {/* Top Products Table */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Selling Products</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product Name</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sales Count</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topProducts.map((product) => (
                <tr key={product.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{product.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{product.sales.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">${product.revenue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;