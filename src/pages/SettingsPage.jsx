// src/pages/SettingsPage.jsx
import React, { useState, useEffect } from 'react';
import { fetchSettingsData, saveSettingsData } from '../services/dataService'; // Assuming saveSettingsData is a mock

function SettingsPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(''); // For success/error messages

  useEffect(() => {
    const getSettingsData = async () => {
      try {
        setLoading(true);
        const data = await fetchSettingsData();
        setSettings(data);
      } catch (err) {
        setError("Failed to load settings data.");
        console.error("Error fetching settings data:", err);
      } finally {
        setLoading(false);
      }
    };

    getSettingsData();
  }, []);

  const handleFieldChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleSubmit = async (e, section) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages
    try {
      // Simulate saving data to API
      await saveSettingsData(settings[section]);
      setMessage(`${section} settings saved successfully!`);
      setTimeout(() => setMessage(''), 3000); // Clear message after 3 seconds
    } catch (err) {
      setMessage(`Error saving ${section} settings: ${err.message || 'Unknown error'}`);
      console.error(`Error saving ${section} settings:`, err);
    }
  };


  if (loading) {
    return <div className="p-6 text-center text-gray-600">Loading settings...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-danger-red">{error}</div>;
  }

  if (!settings) {
    return <div className="p-6 text-center text-gray-600">No settings data available.</div>;
  }

  return (
    <div className="p-4 sm:p-6 bg-light-bg min-h-full">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Settings</h2>

      {message && (
        <div className={`p-3 mb-4 rounded-md ${message.includes('Error') ? 'bg-danger-red text-white' : 'bg-success-green text-white'}`}>
          {message}
        </div>
      )}

      {/* General Settings */}
      <div className="bg-white rounded-lg shadow-card p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">General Settings</h3>
        <form onSubmit={(e) => handleSubmit(e, 'general')}>
          <div className="mb-4">
            <label htmlFor="siteName" className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
            <input
              type="text"
              id="siteName"
              value={settings.general.siteName}
              onChange={(e) => handleFieldChange('general', 'siteName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="dateFormat" className="block text-sm font-medium text-gray-700 mb-1">Date Format</label>
            <input
              type="text"
              id="dateFormat"
              value={settings.general.dateFormat}
              onChange={(e) => handleFieldChange('general', 'dateFormat', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="timezone" className="block text-sm font-medium text-gray-700 mb-1">Timezone</label>
            <input
              type="text"
              id="timezone"
              value={settings.general.timezone}
              onChange={(e) => handleFieldChange('general', 'timezone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2 bg-primary-blue text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Save General Settings
          </button>
        </form>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-lg shadow-card p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Profile Settings</h3>
        <form onSubmit={(e) => handleSubmit(e, 'profile')}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              id="username"
              value={settings.profile.username}
              onChange={(e) => handleFieldChange('profile', 'username', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              disabled // Username often read-only for security
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              id="email"
              value={settings.profile.email}
              onChange={(e) => handleFieldChange('profile', 'email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
            <textarea
              id="bio"
              value={settings.profile.bio}
              onChange={(e) => handleFieldChange('profile', 'bio', e.target.value)}
              rows="4"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent"
            ></textarea>
          </div>
          <button
            type="submit"
            className="px-5 py-2 bg-primary-blue text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Save Profile
          </button>
        </form>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-lg shadow-card p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Notification Settings</h3>
        <form onSubmit={(e) => handleSubmit(e, 'notifications')}>
          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              id="emailEnabled"
              checked={settings.notifications.emailEnabled}
              onChange={(e) => handleFieldChange('notifications', 'emailEnabled', e.target.checked)}
              className="h-4 w-4 text-primary-blue border-gray-300 rounded focus:ring-primary-blue"
            />
            <label htmlFor="emailEnabled" className="ml-2 block text-sm font-medium text-gray-700">Enable Email Notifications</label>
          </div>
          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              id="smsEnabled"
              checked={settings.notifications.smsEnabled}
              onChange={(e) => handleFieldChange('notifications', 'smsEnabled', e.target.checked)}
              className="h-4 w-4 text-primary-blue border-gray-300 rounded focus:ring-primary-blue"
            />
            <label htmlFor="smsEnabled" className="ml-2 block text-sm font-medium text-gray-700">Enable SMS Notifications</label>
          </div>
          <div className="mb-6 flex items-center">
            <input
              type="checkbox"
              id="pushEnabled"
              checked={settings.notifications.pushEnabled}
              onChange={(e) => handleFieldChange('notifications', 'pushEnabled', e.target.checked)}
              className="h-4 w-4 text-primary-blue border-gray-300 rounded focus:ring-primary-blue"
            />
            <label htmlFor="pushEnabled" className="ml-2 block text-sm font-medium text-gray-700">Enable Push Notifications</label>
          </div>
          <button
            type="submit"
            className="px-5 py-2 bg-primary-blue text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Save Notification Settings
          </button>
        </form>
      </div>
    </div>
  );
}

export default SettingsPage;