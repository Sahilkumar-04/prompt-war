import { TrustedContact, SafetyReport, SafetySession, NotificationItem, AccessibilitySettings, EmergencyConfig } from '../types';

export const INITIAL_CONTACTS: TrustedContact[] = [
  {
    id: 'c1',
    name: 'Sarah Johnson',
    relationship: 'Primary Emergency Contact',
    phone: '+1 (555) 234-5678',
    initials: 'SJ',
    isEmergencyPrimary: true,
    selected: true,
  },
  {
    id: 'c2',
    name: 'Michael Kim',
    relationship: 'Roommate',
    phone: '+1 (555) 876-5432',
    initials: 'MK',
    isEmergencyPrimary: false,
    selected: false,
  },
  {
    id: 'c3',
    name: 'Rahul Patel',
    relationship: 'Campus Buddy',
    phone: '+1 (555) 432-8910',
    initials: 'RP',
    isEmergencyPrimary: false,
    selected: true,
  },
];

export const INITIAL_REPORTS: SafetyReport[] = [
  {
    id: 'r1',
    title: 'Poor Lighting',
    location: 'Oak & 5th Ave',
    category: 'lighting',
    severity: 'moderate',
    timeAgo: '10m ago',
    timestamp: Date.now() - 10 * 60 * 1000,
    coordinates: { x: 75, y: 48 }, // Moderate pin on map
    upvotes: 8,
    description: 'Street lamps flickering along the pedestrian path near the biology lab.',
  },
  {
    id: 'r2',
    title: 'Unsafe Crossing',
    location: 'Main St Bridge',
    category: 'crossing',
    severity: 'high',
    timeAgo: '32m ago',
    timestamp: Date.now() - 32 * 60 * 1000,
    coordinates: { x: 33, y: 25 }, // High risk pin on map
    upvotes: 19,
    description: 'Traffic signal is down, blind curve with fast incoming vehicles.',
  },
  {
    id: 'r3',
    title: 'Construction Debris',
    location: 'Library Walkway South',
    category: 'hazard',
    severity: 'general',
    timeAgo: '1h ago',
    timestamp: Date.now() - 65 * 60 * 1000,
    coordinates: { x: 50, y: 68 }, // General pin on map
    upvotes: 4,
    description: 'Narrow walkway with exposed pipes, take the east perimeter path.',
  },
  {
    id: 'r4',
    title: 'Active Security Patrol',
    location: 'Science Quad & Plaza',
    category: 'patrol',
    severity: 'general',
    timeAgo: 'Just now',
    timestamp: Date.now() - 2 * 60 * 1000,
    coordinates: { x: 62, y: 60 },
    upvotes: 14,
    description: 'Campus police vehicle stationed with escort services available.',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Safety Check In Due',
    message: 'Your route passes near an active report: Poor Lighting at Oak & 5th Ave.',
    time: '5m ago',
    type: 'alert',
    read: false,
  },
  {
    id: 'n2',
    title: 'Circle Status Verified',
    message: 'Sarah Johnson and Rahul are synced to receive your active live location.',
    time: '20m ago',
    type: 'safe',
    read: false,
  },
  {
    id: 'n3',
    title: 'Campus Escort Available',
    message: 'Night security shuttles are running every 15 minutes until 2:00 AM.',
    time: '1h ago',
    type: 'info',
    read: true,
  },
];

export const INITIAL_HISTORY: SafetySession[] = [
  {
    id: 's-hist-1',
    userName: 'Alex Johnson',
    destination: 'University Hostel',
    expectedMinutes: 25,
    remainingSeconds: 0,
    totalSeconds: 1500,
    startTime: 'Yesterday, 10:45 PM',
    endTime: 'Yesterday, 11:08 PM',
    contacts: [INITIAL_CONTACTS[0], INITIAL_CONTACTS[2]],
    isLiveSharing: true,
    status: 'safe',
    checkIns: [
      { timestamp: '10:55 PM', message: 'Passed Engineering Quad safely' },
      { timestamp: '11:08 PM', message: 'Arrived at dorm hostel' },
    ],
    currentLocationName: 'University Hostel, Gate 2',
  },
  {
    id: 's-hist-2',
    userName: 'Alex Johnson',
    destination: 'Downtown Library',
    expectedMinutes: 15,
    remainingSeconds: 0,
    totalSeconds: 900,
    startTime: 'Aug 16, 8:15 PM',
    endTime: 'Aug 16, 8:28 PM',
    contacts: [INITIAL_CONTACTS[0]],
    isLiveSharing: true,
    status: 'safe',
    checkIns: [
      { timestamp: '8:28 PM', message: 'Safe arrival verified' },
    ],
    currentLocationName: 'Downtown Library Entrance',
  },
];

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  largeText: false,
  highContrast: false,
  reduceMotion: false,
  simplifiedInterface: false,
};

