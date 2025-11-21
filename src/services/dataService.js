// src/services/dataService.js

// --- Mock Data ---
const mockDashboardData = {
  totalSales: 152345,
  newUsers: 1250,
  conversionRate: 2.5,
  activeProjects: 42,
  salesByMonth: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    data: [12000, 15000, 13000, 18000, 16000, 20000, 22000, 21000, 25000, 23000, 28000, 30000],
  },
  userGrowth: {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    data: [250, 300, 400, 600],
  },
  recentActivities: [
    { id: 1, user: 'Alice', action: 'completed project "Alpha"', time: '2 hours ago' },
    { id: 2, user: 'Bob', action: 'added 3 new users', time: '1 day ago' },
    { id: 3, user: 'Charlie', action: 'generated sales report', time: '3 days ago' },
    { id: 4, user: 'David', action: 'updated analytics settings', time: '5 days ago' },
  ],
};

const mockAnalyticsData = {
  revenueData: {
    labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
    data: [50000, 65000, 70000, 85000],
  },
  trafficData: {
    labels: ['Direct', 'Referral', 'Social Media', 'Search Engine'],
    data: [20, 15, 30, 35], // percentages
  },
  conversionData: {
    labels: ['Visited', 'Registered', 'Added to Cart', 'Purchased'],
    data: [1000, 700, 300, 150],
  },
  geoData: {
    labels: ['USA', 'Europe', 'Asia', 'Other'],
    data: [45, 30, 20, 5], // percentages
  },
  topProducts: [
    { id: 'P001', name: 'Premium Widget', sales: 1200, revenue: 120000 },
    { id: 'P002', name: 'Pro Gadget', sales: 850, revenue: 85000 },
    { id: 'P003', name: 'Basic Toolset', sales: 2500, revenue: 50000 },
    { id: 'P004', name: 'Advanced Kit', sales: 400, revenue: 70000 },
  ],
};

const mockUsersData = [
  { id: 'U001', name: 'Alice Smith', email: 'alice@example.com', role: 'Admin', status: 'active', lastLogin: '2025-07-25' },
  { id: 'U002', name: 'Bob Johnson', email: 'bob@example.com', role: 'Editor', status: 'active', lastLogin: '2025-07-24' },
  { id: 'U003', name: 'Charlie Brown', email: 'charlie@example.com', role: 'Viewer', status: 'inactive', lastLogin: '2025-07-20' },
  { id: 'U004', name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'active', lastLogin: '2025-07-26' },
  { id: 'U005', name: 'Eve Adams', email: 'eve@example.com', role: 'Editor', status: 'active', lastLogin: '2025-07-23' },
];

const mockSettingsData = {
  general: {
    siteName: 'My Awesome Dashboard',
    dateFormat: 'YYYY-MM-DD',
    timezone: 'UTC+3',
  },
  profile: {
    username: 'john_doe',
    email: 'john.doe@example.com',
    bio: 'Experienced dashboard user and data enthusiast.',
  },
  notifications: {
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: true,
  },
};

// --- API Simulation Functions ---

// Simulates an asynchronous API call with a delay
const simulateApiCall = (data, delay = 500) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(data);
    }, delay); // 500ms delay by default
  });
};

// Dashboard Data
export const fetchDashboardData = () => simulateApiCall(mockDashboardData);

// Analytics Data
export const fetchAnalyticsData = () => simulateApiCall(mockAnalyticsData);

// Users Data
export const fetchUsersData = () => simulateApiCall(mockUsersData);

// Settings Data
export const fetchSettingsData = () => simulateApiCall(mockSettingsData);

// Simulate saving settings data
export const saveSettingsData = (settingsToSave) => {
  console.log("Mock API Call: Saving settings data...", settingsToSave);
  // In a real app, you'd send this data to a backend API
  return simulateApiCall({ success: true, message: "Settings saved successfully!" });
};


// Basic Login Simulation (replace with actual authentication logic)
export const loginUser = async (username, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === 'admin' && password === 'password') {
        // In a real app, return a JWT token or user session data
        resolve({ success: true, user: { name: 'Admin User', role: 'admin' } });
      } else {
        reject({ success: false, message: 'Invalid credentials. Use "admin" / "password".' });
      }
    }, 800); // Slightly longer delay for login
  });
};