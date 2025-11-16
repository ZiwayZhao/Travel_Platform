/**
 * Authentication Manager Module
 * 认证管理模块
 */

(function() {
  'use strict';

  const STORAGE_KEY = window.TravelConfig?.STORAGE_KEY_USERS || 'travel_platform_users';
  const ROLE_NAMES = window.TravelConfig?.ROLE_NAMES || {};

  let currentUserRole = null;
  let currentUser = null;

  /**
   * Initialize users data
   */
  function initUsersData() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      } else {
        // Default users for testing
        const defaultUsers = [
          { username: 'admin', password: 'admin', email: 'admin@travel.com', role: 'admin' },
          { username: 'agency', password: 'agency', email: 'agency@travel.com', role: 'enterprise' },
          { username: 'blogger', password: 'blogger', email: 'blogger@travel.com', role: 'teacher' },
          { username: 'traveler', password: 'traveler', email: 'traveler@travel.com', role: 'user' }
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUsers));
        return defaultUsers;
      }
    } catch (e) {
      console.error('[AuthManager] Failed to initialize users:', e);
      return [];
    }
  }

  const users = initUsersData();

  /**
   * Register new user
   */
  function register(userData) {
    const { username, email, password, role } = userData;

    // Check if username exists
    if (users.find(u => u.username === username)) {
      return { success: false, message: 'Username already exists!' };
    }

    // Check if email exists
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already exists!' };
    }

    // Add new user
    const newUser = {
      username,
      email,
      password, // In production, hash this!
      role: role || 'user'
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));

    return { success: true, user: newUser };
  }

  /**
   * Login user
   */
  function login(username, password) {
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
      return { success: false, message: 'Invalid username or password!' };
    }

    currentUser = user;
    currentUserRole = user.role;

    // Store current user
    localStorage.setItem('currentUser', JSON.stringify(user));

    return { success: true, user };
  }

  /**
   * Logout user
   */
  function logout() {
    currentUser = null;
    currentUserRole = null;
    localStorage.removeItem('currentUser');
  }

  /**
   * Get current user
   */
  function getCurrentUser() {
    if (!currentUser) {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        currentUser = JSON.parse(stored);
        currentUserRole = currentUser.role;
      }
    }
    return currentUser;
  }

  /**
   * Get current user role
   */
  function getCurrentRole() {
    if (!currentUserRole) {
      getCurrentUser();
    }
    return currentUserRole;
  }

  /**
   * Check if user has permission
   */
  function hasPermission(permission) {
    const role = getCurrentRole();
    
    const permissions = {
      'create_trip': ['enterprise', 'teacher', 'admin'],
      'review_trip': ['admin'],
      'upload_content': ['enterprise', 'teacher', 'admin']
    };

    return permissions[permission]?.includes(role) || false;
  }

  /**
   * Get role display name
   */
  function getRoleName(role) {
    return ROLE_NAMES[role] || role;
  }

  // Initialize on load
  getCurrentUser();

  // Export to window
  window.TravelAuth = {
    register,
    login,
    logout,
    getCurrentUser,
    getCurrentRole,
    hasPermission,
    getRoleName
  };

  // Export current role for backward compatibility
  Object.defineProperty(window, 'currentUserRole', {
    get: () => currentUserRole,
    set: (value) => {
      currentUserRole = value;
    }
  });
})();

