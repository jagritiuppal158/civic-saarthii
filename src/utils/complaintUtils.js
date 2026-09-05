// Complaint ID Generator
export const generateComplaintId = (location = '') => {
  // Extract first 3 letters of the location the user typed, uppercase.
  // Fall back to 'CIV' if location is empty or too short.
  const raw = location.trim();
  const cityCode = raw.length >= 3
    ? raw.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X')
    : 'CIV';
  const year = new Date().getFullYear();
  const randomNum = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');

  return `CS-${cityCode}-${year}-${randomNum}`;
};

// Mock AI Resolution System
export const getAIResolution = (issueType, description) => {
  const resolutions = {
    'road-maintenance': {
      category: 'Infrastructure',
      urgency: 'High',
      canResolve: false,
      steps: [
        'Avoid the affected area if possible',
        'Report to local municipal corporation',
        'Follow up on the complaint using complaint ID'
      ],
      ecoPointsReward: 0
    },
    'street-lighting': {
      category: 'Safety',
      urgency: 'Medium',
      canResolve: false,
      steps: [
        'Check if the lightbulb needs replacement',
        'Contact electricity board to report fault',
        'Provide complaint ID for reference'
      ],
      ecoPointsReward: 0
    },
    'waste-management': {
      category: 'Sanitation',
      urgency: 'Medium',
      canResolve: true,
      steps: [
        'Segregate waste (wet and dry)',
        'Schedule collection with local authorities',
        'Mark bins for regular pickup',
        'Clean the area around bins'
      ],
      ecoPointsReward: 50
    },
    'water-supply': {
      category: 'Utilities',
      urgency: 'High',
      canResolve: false,
      steps: [
        'Check for leaks in your building',
        'Contact water supply department',
        'Submit complaint with location',
        'Request inspection'
      ],
      ecoPointsReward: 0
    },
    'tree-plantation': {
      category: 'Environment',
      urgency: 'Low',
      canResolve: true,
      steps: [
        'Identify suitable location for planting',
        'Prepare soil',
        'Plant sapling and water regularly',
        'Maintain for 60 days'
      ],
      ecoPointsReward: 100
    },
    'park-maintenance': {
      category: 'Recreation',
      urgency: 'Low',
      canResolve: true,
      steps: [
        'Organize community cleanup',
        'Remove debris and litter',
        'Report major damages to authorities',
        'Encourage community participation'
      ],
      ecoPointsReward: 75
    }
  };

  return resolutions[issueType] || {
    category: 'General',
    urgency: 'Medium',
    canResolve: false,
    steps: ['Report to relevant authority', 'Use complaint ID for tracking'],
    ecoPointsReward: 25
  };
};

// Eco Points History
export const getEcoPointsHistory = () => {
  return [
    { id: 1, action: 'Reported pothole', points: 10, date: '2026-02-05' },
    { id: 2, action: 'Community cleanup', points: 50, date: '2026-02-04' },
    { id: 3, action: 'Tree plantation', points: 100, date: '2026-02-03' }
  ];
};

// Badges
export const getBadges = (ecoPoints) => {
  const badges = [];
  
  if (ecoPoints >= 10) badges.push({ name: 'First Step', icon: '👣' });
  if (ecoPoints >= 50) badges.push({ name: 'Community Hero', icon: '🦸' });
  if (ecoPoints >= 100) badges.push({ name: 'Green Champion', icon: '🌱' });
  if (ecoPoints >= 250) badges.push({ name: 'Eco Warrior', icon: '⚔️' });
  if (ecoPoints >= 500) badges.push({ name: 'Guardian of Earth', icon: '🌍' });
  
  return badges;
};
