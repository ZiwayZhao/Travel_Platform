/**
 * Project Structure Configuration System
 * 
 * This configuration defines all section structures for trip detail pages
 * When teammates update this config, the trip creation form will automatically sync
 * 
 * Config Version: v1.0.0
 * Last Updated: 2024
 */

(function() {
  'use strict';
  
  window.ProjectStructureConfig = {
    // Config version
    version: '1.0.0',
    
    // Section definitions list
    sections: [
      {
        key: 'background',
        name: 'Trip Overview',
        type: 'notebook',  // notebook | quiz | comments | custom
        required: true,
        order: 1,
        description: 'Trip overview and introduction',
        notebookConfig: {
          defaultCells: [
            { type: 'markdown', content: '# Trip Overview\n\nWelcome to your travel journey! This trip offers a perfect blend of culture, adventure, and relaxation.' },
            { type: 'markdown', content: '## Destination Information\n\n- **Location**: [Destination Name]\n- **Duration**: [Number] days\n- **Best Time to Visit**: [Season/Month]\n- **Climate**: [Weather info]' },
            { type: 'code', content: '# Calculate trip duration\nfrom datetime import datetime, timedelta\n\nstart_date = datetime(2024, 6, 1)\nend_date = datetime(2024, 6, 7)\nduration = (end_date - start_date).days\n\nprint(f"Trip Duration: {duration} days")\nprint(f"Start: {start_date.strftime(\'%B %d, %Y\')}")\nprint(f"End: {end_date.strftime(\'%B %d, %Y\')}")', language: 'python' },
            { type: 'markdown', content: '## Trip Highlights\n\n- Iconic landmarks and attractions\n- Local cuisine and dining experiences\n- Cultural activities and events\n- Scenic views and photo opportunities' },
            { type: 'markdown', content: '## Travel Tips\n\n- Best transportation options\n- Currency and payment methods\n- Language and communication\n- Safety and health considerations' }
          ],
          allowedCellTypes: ['markdown', 'code', 'table'],
          defaultLanguage: 'python'
        }
      },
      {
        key: 'itinerary',
        name: 'Itinerary Details',
        type: 'notebook',
        required: true,
        order: 2,
        description: 'Day-by-day itinerary',
        notebookConfig: {
          defaultCells: [
            { type: 'markdown', content: '# Day-by-Day Itinerary\n\nDetailed schedule for each day of your trip, including activities, meals, and transportation.' },
            { type: 'markdown', content: '## Day 1: Arrival & Exploration\n\n**Morning**: Arrive at destination, check-in to accommodation\n**Afternoon**: Explore local area, visit nearby attractions\n**Evening**: Welcome dinner at local restaurant' },
            { type: 'code', content: '# Calculate daily schedule\ndef plan_day(day_num, activities):\n    schedule = {\n        "day": day_num,\n        "morning": activities.get("morning", []),\n        "afternoon": activities.get("afternoon", []),\n        "evening": activities.get("evening", [])\n    }\n    return schedule\n\n# Example\nday1 = plan_day(1, {\n    "morning": ["Arrival", "Check-in"],\n    "afternoon": ["City tour", "Museum visit"],\n    "evening": ["Welcome dinner"]\n})\nprint(day1)', language: 'python' },
            { type: 'markdown', content: '## Day 2: Main Attractions\n\nVisit the most famous landmarks and attractions. Plan for adequate time at each location.' },
            { type: 'markdown', content: '## Day 3: Cultural Experiences\n\nImmerse yourself in local culture through workshops, performances, or guided tours.' }
          ],
          allowedCellTypes: ['markdown', 'code'],
          defaultLanguage: 'python'
        }
      },
      {
        key: 'attractions',
        name: 'Attractions & Activities',
        type: 'notebook',
        required: false,
        order: 3,
        parent: 'itinerary',
        description: 'Detailed attraction information',
        notebookConfig: {
          defaultCells: [
            { type: 'markdown', content: '# Top Attractions\n\nDetailed information about must-visit places, including opening hours, ticket prices, and tips.' },
            { type: 'table', content: {
              title: 'Attraction Details',
              data: {
                name: ['Attraction 1', 'Attraction 2', 'Attraction 3'],
                hours: ['9:00 AM - 6:00 PM', '10:00 AM - 8:00 PM', '8:00 AM - 5:00 PM'],
                price: ['$20', 'Free', '$15'],
                rating: ['4.5/5', '4.8/5', '4.2/5']
              }
            }},
            { type: 'markdown', content: 'Each attraction offers unique experiences. Plan your visit based on your interests and available time.' },
            { type: 'code', content: '# Calculate total attraction costs\nattractions = [\n    {"name": "Museum", "price": 20},\n    {"name": "Park", "price": 0},\n    {"name": "Tower", "price": 15}\n]\n\ntotal_cost = sum(a["price"] for a in attractions)\nprint(f"Total attraction costs: ${total_cost}")', language: 'python' }
          ],
          allowedCellTypes: ['markdown', 'code', 'table'],
          defaultLanguage: 'python'
        }
      },
      {
        key: 'alternatives',
        name: 'Alternative Options',
        type: 'notebook',
        required: false,
        order: 4,
        parent: 'itinerary',
        description: 'Alternative routes and backup plans',
        notebookConfig: {
          defaultCells: [
            { type: 'markdown', content: '# Alternative Plans\n\nBackup options in case of weather changes, closures, or if you want to customize your trip.' },
            { type: 'markdown', content: '## Weather Alternatives\n\n- Indoor activities for rainy days\n- Alternative outdoor activities\n- Covered markets and shopping areas' },
            { type: 'markdown', content: '## Budget-Friendly Options\n\n- Free attractions and activities\n- Local markets instead of restaurants\n- Public transportation tips' }
          ],
          allowedCellTypes: ['markdown', 'code'],
          defaultLanguage: 'python'
        }
      },
      {
        key: 'customization',
        name: 'Customization Suggestions',
        type: 'notebook',
        required: false,
        order: 5,
        description: 'Personalization tips and suggestions',
        notebookConfig: {
          defaultCells: [
            { type: 'markdown', content: '# Customize Your Trip\n\nTips and suggestions to personalize your travel experience based on your preferences.' },
            { type: 'markdown', content: '## Budget Optimization\n\n- Save money on accommodations\n- Find affordable dining options\n- Use public transportation\n- Look for free activities' },
            { type: 'code', content: '# Budget calculator\ndef calculate_daily_budget(total_budget, days):\n    daily = total_budget / days\n    return {\n        "accommodation": daily * 0.4,\n        "food": daily * 0.3,\n        "activities": daily * 0.2,\n        "transport": daily * 0.1\n    }\n\nbudget = calculate_daily_budget(1000, 7)\nfor category, amount in budget.items():\n    print(f"{category.capitalize()}: ${amount:.2f}")', language: 'python' },
            { type: 'markdown', content: '## Time-Saving Tips\n\n- Book tickets in advance\n- Use skip-the-line passes\n- Plan routes efficiently\n- Group nearby attractions' }
          ],
          allowedCellTypes: ['markdown', 'code'],
          defaultLanguage: 'python'
        }
      },
      {
        key: 'preferences',
        name: 'Travel Preferences Quiz',
        type: 'quiz',
        required: false,
        order: 6,
        description: 'Travel style and preferences quiz',
        quizConfig: {
          minQuestions: 1,
          maxQuestions: 10,
          defaultQuestions: 5,
          defaultQuizData: [
            {
              question: "What is your preferred travel pace?",
              options: ["Relaxed - I like to take my time", "Moderate - Balanced schedule", "Fast-paced - See as much as possible", "Flexible - Depends on the day"],
              correct: 1
            },
            {
              question: "What type of activities interest you most?",
              options: ["Museums and cultural sites", "Outdoor adventures", "Nightlife and entertainment", "Food tours and cooking classes"],
              correct: 0
            },
            {
              question: "What is your budget range per day?",
              options: ["$50-100", "$100-200", "$200-500", "$500+"],
              correct: 1
            },
            {
              question: "How do you prefer to get around?",
              options: ["Walking", "Public transport", "Taxi/Uber", "Car rental"],
              correct: 1
            },
            {
              question: "What is your group size?",
              options: ["Solo traveler", "Couple", "Family (3-4)", "Group (5+)"],
              correct: 1
            }
          ]
        }
      },
      {
        key: 'reviews',
        name: 'Travel Reviews & Tips',
        type: 'comments',
        required: false,
        order: 7,
        description: 'User reviews and travel tips',
        commentsConfig: {
          allowInitialComments: true,
          defaultInitialComments: []
        }
      },
      {
        key: 'group',
        name: 'Travel Group Chat',
        type: 'custom',
        required: false,
        order: 8,
        description: 'Group planning and collaboration',
        customRenderer: 'renderChannelsSection',
        formConfig: {
          enabled: false
        }
      }
    ],
    
    // Get section config
    getSection(key) {
      return this.sections.find(s => s.key === key);
    },
    
    // Get all sections (sorted by order)
    getAllSections() {
      return [...this.sections].sort((a, b) => a.order - b.order);
    },
    
    // Get root sections (sections without parent)
    getRootSections() {
      return this.sections.filter(s => !s.parent).sort((a, b) => a.order - b.order);
    },
    
    // Get child sections
    getChildSections(parentKey) {
      return this.sections.filter(s => s.parent === parentKey).sort((a, b) => a.order - b.order);
    },
    
    // Get sections that should be shown in trip creation form
    getFormSections() {
      return this.sections.filter(s => {
        if (s.type === 'custom' && s.formConfig && s.formConfig.enabled === false) {
          return false;
        }
        return true;
      }).sort((a, b) => a.order - b.order);
    },
    
    // Get default content (for new trips)
    getDefaultContent(sectionKey) {
      const section = this.getSection(sectionKey);
      if (!section) return null;
      
      switch (section.type) {
        case 'notebook':
          return section.notebookConfig?.defaultCells || [];
        case 'quiz':
          return section.quizConfig?.defaultQuizData || [];
        case 'comments':
          return section.commentsConfig?.defaultInitialComments || [];
        default:
          return null;
      }
    },
    
    // Check config version
    checkVersion() {
      const storedVersion = localStorage.getItem('project_structure_config_version');
      if (storedVersion && storedVersion !== this.version) {
        console.log(`[ProjectStructureConfig] Config version updated: ${storedVersion} -> ${this.version}`);
        this.migrateConfig(storedVersion, this.version);
      }
      localStorage.setItem('project_structure_config_version', this.version);
    },
    
    // Config migration (if needed)
    migrateConfig(oldVersion, newVersion) {
      console.log(`[ProjectStructureConfig] Executing config migration...`);
      // Handle version migration logic
    }
  };
  
  // Check version on initialization
  if (window.ProjectStructureConfig) {
    window.ProjectStructureConfig.checkVersion();
  }
  
  console.log('[ProjectStructureConfig] Config system loaded, version:', window.ProjectStructureConfig.version);
})();
