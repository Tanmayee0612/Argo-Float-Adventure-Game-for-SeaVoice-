import { Badge, BadgeId, Location, LocationId } from './types';

export const INITIAL_BATTERY = 100;
export const MAX_DEPTH = 2000;
export const DIVE_SPEED = 20;
export const SURFACE_SPEED = 40;
export const BATTERY_DRAIN_RATE = 0.2;
export const DATA_COLLECTION_RATE = 5;

export const LOCATIONS: Location[] = [
    { id: LocationId.NorthAtlantic, name: "North Atlantic Ocean", coords: { x: 35, y: 40 } },
    { id: LocationId.SouthAtlantic, name: "South Atlantic Ocean", coords: { x: 45, y: 70 } },
    { id: LocationId.NorthPacific, name: "North Pacific Ocean", coords: { x: 80, y: 45 } },
    { id: LocationId.SouthPacific, name: "South Pacific Ocean", coords: { x: 75, y: 75 } },
    { id: LocationId.Indian, name: "Indian Ocean", coords: { x: 60, y: 70 } },
    { id: LocationId.Arctic, name: "Arctic Ocean", coords: { x: 50, y: 10 } },
    { id: LocationId.Southern, name: "Southern Ocean", coords: { x: 50, y: 90 } },
];

const hasExplored = (ids: LocationId[], earnedBadges: Set<BadgeId>) => {
    const explorerBadges: Record<LocationId, BadgeId> = {
        [LocationId.NorthAtlantic]: BadgeId.AtlanticExplorer,
        [LocationId.SouthAtlantic]: BadgeId.AtlanticExplorer,
        [LocationId.NorthPacific]: BadgeId.PacificExplorer,
        [LocationId.SouthPacific]: BadgeId.PacificExplorer,
        [LocationId.Indian]: BadgeId.IndianExplorer,
        [LocationId.Arctic]: BadgeId.ArcticExplorer,
        [LocationId.Southern]: BadgeId.SouthernExplorer,
    };
    return ids.every(id => earnedBadges.has(explorerBadges[id]));
}


export const BADGES: Badge[] = [
  // Depth Badges
  {
    id: BadgeId.SunlightExplorer,
    name: 'Sunlight Explorer',
    description: 'Dive into the Sunlight Zone (below 100m).',
    icon: '☀️',
    condition: ({ depth }) => depth > 100,
  },
  {
    id: BadgeId.TwilightZoneExplorer,
    name: 'Twilight Zone Explorer',
    description: 'Explore the Twilight Zone (below 500m).',
    icon: '🌥️',
    condition: ({ depth }) => depth > 500,
  },
  {
    id: BadgeId.MidnightZoneExplorer,
    name: 'Midnight Zone Explorer',
    description: 'Venture into the Midnight Zone (below 1000m).',
    icon: '🌙',
    condition: ({ depth }) => depth > 1000,
  },
  {
    id: BadgeId.DeepDiver,
    name: 'Deep Diver',
    description: 'Reach a depth of over 1500 meters.',
    icon: '🌊',
    condition: ({ depth }) => depth > 1500,
  },
  {
    id: BadgeId.AbyssVoyager,
    name: 'Abyss Voyager',
    description: 'Reach the crushing depths of the abyss (2000m).',
    icon: '🐙',
    condition: ({ depth }) => depth >= 2000,
  },
  // Data & Performance Badges
  {
    id: BadgeId.DataMaster,
    name: 'Data Master',
    description: 'Collect over 300 data points in a single dive.',
    icon: '📈',
    condition: ({ dataCollected }) => dataCollected > 300,
  },
  // Location Badges
  {
    id: BadgeId.AtlanticExplorer,
    name: 'Atlantic Explorer',
    description: 'Collect data from the Atlantic Ocean.',
    icon: '🧭',
    condition: ({ location }) => location === LocationId.NorthAtlantic || location === LocationId.SouthAtlantic,
  },
  {
    id: BadgeId.PacificExplorer,
    name: 'Pacific Explorer',
    description: 'Collect data from the Pacific Ocean.',
    icon: '🗺️',
    condition: ({ location }) => location === LocationId.NorthPacific || location === LocationId.SouthPacific,
  },
  {
    id: BadgeId.IndianExplorer,
    name: 'Indian Explorer',
    description: 'Collect data from the Indian Ocean.',
    icon: '⛵',
    condition: ({ location }) => location === LocationId.Indian,
  },
  {
    id: BadgeId.ArcticExplorer,
    name: 'Arctic Explorer',
    description: 'Collect data from the chilly Arctic Ocean.',
    icon: '❄️',
    condition: ({ location }) => location === LocationId.Arctic,
  },
  {
    id: BadgeId.SouthernExplorer,
    name: 'Southern Explorer',
    description: 'Collect data from the wild Southern Ocean.',
    icon: '🐧',
    condition: ({ location }) => location === LocationId.Southern,
  },
  // Meta Badges
  {
    id: BadgeId.WorldTraveler,
    name: 'World Traveler',
    description: 'Visit at least 3 different major oceans.',
    icon: '🌍',
    condition: ({ earnedBadges }) => {
        const explorerBadges = new Set([
            BadgeId.AtlanticExplorer,
            BadgeId.PacificExplorer,
            BadgeId.IndianExplorer,
            BadgeId.ArcticExplorer,
            BadgeId.SouthernExplorer
        ]);
        let count = 0;
        earnedBadges.forEach(badgeId => {
            if (explorerBadges.has(badgeId)) {
                count++;
            }
        });
        return count >= 2; // The current one hasn't been added yet, so check for 2 previous ones.
    }
  },
  {
      id: BadgeId.ClimateHero,
      name: 'Climate Hero',
      description: 'The Golden Fleece! Collect data from every ocean.',
      icon: '🏆',
      condition: ({ earnedBadges }) => {
        const requiredExplorations = new Set([
            BadgeId.AtlanticExplorer,
            BadgeId.PacificExplorer,
            BadgeId.IndianExplorer,
            BadgeId.ArcticExplorer,
            BadgeId.SouthernExplorer
        ]);
        
        for (const badge of requiredExplorations) {
            if (!earnedBadges.has(badge)) {
                return false;
            }
        }
        return true;
      }
  }
];