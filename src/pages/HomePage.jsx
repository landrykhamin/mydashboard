// src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { fetchDashboardData } from '../services/dataService';
import MetricCard from '../components/MetricCard';
import ChartComponent from '../components/ChartComponent';
import {
  faDollarSign,
  faUsers,
  faExchangeAlt,
  faTasks,
  // faArrowUp,
  // faArrowDown,
} from '@fortawesome/free-solid-svg-icons';

function HomePage() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        setLoading(true);
        const data = await fetchDashboardData();
        setDashboardData(data);
      } catch (err) {
        setError("Failed to load dashboard data.");
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    getDashboardData();
  }, []);

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-danger-red">{error}</div>;
  }

  if (!dashboardData) {
    return <div className="p-6 text-center text-gray-600">No dashboard data available.</div>;
  }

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
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Summary</h2>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Sales"
          value={`$${dashboardData.totalSales.toLocaleString()}`}
          icon={faDollarSign}
          iconBgColor="bg-primary-blue"
          trend="↑ 5.2% last month"
          trendColor="text-success-green"
        />
        <MetricCard
          title="New Users"
          value={dashboardData.newUsers.toLocaleString()}
          icon={faUsers}
          iconBgColor="bg-success-green"
          trend="↑ 12% from last week"
          trendColor="text-success-green"
        />
        <MetricCard
          title="Conversion Rate"
          value={`${dashboardData.conversionRate}%`}
          icon={faExchangeAlt}
          iconBgColor="bg-warning-yellow"
          trend="↓ 0.5% from last month"
          trendColor="text-danger-red"
        />
        <MetricCard
          title="Active Projects"
          value={dashboardData.activeProjects.toLocaleString()}
          icon={faTasks}
          iconBgColor="bg-info-cyan"
          trend="↑ 2 projects"
          trendColor="text-success-green"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Sales by Month Chart */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <ChartComponent
            type="bar"
            data={{
              labels: dashboardData.salesByMonth.labels,
              datasets: [
                {
                  label: 'Sales ($)',
                  data: dashboardData.salesByMonth.data,
                  backgroundColor: 'rgba(75, 192, 192, 0.6)',
                  borderColor: 'rgba(75, 192, 192, 1)',
                  borderWidth: 1,
                },
              ],
            }}
            options={getChartOptions('Monthly Sales Overview')}
          />
        </div>

        {/* User Growth Chart */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <ChartComponent
            type="line"
            data={{
              labels: dashboardData.userGrowth.labels,
              datasets: [
                {
                  label: 'User Growth',
                  data: dashboardData.userGrowth.data,
                  borderColor: 'rgb(54, 162, 235)',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  tension: 0.3,
                  fill: true,
                },
              ],
            }}
            options={getChartOptions('Quarterly User Growth')}
          />
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activities</h3>
        <ul className="divide-y divide-gray-200">
          {dashboardData.recentActivities.map((activity) => (
            <li key={activity.id} className="py-3 flex justify-between items-center">
              <span className="text-gray-700">
                <strong className="text-text-color">{activity.user}</strong> {activity.action}
              </span>
              <span className="text-text-light text-sm">{activity.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default HomePage;