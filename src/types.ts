export type TabType = 'home' | 'safety' | 'community' | 'history' | 'settings';

export type ActiveScreen = 'main' | 'start_session' | 'active_session' | 'emergency_mode' | 'how_it_works';

export interface TrustedContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  initials: string;
  isEmergencyPrimary: boolean;
  selected?: boolean;
}

export interface SafetySession {
  id: string;
  userName: string;
  destination: string;
  expectedMinutes: number;
  remainingSeconds: number;
  totalSeconds: number;
  startTime: string;
  endTime?: string;
  contacts: TrustedContact[];
  isLiveSharing: boolean;
  status: 'active' | 'safe' | 'emergency' | 'ended';
  checkIns: { timestamp: string; message: string }[];
  currentLocationName: string;
}

export type RiskLevel = 'low' | 'moderate' | 'elevated' | 'high';

export interface SafetyReport {
  id: string;
  title: string;
  location: string;
  category: 'lighting' | 'crossing' | 'hazard' | 'patrol' | 'suspicious';
  severity: 'high' | 'moderate' | 'general';
  timeAgo: string;
  timestamp: number;
  coordinates: { x: number; y: number }; // percentage on map
  upvotes: number;
  userVoted?: boolean;
  description?: string;
}

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
  simplifiedInterface: boolean;
}

export interface EmergencyConfig {
  autoCallEmergency: boolean;
  emergencyNumber: string;
  bypassSilentMode: boolean;
  countdownSeconds: number;
  customMessage: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'alert' | 'info' | 'safe';
  read: boolean;
}