export const DEFAULT_EMERGENCY_CONFIG: EmergencyConfig = {
  autoCallEmergency: true,
  emergencyNumber: '112',
  bypassSilentMode: true,
  countdownSeconds: 5,
  customMessage: 'EMERGENCY: I need immediate help. My current live location is attached.',
};

export const HOTLINKED_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAguP7F2JNQZwpRd5A_wmvxTy6IdWXzZkA3jhSizLL6QZTCjitZu3keYfQs5ZRctClioA0_eSg8eg4LZ3OOrZnTsYvqC9Bz4P60asoBcQ7qEQ5OpK7Uq47AphfrbTuHMVp3TFrS6Ka5FJF5pHzKBjUJXVNMQpz2xVZ405tNVkMWGzBlrpqNTO12hh3fatJ827vqQOXTbxMJT9pG8MPaH1ZMCrjmU7fsgat42Ydm9sKFGhGdUTNNGMVy',
  safetyAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpuoFo1YsmC4-_Jw_VI4TdKOtnISKJJFvYqZGNebTioeEfAOdpO-62H_9GVUFuqjzLBYs0G56smeykNf864p-RJbRZA_SP8dMkRxFF15eJUiM7Al--cDcdgmF5hmjtJHd63nZ0Ai93I1bj6EK4hPXnYL1cUi6WbQfPjj9R8K7MgCcmSWrvLzuntQhr5XxCVWOVZG2DqYqrKVMSaAR1cTuUrhoDn2KQlf2Q5EBGtnJ4DHMK1vsQOp-D',
  communityAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQVEaBCNh-w12K81kVYBHkpIh7c5oGcpYhzc_-lEE5SltuWXyEzhcl5p9MYVB1hpl0aM3QpungK-Fjo42wX4Ko2aRkNY7gwi9jjYgIJUlfHtz9DB66Ft4hRBJV79vgBV53XyuenH8MP01V_o_sDWKC6dqJWsPyxbm8giOGcjkxpnrHbK7TYkRw7_62jMvokjCsldT_wE-5rlYsGqH15BrV-PqDlSRdam3xgIqapjtbRYeQl8ofrrlZ',
  settingsAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgcU98hH6RS58uy6UnDJZGTyXaTaOsN-2t9E4v_J944GaPOhHQVcJf_Ly6AGo8Qu78NipsoV5K-nhUt8H1WK1MWEFmEskOdYp4Qs38jJYyK3Elg6UMKLGz6xR7s-BJkRR2R1q8QywQl41XeICmV0IV-MC5A3vFsQgXM-ENVMb8NDSvw8lyrwejFps7qG3lkKMdyitKeoa6-NymxrytZs1VTJurle2JlbR_dO3IwGPNYC2kO4YGe2da',
  cityMap: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4DsvjzFiJwqg1L55cm3D8VFKr4ylD-EQPMZJ2yNjNSCDqBV9l8UO3CWl1A9qnNSppkDOY2ftS1WYbC8VUnImSEkadOrinMpsNwsDckHY-5RuLSeOnAQKyT_cu56foYUhnjR9t1nf6EZPx1GXdWuVw_rPuoOfJRVzuMTvZf1wlTFcrZcysZwhTG4hrBNbyKezEDTEcc3ycvVGUOtxUYSr4vbJDhyBXlvPIu_3VDrL1JGtgCFqqYlzB',
  campusMap: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWJ0lqWznXOpOTJeew6wB4mPZfSIpoJOOCF7Sf581FUwMRxhIsDEpM2lUp7i9vb17U-FEZb86W36WUJx2COiEP4bW_izK0_9gV5fb_k7-047BriwQbIUwk2tk3F7MfDH9p7BB7Lzj9_5J_hKGrVLMSMd6OWoAhAFOQogpLD9c5hDeBFpvKJ-bNATjW4w51y9tMD2JQ3sgVzbje-3tq5tpHnkIOADZ7oUWcytmZJJDNSFgL5tRy6rjb',
};
