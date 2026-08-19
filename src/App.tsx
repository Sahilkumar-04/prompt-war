import React, { useState, useEffect } from 'react';
import {
  TabType,
  ActiveScreen,
  TrustedContact,
  SafetySession,
  SafetyReport,
  NotificationItem,
  AccessibilitySettings,
  EmergencyConfig,
} from './types';
import {
  INITIAL_CONTACTS,
  INITIAL_REPORTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_HISTORY,
  DEFAULT_ACCESSIBILITY,
  DEFAULT_EMERGENCY_CONFIG,
  HOTLINKED_IMAGES,
} from './data/initialData';
import { Header } from './components/Header';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeScreen } from './components/HomeScreen';
import { StartSessionScreen } from './components/StartSessionScreen';
import { ActiveSessionScreen } from './components/ActiveSessionScreen';
import { EmergencyModeScreen } from './components/EmergencyModeScreen';
import { SafetyIntelligenceScreen } from './components/SafetyIntelligenceScreen';
import { CommunityMapScreen } from './components/CommunityMapScreen';
import { CampusAdminScreen } from './components/CampusAdminScreen';
import { AccessibilityScreen } from './components/AccessibilityScreen';
import {
  HowItWorksModal,
  AddContactModal,
  AddReportModal,
  CallSimulatorModal,
} from './components/Modals';

