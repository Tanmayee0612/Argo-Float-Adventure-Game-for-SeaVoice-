export enum GameState {
  Idle = 'IDLE',
  Diving = 'DIVING',
  Collecting = 'COLLECTING',
  Surfacing = 'SURFACING',
  Processing = 'PROCESSING',
  GameOver = 'GAME_OVER',
  Traveling = 'TRAVELING',
}

export enum BadgeId {
  SunlightExplorer = 'SUNLIGHT_EXPLORER',
  TwilightZoneExplorer = 'TWILIGHT_ZONE_EXPLORER',
  MidnightZoneExplorer = 'MIDNIGHT_ZONE_EXPLORER',
  DeepDiver = 'DEEP_DIVER',
  AbyssVoyager = 'ABYSS_VOYAGER',
  DataMaster = 'DATA_MASTER',
  AtlanticExplorer = 'ATLANTIC_EXPLORER',
  PacificExplorer = 'PACIFIC_EXPLORER',
  IndianExplorer = 'INDIAN_EXPLORER',
  ArcticExplorer = 'ARCTIC_EXPLORER',
  SouthernExplorer = 'SOUTHERN_EXPLORER',
  WorldTraveler = 'WORLD_TRAVELER',
  ClimateHero = 'CLIMATE_HERO',
}

export enum LocationId {
    NorthAtlantic = 'NORTH_ATLANTIC',
    SouthAtlantic = 'SOUTH_ATLANTIC',
    NorthPacific = 'NORTH_PACIFIC',
    SouthPacific = 'SOUTH_PACIFIC',
    Indian = 'INDIAN',
    Arctic = 'ARCTIC',
    Southern = 'SOUTHERN',
}

export interface Location {
    id: LocationId;
    name: string;
    coords: { x: number, y: number };
}

export interface Badge {
  id: BadgeId;
  name: string;
  description: string;
  icon: string;
  condition: (args: { depth: number; dataCollected: number; location: LocationId, earnedBadges: Set<BadgeId> }) => boolean;
}