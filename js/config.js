/**
 * Configuration and Constants
 * 配置和常量
 */

// Storage Keys
const STORAGE_KEY_PROJECTS = 'travel_platform_trips';
const STORAGE_KEY_USERS = 'travel_platform_users';

// Categories and Trip Data
const categories = [
  { key: 'adventure', name: 'Adventure', items: [
    { key: 'hiking-trekking', name: 'Hiking & Trekking' },
    { key: 'water-sports', name: 'Water Sports' }
  ]},
  { key: 'cultural', name: 'Cultural', items: [
    { key: 'museums-heritage', name: 'Museums & Heritage' },
    { key: 'local-cuisine', name: 'Local Cuisine' }
  ]},
  { key: 'beach', name: 'Beach', items: [
    { key: 'tropical-paradise', name: 'Tropical Paradise' },
    { key: 'coastal-exploration', name: 'Coastal Exploration' }
  ]},
  { key: 'city', name: 'City', items: [
    { key: 'urban-exploration', name: 'Urban Exploration' }
  ]},
  { key: 'nature', name: 'Nature', items: [
    { key: 'national-parks', name: 'National Parks' }
  ]}
];

// Default Trip Data (as initial data) with waypoints
const defaultTrips = [
  { 
    id: 'trip1', 
    category: 'cultural', 
    subKey: 'paris-france', 
    title: 'Paris 7-Day Cultural Journey', 
    desc: 'Explore iconic landmarks, museums, and local cuisine in the City of Light.', 
    likes: 128, 
    status: 'approved', 
    duration: 7, 
    budget: 'mid-range',
    waypoints: [
      { name: 'Eiffel Tower', lat: 48.8584, lng: 2.2945, day: 1, description: 'Iconic iron lattice tower' },
      { name: 'Louvre Museum', lat: 48.8606, lng: 2.3376, day: 2, description: 'World-famous art museum' },
      { name: 'Notre-Dame Cathedral', lat: 48.8530, lng: 2.3499, day: 2, description: 'Medieval Catholic cathedral' },
      { name: 'Arc de Triomphe', lat: 48.8738, lng: 2.2950, day: 3, description: 'Monumental arch' },
      { name: 'Montmartre', lat: 48.8867, lng: 2.3431, day: 4, description: 'Historic hilltop district' },
      { name: 'Seine River Cruise', lat: 48.8566, lng: 2.3522, day: 5, description: 'Scenic river boat tour' }
    ]
  },
  { 
    id: 'trip2', 
    category: 'adventure', 
    subKey: 'swiss-alps', 
    title: 'Swiss Alps Hiking Adventure', 
    desc: 'Mountain trails, alpine lakes, and breathtaking views.', 
    likes: 96, 
    status: 'approved', 
    duration: 5, 
    budget: 'mid-range',
    waypoints: [
      { name: 'Interlaken', lat: 46.6863, lng: 7.8632, day: 1, description: 'Gateway to the Alps' },
      { name: 'Jungfraujoch', lat: 46.5476, lng: 7.9850, day: 2, description: 'Top of Europe' },
      { name: 'Grindelwald', lat: 46.6242, lng: 8.0344, day: 3, description: 'Mountain village' },
      { name: 'Lake Thun', lat: 46.6883, lng: 7.6306, day: 4, description: 'Beautiful alpine lake' }
    ]
  },
  { 
    id: 'trip3', 
    category: 'beach', 
    subKey: 'bali-indonesia', 
    title: 'Bali Tropical Paradise', 
    desc: 'Beautiful beaches, temples, and vibrant culture.', 
    likes: 203, 
    status: 'approved', 
    duration: 10, 
    budget: 'budget',
    waypoints: [
      { name: 'Ubud Monkey Forest', lat: -8.5193, lng: 115.2600, day: 1, description: 'Sacred monkey sanctuary' },
      { name: 'Tanah Lot Temple', lat: -8.6211, lng: 115.0868, day: 2, description: 'Sea temple on rock formation' },
      { name: 'Tegallalang Rice Terraces', lat: -8.4253, lng: 115.2838, day: 3, description: 'Stunning rice paddies' },
      { name: 'Seminyak Beach', lat: -8.6833, lng: 115.1667, day: 4, description: 'Popular beach area' },
      { name: 'Uluwatu Temple', lat: -8.8292, lng: 115.0847, day: 5, description: 'Clifftop temple' }
    ]
  },
  { 
    id: 'trip4', 
    category: 'city', 
    subKey: 'tokyo-japan', 
    title: 'Tokyo Urban Exploration', 
    desc: 'Modern city life, traditional culture, and amazing food.', 
    likes: 187, 
    status: 'approved', 
    duration: 6, 
    budget: 'mid-range',
    waypoints: [
      { name: 'Shibuya Crossing', lat: 35.6598, lng: 139.7006, day: 1, description: 'World\'s busiest intersection' },
      { name: 'Senso-ji Temple', lat: 35.7148, lng: 139.7967, day: 2, description: 'Ancient Buddhist temple' },
      { name: 'Tokyo Skytree', lat: 35.7101, lng: 139.8107, day: 2, description: 'Tallest tower in Japan' },
      { name: 'Tsukiji Fish Market', lat: 35.6654, lng: 139.7706, day: 3, description: 'Famous seafood market' },
      { name: 'Meiji Shrine', lat: 35.6764, lng: 139.6993, day: 4, description: 'Shinto shrine in forest' }
    ]
  },
  { 
    id: 'trip5', 
    category: 'nature', 
    subKey: 'iceland-northern-lights', 
    title: 'Iceland Northern Lights', 
    desc: 'Natural wonders, geysers, and aurora borealis.', 
    likes: 145, 
    status: 'approved', 
    duration: 8, 
    budget: 'luxury',
    waypoints: [
      { name: 'Blue Lagoon', lat: 63.8800, lng: -22.4497, day: 1, description: 'Geothermal spa' },
      { name: 'Golden Circle', lat: 64.2556, lng: -20.5236, day: 2, description: 'Popular tourist route' },
      { name: 'Geysir', lat: 64.3106, lng: -20.2997, day: 3, description: 'Active geyser' },
      { name: 'Gullfoss Waterfall', lat: 64.3270, lng: -20.1200, day: 3, description: 'Magnificent waterfall' },
      { name: 'Jokulsarlon Glacier Lagoon', lat: 64.0476, lng: -16.1788, day: 5, description: 'Glacial lake' }
    ]
  },
  { 
    id: 'trip6', 
    category: 'cultural', 
    subKey: 'rome-italy', 
    title: 'Rome Historical Tour', 
    desc: 'Ancient history, art, and Italian cuisine.', 
    likes: 112, 
    status: 'approved', 
    duration: 4, 
    budget: 'mid-range',
    waypoints: [
      { name: 'Colosseum', lat: 41.8902, lng: 12.4922, day: 1, description: 'Ancient amphitheater' },
      { name: 'Roman Forum', lat: 41.8925, lng: 12.4858, day: 1, description: 'Ancient city center' },
      { name: 'Vatican City', lat: 41.9029, lng: 12.4534, day: 2, description: 'Smallest country in the world' },
      { name: 'Trevi Fountain', lat: 41.9009, lng: 12.4833, day: 3, description: 'Baroque fountain' },
      { name: 'Pantheon', lat: 41.8986, lng: 12.4768, day: 3, description: 'Ancient Roman temple' }
    ]
  },
  { 
    id: 'trip7', 
    category: 'adventure', 
    subKey: 'new-zealand', 
    title: 'New Zealand Adventure', 
    desc: 'Adventure sports, stunning landscapes, and friendly locals.', 
    likes: 178, 
    status: 'approved', 
    duration: 14, 
    budget: 'mid-range',
    waypoints: [
      { name: 'Auckland Sky Tower', lat: -36.8485, lng: 174.7633, day: 1, description: 'Tallest structure in NZ' },
      { name: 'Rotorua Geothermal Park', lat: -38.1368, lng: 176.2497, day: 3, description: 'Geothermal wonders' },
      { name: 'Queenstown', lat: -45.0312, lng: 168.6626, day: 6, description: 'Adventure capital' },
      { name: 'Milford Sound', lat: -44.6715, lng: 167.9253, day: 8, description: 'Fjord in Fiordland' }
    ]
  },
  { 
    id: 'trip8', 
    category: 'beach', 
    subKey: 'maldives', 
    title: 'Maldives Luxury Escape', 
    desc: 'Crystal clear waters, overwater villas, and relaxation.', 
    likes: 234, 
    status: 'approved', 
    duration: 7, 
    budget: 'luxury',
    waypoints: [
      { name: 'Male', lat: 4.1755, lng: 73.5093, day: 1, description: 'Capital city' },
      { name: 'Cocoa Island', lat: 3.7333, lng: 73.4167, day: 2, description: 'Luxury resort island' },
      { name: 'Baa Atoll', lat: 5.0833, lng: 72.9167, day: 4, description: 'UNESCO biosphere reserve' }
    ]
  }
];

// Role Names Mapping
const ROLE_NAMES = {
  'enterprise': 'Travel Agency',
  'teacher': 'Travel Blogger',
  'user': 'Traveler',
  'admin': 'Admin'
};

// Export to window for global access
window.TravelConfig = {
  STORAGE_KEY_PROJECTS,
  STORAGE_KEY_USERS,
  categories,
  defaultTrips,
  ROLE_NAMES
};