export default function App() {
  // Navigation & Screen state
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('main');

  // App Data state
  const [contacts, setContacts] = useState<TrustedContact[]>(() => {
    const saved = localStorage.getItem('safecircle_contacts');
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  const [reports, setReports] = useState<SafetyReport[]>(() => {
    const saved = localStorage.getItem('safecircle_reports');
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [history, setHistory] = useState<SafetySession[]>(() => {
    const saved = localStorage.getItem('safecircle_history');
    return saved ? JSON.parse(saved) : INITIAL_HISTORY;
  });

  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(() => {
    const saved = localStorage.getItem('safecircle_accessibility');
    return saved ? JSON.parse(saved) : DEFAULT_ACCESSIBILITY;
  });

  const [emergencyConfig, setEmergencyConfig] = useState<EmergencyConfig>(DEFAULT_EMERGENCY_CONFIG);

  // Active Session State
  const [activeSession, setActiveSession] = useState<SafetySession | null>(null);
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);

  // Modals state
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [showAddContact, setShowAddContact] = useState(false);
  const [showAddReport, setShowAddReport] = useState(false);

  // Call simulator state
  const [activeCall, setActiveCall] = useState<{
    isOpen: boolean;
    name: string;
    phone: string;
    isEmergency?: boolean;
  }>({
    isOpen: false,
    name: '',
    phone: '',
    isEmergency: false,
  });

  // Persist state changes
  useEffect(() => {
    localStorage.setItem('safecircle_contacts', JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem('safecircle_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('safecircle_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('safecircle_accessibility', JSON.stringify(accessibility));

    // Apply accessibility classes to document body
    document.body.classList.toggle('accessibility-large-text', accessibility.largeText);
    document.body.classList.toggle('accessibility-high-contrast', accessibility.highContrast);
    document.body.classList.toggle('accessibility-reduce-motion', accessibility.reduceMotion);
  }, [accessibility]);

  // Primary Contact helper
  const primaryEmergencyContact =
    contacts.find((c) => c.isEmergencyPrimary) || contacts[0] || INITIAL_CONTACTS[0];

  // Session Handlers
  const handleStartSession = (data: {
    userName: string;
    destination: string;
    durationMinutes: number;
    selectedContacts: TrustedContact[];
  }) => {
    const totalSecs = data.durationMinutes * 60;
    const newSession: SafetySession = {
      id: `sess-${Date.now()}`,
      userName: data.userName,
      destination: data.destination,
      expectedMinutes: data.durationMinutes,
      remainingSeconds: totalSecs,
      totalSeconds: totalSecs,
      startTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      contacts: data.selectedContacts,
      isLiveSharing: true,
      status: 'active',
      checkIns: [{ timestamp: 'Just now', message: 'Session started' }],
      currentLocationName: 'Campus West Gate',
    };

    setActiveSession(newSession);
    setActiveScreen('active_session');

    // Add notification
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Safety Session Active',
        message: `Sharing live route to ${data.destination} with ${data.selectedContacts.length} contacts.`,
        time: 'Just now',
        type: 'safe',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleSafeArrival = () => {
    if (activeSession) {
      const completedSession: SafetySession = {
        ...activeSession,
        status: 'safe',
        endTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setHistory((prev) => [completedSession, ...prev]);
    }
    setActiveSession(null);
    setActiveScreen('main');
    setCurrentTab('home');

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Safe Arrival Verified 🎉',
        message: 'Your circle was notified that you arrived safely at your destination.',
        time: 'Just now',
        type: 'safe',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleEndSession = () => {
    setActiveSession(null);
    setActiveScreen('main');
  };

  const handleExtendSession = (seconds: number) => {
    if (!activeSession) return;
    setActiveSession((prev) =>
      prev
        ? {
            ...prev,
            remainingSeconds: prev.remainingSeconds + seconds,
            totalSeconds: prev.totalSeconds + seconds,
          }
        : null
    );
  };

  const handleAddCheckIn = (message: string) => {
    if (!activeSession) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setActiveSession((prev) =>
      prev
        ? {
            ...prev,
            checkIns: [...prev.checkIns, { timestamp: time, message }],
          }
        : null
    );
    setHasCheckedInToday(true);
  };

  const handleTriggerEmergency = () => {
    setActiveScreen('emergency_mode');
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: '🚨 EMERGENCY PROTOCOL TRIGGERED',
        message: `High-priority alert dispatched to ${primaryEmergencyContact.name}.`,
        time: 'Just now',
        type: 'alert',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleCancelEmergency = () => {
    if (activeSession) {
      setActiveScreen('active_session');
    } else {
      setActiveScreen('main');
      setCurrentTab('home');
    }
  };

  // Contacts handlers
  const handleAddContact = (newContactData: Omit<TrustedContact, 'id' | 'initials'>) => {
    const names = newContactData.name.trim().split(' ');
    const initials =
      names.length > 1
        ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
        : newContactData.name.slice(0, 2).toUpperCase();

    const created: TrustedContact = {
      ...newContactData,
      id: `c-${Date.now()}`,
      initials,
    };

    setContacts((prev) => {
      let updated = [...prev];
      if (created.isEmergencyPrimary) {
        updated = updated.map((c) => ({ ...c, isEmergencyPrimary: false }));
      }
      return [...updated, created];
    });
  };

  const handleDeleteContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  // Community Reports Handlers
  const handleAddReport = (
    newReportData: Omit<SafetyReport, 'id' | 'timeAgo' | 'timestamp' | 'upvotes'>
  ) => {
    const created: SafetyReport = {
      ...newReportData,
      id: `r-${Date.now()}`,
      timeAgo: 'Just now',
      timestamp: Date.now(),
      upvotes: 1,
    };
    setReports((prev) => [created, ...prev]);

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Report Published',
        message: `Your safety report "${created.title}" is now visible to nearby students.`,
        time: 'Just now',
        type: 'info',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleUpvoteReport = (id: string) => {
    setReports((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const voted = !r.userVoted;
          return {
            ...r,
            upvotes: voted ? r.upvotes + 1 : r.upvotes - 1,
            userVoted: voted,
          };
        }
        return r;
      })
    );
  };

  // Call Handlers
  const handleInitiateCall = (name: string, phone: string, isEmergency = false) => {
    setActiveCall({
      isOpen: true,
      name,
      phone,
      isEmergency,
    });
  };

  const handleSendEmergencySMS = () => {
    const msg = encodeURIComponent(
      `${emergencyConfig.customMessage} Live Location: https://safecircle.app/live/${activeSession?.id || 'alert'}`
    );
    window.open(`sms:${primaryEmergencyContact.phone}?body=${msg}`, '_blank');
  };

  const handleShareLocation = () => {
    const shareUrl = `https://safecircle.app/track/${activeSession?.id || 'live-pin'}`;
    if (navigator.share) {
      navigator
        .share({
          title: 'SafeCircle Live Location Tracking',
          text: 'Follow my live route on SafeCircle:',
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl);
    }
  };

  // Tab Header Avatar selection to match mockup assets
  const getAvatarForTab = () => {
    switch (currentTab) {
      case 'safety':
        return HOTLINKED_IMAGES.safetyAvatar;
      case 'community':
        return HOTLINKED_IMAGES.communityAvatar;
      case 'settings':
        return HOTLINKED_IMAGES.settingsAvatar;
      default:
        return HOTLINKED_IMAGES.logo;
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1229] text-[#dce1ff] flex flex-col antialiased">
      {/* Fullscreen Emergency Mode Screen */}
      {activeScreen === 'emergency_mode' ? (
        <EmergencyModeScreen
          primaryContact={primaryEmergencyContact}
          destination={activeSession?.destination || 'University Hostel'}
          onCancelEmergency={handleCancelEmergency}
          onInitiateCall={(name, phone) => handleInitiateCall(name, phone, false)}
          onSendEmergencySMS={handleSendEmergencySMS}
          onShareLocation={handleShareLocation}
          onCallEmergencyServices={() =>
            handleInitiateCall('Campus Emergency & 112 Dispatch', emergencyConfig.emergencyNumber, true)
          }
        />
      ) : activeScreen === 'start_session' ? (
        <StartSessionScreen
          onBack={() => setActiveScreen('main')}
          onStartSession={handleStartSession}
          contacts={contacts}
          onOpenAddContact={() => setShowAddContact(true)}
        />
      ) : activeScreen === 'active_session' && activeSession ? (
        <ActiveSessionScreen
          session={activeSession}
          onSafeArrival={handleSafeArrival}
          onTriggerEmergency={handleTriggerEmergency}
          onEndSession={handleEndSession}
          onExtendSession={handleExtendSession}
          onAddCheckIn={handleAddCheckIn}
        />
      ) : (
        /* Regular Tab View */
        <>
          {/* Main Top Header */}
          <Header
            currentTab={currentTab}
            onTabChange={(tab) => {
              setCurrentTab(tab);
              setActiveScreen('main');
            }}
            notifications={notifications}
            onMarkNotificationRead={(id) =>
              setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: true } : n))
              )
            }
            onClearNotifications={() =>
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
            }
            onOpenSettings={() => {
              setCurrentTab('settings');
              setActiveScreen('main');
            }}
            avatarUrl={getAvatarForTab()}
          />

          {/* Active Safety Banner if session is currently ticking in background */}
          {activeSession && (
            <div
              onClick={() => setActiveScreen('active_session')}
              className="bg-[#4d8eff] text-[#00285d] px-4 py-2.5 flex items-center justify-between cursor-pointer sticky top-[65px] z-40 shadow-lg"
            >
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
                <span>Active Safety Session to {activeSession.destination}</span>
              </div>
              <span className="text-xs font-black bg-white/30 px-2 py-0.5 rounded-full">
                View Timer ➔
              </span>
            </div>
          )}

          {/* Tab Screen Content */}
          <main className="flex-1 w-full flex flex-col">
            {currentTab === 'home' && (
              <HomeScreen
                onStartSessionClick={() => setActiveScreen('start_session')}
                onHowItWorksClick={() => setShowHowItWorks(true)}
                onConfigureSOSClick={() => {
                  setCurrentTab('settings');
                }}
                onManageCircleClick={() => {
                  setCurrentTab('settings');
                }}
                onTriggerEmergency={handleTriggerEmergency}
                accessibility={accessibility}
              />
            )}

            {currentTab === 'safety' && (
              <SafetyIntelligenceScreen
                primaryContact={primaryEmergencyContact}
                onCheckIn={() => {
                  setHasCheckedInToday(true);
                  setNotifications((prev) => [
                    {
                      id: `notif-${Date.now()}`,
                      title: 'Check-in Verified',
                      message: `Logged safe status with ${primaryEmergencyContact.name}.`,
                      time: 'Just now',
                      type: 'safe',
                      read: false,
                    },
                    ...prev,
                  ]);
                }}
                hasCheckedIn={hasCheckedInToday}
              />
            )}

            {currentTab === 'community' && (
              <CommunityMapScreen
                reports={reports}
                onOpenReportModal={() => setShowAddReport(true)}
                onUpvoteReport={handleUpvoteReport}
              />
            )}

            {currentTab === 'history' && (
              <CampusAdminScreen
                history={history}
                onOpenReportDetails={() => setCurrentTab('community')}
              />
            )}

            {currentTab === 'settings' && (
              <AccessibilityScreen
                accessibility={accessibility}
                onUpdateAccessibility={(key, val) =>
                  setAccessibility((prev) => ({ ...prev, [key]: val }))
                }
                emergencyConfig={emergencyConfig}
                onUpdateEmergencyConfig={(updates) =>
                  setEmergencyConfig((prev) => ({ ...prev, ...updates }))
                }
                contacts={contacts}
                onOpenAddContact={() => setShowAddContact(true)}
                onDeleteContact={handleDeleteContact}
              />
            )}
          </main>

          {/* Bottom Dock for Mobile */}
          <BottomNavBar
            currentTab={currentTab}
            onTabChange={(tab) => {
              setCurrentTab(tab);
              setActiveScreen('main');
            }}
          />
        </>
      )}

      {/* Global Modals */}
      <HowItWorksModal
        isOpen={showHowItWorks}
        onClose={() => setShowHowItWorks(false)}
        onStartSession={() => setActiveScreen('start_session')}
      />

      <AddContactModal
        isOpen={showAddContact}
        onClose={() => setShowAddContact(false)}
        onAddContact={handleAddContact}
      />

      <AddReportModal
        isOpen={showAddReport}
        onClose={() => setShowAddReport(false)}
        onAddReport={handleAddReport}
      />

      <CallSimulatorModal
        isOpen={activeCall.isOpen}
        contactName={activeCall.name}
        phoneNumber={activeCall.phone}
        isEmergencyLine={activeCall.isEmergency}
        onEndCall={() => setActiveCall((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
