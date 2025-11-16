/**
 * Data Management Module
 * 数据管理模块
 */

(function() {
  'use strict';

  const STORAGE_KEY = window.TravelConfig?.STORAGE_KEY_PROJECTS || 'travel_platform_trips';
  const defaultTrips = window.TravelConfig?.defaultTrips || [];

  /**
   * Initialize trip data
   * Load from localStorage, or use default data if none exists
   */
  function initTripsData() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      
      if (stored) {
        const storedTrips = JSON.parse(stored);
        console.log('[DataManager] Loaded trips from localStorage, count:', storedTrips.length);
        return storedTrips;
      } else {
        console.log('[DataManager] Using default trip data and saving to localStorage');
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTrips));
        return defaultTrips;
      }
    } catch (e) {
      console.error('[DataManager] Failed to initialize trip data:', e);
      return defaultTrips;
    }
  }
  
  // Initialize trip list (from localStorage or default data)
  let trips = initTripsData();
  
  /**
   * Get all trips
   */
  function getTrips() {
    return trips;
  }

  /**
   * Get trip by ID
   */
  function getTripById(id) {
    return trips.find(t => t.id === id);
  }

  /**
   * Add new trip
   */
  function addTrip(trip) {
    trips.push(trip);
    saveTrips();
    return trip;
  }

  /**
   * Update trip
   */
  function updateTrip(id, updates) {
    const index = trips.findIndex(t => t.id === id);
    if (index !== -1) {
      trips[index] = { ...trips[index], ...updates };
      saveTrips();
      return trips[index];
    }
    return null;
  }

  /**
   * Delete trip
   */
  function deleteTrip(id) {
    trips = trips.filter(t => t.id !== id);
    saveTrips();
  }

  /**
   * Save trips to localStorage
   */
  function saveTrips() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
    } catch (err) {
      console.error('[DataManager] Failed to save trips to localStorage:', err);
    }
  }

  /**
   * Listen for trip update events
   * Automatically update trip list when new trips are approved
   */
  window.addEventListener('tripsUpdated', (e) => {
    const { trips: newTrips } = e.detail;
    console.log('[DataManager] Received trip update event, new trip count:', newTrips.length);
    
    trips = newTrips;
    saveTrips();
    
    // Update global trips array
    if (window.trips) {
      window.trips.length = 0;
      window.trips.push(...trips);
    }
    
    console.log('[DataManager] Trip list updated ✓');
  });

  // Export to window
  window.TravelDataManager = {
    getTrips,
    getTripById,
    addTrip,
    updateTrip,
    deleteTrip,
    saveTrips
  };

  // Initialize global trips array
  window.trips = trips;
})();

