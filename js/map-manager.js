/**
 * Map Manager Module
 * 地图管理模块
 * Handles map initialization, waypoints, and route visualization
 */

(function() {
  'use strict';

  class TravelMapManager {
    constructor(containerId, apiKey) {
      this.containerId = containerId;
      this.apiKey = apiKey;
      this.map = null;
      this.markers = [];
      this.routeLayer = null;
      this.isInitialized = false;
    }

    /**
     * Initialize map
     */
    init() {
      if (this.isInitialized) return;

      // Check if Mapbox GL is available
      if (typeof mapboxgl === 'undefined') {
        console.warn('[MapManager] Mapbox GL JS not loaded. Please include the library.');
        this.showPlaceholder();
        return;
      }

      try {
        this.map = new mapboxgl.Map({
          container: this.containerId,
          style: 'mapbox://styles/mapbox/streets-v12',
          accessToken: this.apiKey,
          center: [2.3522, 48.8566], // Default: Paris
          zoom: 12
        });

        this.map.on('load', () => {
          this.isInitialized = true;
          console.log('[MapManager] Map initialized successfully');
        });

        // Add navigation controls
        this.map.addControl(new mapboxgl.NavigationControl(), 'top-right');
      } catch (error) {
        console.error('[MapManager] Failed to initialize map:', error);
        this.showPlaceholder();
      }
    }

    /**
     * Show placeholder if map cannot be initialized
     */
    showPlaceholder() {
      const container = document.getElementById(this.containerId);
      if (container) {
        container.innerHTML = `
          <div class="map-placeholder">
            <p>🗺️ Map will be displayed here</p>
            <p class="map-placeholder-hint">To enable map features, add your Mapbox API key in map-manager.js</p>
          </div>
        `;
      }
    }

    /**
     * Add waypoint marker
     */
    addWaypoint(waypoint) {
      if (!this.map || !this.isInitialized) return null;

      const el = document.createElement('div');
      el.className = 'waypoint-marker';
      el.innerHTML = `<div class="marker-pin">${waypoint.day || ''}</div>`;
      
      const popup = new mapboxgl.Popup({ offset: 25 })
        .setHTML(`
          <h3>${waypoint.name || 'Waypoint'}</h3>
          ${waypoint.day ? `<p>Day ${waypoint.day}</p>` : ''}
          ${waypoint.description ? `<p>${waypoint.description}</p>` : ''}
        `);

      const marker = new mapboxgl.Marker(el)
        .setLngLat([waypoint.lng, waypoint.lat])
        .setPopup(popup)
        .addTo(this.map);
      
      this.markers.push(marker);
      return marker;
    }

    /**
     * Draw route between waypoints
     */
    drawRoute(waypoints) {
      if (!this.map || !this.isInitialized || !waypoints || waypoints.length < 2) return;

      // Remove existing route layer
      if (this.routeLayer) {
        this.map.removeLayer(this.routeLayer);
        this.map.removeSource('route');
      }

      const coordinates = waypoints
        .filter(w => w.lat && w.lng)
        .map(w => [w.lng, w.lat]);

      if (coordinates.length < 2) return;

      this.map.addSource('route', {
        type: 'geojson',
        data: {
          type: 'Feature',
          properties: {},
          geometry: {
            type: 'LineString',
            coordinates: coordinates
          }
        }
      });

      this.map.addLayer({
        id: 'route',
        type: 'line',
        source: 'route',
        layout: {
          'line-join': 'round',
          'line-cap': 'round'
        },
        paint: {
          'line-color': '#0066CC',
          'line-width': 4,
          'line-opacity': 0.8
        }
      });

      this.routeLayer = 'route';
    }

    /**
     * Fit map bounds to show all waypoints
     */
    fitBounds(waypoints) {
      if (!this.map || !this.isInitialized || !waypoints || waypoints.length === 0) return;

      const bounds = new mapboxgl.LngLatBounds();
      waypoints.forEach(w => {
        if (w.lat && w.lng) {
          bounds.extend([w.lng, w.lat]);
        }
      });

      if (!bounds.isEmpty()) {
        this.map.fitBounds(bounds, { padding: 50, maxZoom: 15 });
      }
    }

    /**
     * Clear all markers and routes
     */
    clear() {
      this.markers.forEach(m => m.remove());
      this.markers = [];
      
      if (this.routeLayer) {
        this.map.removeLayer(this.routeLayer);
        this.map.removeSource('route');
        this.routeLayer = null;
      }
    }

    /**
     * Load trip waypoints and display on map
     */
    loadTripWaypoints(trip) {
      this.clear();

      if (!trip || !trip.waypoints || trip.waypoints.length === 0) {
        console.log('[MapManager] No waypoints to display');
        return;
      }

      // Add markers for each waypoint
      trip.waypoints.forEach(waypoint => {
        this.addWaypoint(waypoint);
      });

      // Draw route
      this.drawRoute(trip.waypoints);

      // Fit bounds
      this.fitBounds(trip.waypoints);
    }
  }

  // Export to window
  window.TravelMapManager = TravelMapManager;

  // Global map instance (will be initialized when needed)
  window.travelMap = null;
})();

