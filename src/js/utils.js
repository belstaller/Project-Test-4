/**
 * Utility Functions
 * Reusable helper functions for the application
 */

// ==================== 
// String Utilities
// ==================== 

/**
 * Capitalize the first letter of a string
 * @param {string} str - The string to capitalize
 * @returns {string} The capitalized string
 */
const capitalize = str => {
  if (!str || typeof str !== 'string') return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Truncate a string to a specified length
 * @param {string} str - The string to truncate
 * @param {number} length - Maximum length
 * @returns {string} The truncated string
 */
const truncate = (str, length = 100) => {
  if (!str || typeof str !== 'string') return '';
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
};

/**
 * Slugify a string (convert to URL-friendly format)
 * @param {string} str - The string to slugify
 * @returns {string} The slugified string
 */
const slugify = str => {
  if (!str || typeof str !== 'string') return '';
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// ==================== 
// Validation Utilities
// ==================== 

/**
 * Check if an email is valid
 * @param {string} email - The email to validate
 * @returns {boolean} True if valid, false otherwise
 */
const isValidEmail = email => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Check if a URL is valid
 * @param {string} url - The URL to validate
 * @returns {boolean} True if valid, false otherwise
 */
const isValidURL = url => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Check if a string is empty or only whitespace
 * @param {string} str - The string to check
 * @returns {boolean} True if empty, false otherwise
 */
const isEmpty = str => {
  return !str || str.trim().length === 0;
};

// ==================== 
// Number Utilities
// ==================== 

/**
 * Format a number with thousand separators
 * @param {number} num - The number to format
 * @returns {string} The formatted number
 */
const formatNumber = num => {
  return new Intl.NumberFormat('en-US').format(num);
};

/**
 * Round a number to specified decimal places
 * @param {number} num - The number to round
 * @param {number} decimals - Number of decimal places
 * @returns {number} The rounded number
 */
const roundTo = (num, decimals = 2) => {
  return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
};

/**
 * Generate a random number between min and max
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random number
 */
const randomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// ==================== 
// Date Utilities
// ==================== 

/**
 * Format a date to a readable string
 * @param {Date|string} date - The date to format
 * @param {string} locale - Locale string (default: 'en-US')
 * @returns {string} Formatted date string
 */
const formatDate = (date, locale = 'en-US') => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Get time ago string (e.g., "2 hours ago")
 * @param {Date|string} date - The date to compare
 * @returns {string} Time ago string
 */
const timeAgo = date => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const seconds = Math.floor((new Date() - dateObj) / 1000);

  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
    second: 1,
  };

  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit);
    if (interval >= 1) {
      return `${interval} ${unit}${interval !== 1 ? 's' : ''} ago`;
    }
  }

  return 'just now';
};

// ==================== 
// Array Utilities
// ==================== 

/**
 * Shuffle an array randomly
 * @param {Array} array - The array to shuffle
 * @returns {Array} Shuffled array
 */
const shuffle = array => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * Get unique values from an array
 * @param {Array} array - The array to process
 * @returns {Array} Array with unique values
 */
const unique = array => {
  return [...new Set(array)];
};

/**
 * Chunk an array into smaller arrays
 * @param {Array} array - The array to chunk
 * @param {number} size - Size of each chunk
 * @returns {Array} Array of chunks
 */
const chunk = (array, size) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
};

// ==================== 
// Performance Utilities
// ==================== 

/**
 * Debounce a function
 * @param {Function} func - The function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle a function
 * @param {Function} func - The function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
const throttle = (func, limit = 300) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
};

// ==================== 
// DOM Utilities
// ==================== 

/**
 * Add a class to an element
 * @param {HTMLElement} element - The element
 * @param {string} className - The class name
 */
const addClass = (element, className) => {
  if (element && className) {
    element.classList.add(className);
  }
};

/**
 * Remove a class from an element
 * @param {HTMLElement} element - The element
 * @param {string} className - The class name
 */
const removeClass = (element, className) => {
  if (element && className) {
    element.classList.remove(className);
  }
};

/**
 * Toggle a class on an element
 * @param {HTMLElement} element - The element
 * @param {string} className - The class name
 */
const toggleClass = (element, className) => {
  if (element && className) {
    element.classList.toggle(className);
  }
};

// ==================== 
// Storage Utilities
// ==================== 

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {*} value - Value to store
 */
const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

/**
 * Get data from localStorage
 * @param {string} key - Storage key
 * @returns {*} Retrieved value
 */
const getFromStorage = key => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
};

/**
 * Remove data from localStorage
 * @param {string} key - Storage key
 */
const removeFromStorage = key => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
};

// Export all utilities
// In a non-module environment, these would be attached to window
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    capitalize,
    truncate,
    slugify,
    isValidEmail,
    isValidURL,
    isEmpty,
    formatNumber,
    roundTo,
    randomNumber,
    formatDate,
    timeAgo,
    shuffle,
    unique,
    chunk,
    debounce,
    throttle,
    addClass,
    removeClass,
    toggleClass,
    saveToStorage,
    getFromStorage,
    removeFromStorage,
  };
}
