// API Configuration
const API_CONFIG = {
  // Change this to your backend URL
  // Local development: http://localhost:5000
  // Render production: https://your-app.onrender.com
  API_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
};

// For vanilla JS, use this:
const getAPIUrl = () => {
  // Check if there's a global config
  if (window.API_CONFIG && window.API_CONFIG.API_URL) {
    return window.API_CONFIG.API_URL;
  }
  
  // Default to localhost in development
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:5000/api';
  }
  
  // In production, use the backend URL (update this with your Render URL)
  return 'https://payoo-api.onrender.com/api';
};

// Export for use in modules or inline scripts
window.API_URL = getAPIUrl();
