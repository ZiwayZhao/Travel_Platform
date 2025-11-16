# Testing Guide - Travel Platform Demo
# 测试指南 - 旅游平台演示

## 🚀 Quick Start

The local server should be running on **http://localhost:8000**

Open your browser and navigate to:
```
http://localhost:8000
```

## ✅ Basic Functionality Tests

### 1. Home Page
- [ ] Page loads without errors
- [ ] Brand name shows "Travel Planner" with airplane icon ✈️
- [ ] Hero section shows "Plan Your Perfect Trip"
- [ ] Sign In and Sign Up buttons are visible
- [ ] Featured Trips section displays 8 trip cards

### 2. Sign In
- [ ] Click "Sign In" button
- [ ] Modal shows 4 role options:
  - Travel Agency
  - Travel Blogger
  - Traveler
  - Admin
- [ ] Click any role to login
- [ ] Feature bar appears at top showing current role
- [ ] Profile in sidebar updates to show role

### 3. Browse Trips
- [ ] Click "Trips" in sidebar
- [ ] See 8 trip cards displayed:
  - Paris 7-Day Cultural Journey
  - Swiss Alps Hiking Adventure
  - Bali Tropical Paradise
  - Tokyo Urban Exploration
  - Iceland Northern Lights
  - Rome Historical Tour
  - New Zealand Adventure
  - Maldives Luxury Escape
- [ ] Each card shows category badge, title, description, and likes

### 4. View Trip Details
- [ ] Click any trip card
- [ ] Detail page opens with:
  - Left sidebar with navigation menu
  - Middle section with map area (placeholder if no API key)
  - Right sidebar with Travel Planning Agent
- [ ] Map area shows placeholder or map (if API key set)
- [ ] Navigation menu shows sections:
  - Trip Overview
  - Itinerary Details
    - Attractions & Activities
    - Alternative Options
  - Customization Suggestions
  - Travel Preferences Quiz
  - Travel Reviews & Tips
  - Travel Group Chat

### 5. Map Functionality
- [ ] Map toggle button works (collapse/expand)
- [ ] Map controls visible (Fit Route, Satellite buttons)
- [ ] If waypoints exist, they should display on map
- [ ] Route lines connect waypoints

### 6. Travel Preferences Quiz
- [ ] Navigate to "Travel Preferences Quiz" section
- [ ] See 10 travel-related questions
- [ ] Select answers for all questions
- [ ] Click "Submit Answers"
- [ ] See results with score percentage
- [ ] Correct/incorrect answers are highlighted

### 7. Create Trip (if logged in as Travel Agency/Blogger)
- [ ] Click "Create Trip" button
- [ ] Form shows:
  - Trip Name field
  - Category dropdown (Adventure, Cultural, Beach, City, Nature)
  - Destination field
  - Trip Description textarea
- [ ] Fill out form and submit
- [ ] Success message appears

### 8. Travel Planning Agent
- [ ] Right sidebar shows agent panel
- [ ] Welcome message: "Hello, Traveler!"
- [ ] Two tabs: "Plan Trip" and "Explore"
- [ ] Can type questions in input field
- [ ] Agent responds (mock responses for now)

### 9. Theme Toggle
- [ ] Click moon icon (☾) in sidebar
- [ ] Theme switches between light and dark
- [ ] All colors update accordingly

### 10. Responsive Design
- [ ] Resize browser window
- [ ] Layout adapts for mobile/tablet/desktop
- [ ] Sidebar can be collapsed on detail page
- [ ] Agent panel can be collapsed

## 🗺️ Map Setup (Optional)

To enable full map functionality:

1. Get a Mapbox API key from https://account.mapbox.com/
2. Open `app.js`
3. Find `initMapForTrip` function (around line 863)
4. Replace `'YOUR_MAPBOX_API_KEY'` with your actual key:
   ```javascript
   const mapboxApiKey = 'pk.your_actual_key_here';
   ```

## 📝 Sample Trip Data

All 8 trips have waypoints with coordinates:
- **Paris**: Eiffel Tower, Louvre, Notre-Dame, Arc de Triomphe, Montmartre, Seine Cruise
- **Swiss Alps**: Interlaken, Jungfraujoch, Grindelwald, Lake Thun
- **Bali**: Ubud Monkey Forest, Tanah Lot, Rice Terraces, Seminyak Beach, Uluwatu
- **Tokyo**: Shibuya Crossing, Senso-ji Temple, Tokyo Skytree, Tsukiji Market, Meiji Shrine
- **Iceland**: Blue Lagoon, Golden Circle, Geysir, Gullfoss, Glacier Lagoon
- **Rome**: Colosseum, Roman Forum, Vatican, Trevi Fountain, Pantheon
- **New Zealand**: Auckland Sky Tower, Rotorua, Queenstown, Milford Sound
- **Maldives**: Male, Cocoa Island, Baa Atoll

## 🐛 Known Issues / Notes

1. **Map API Key**: Map will show placeholder until API key is set
2. **Legacy Content**: Some fallback content may still reference AI research (will be updated)
3. **Comments**: Travel reviews section is functional but may need styling updates
4. **Group Chat**: Travel group chat feature is functional

## ✨ Features Working

- ✅ Full English interface
- ✅ Trip browsing and filtering
- ✅ Trip detail pages
- ✅ Map integration (with placeholder)
- ✅ Travel preferences quiz
- ✅ User authentication (role-based)
- ✅ Trip creation form
- ✅ Travel planning agent panel
- ✅ Theme switching
- ✅ Responsive design

---

**Server URL**: http://localhost:8000  
**Status**: Running  
**Last Updated**: 2024-11-16

