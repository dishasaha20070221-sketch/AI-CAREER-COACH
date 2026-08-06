import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User, UserRole, Theme, SavedItem, ActivityEvent, NotificationPrefs, PrivacySettings } from '@/types';
import { usersByRole, defaultNotificationPrefs, defaultPrivacySettings, initialActivityHistory } from '@/data/mockData';

type AppView =
  | 'landing' | 'login' | 'signup' | 'onboarding'
  | string;

interface AppContextValue {
  user: User | null;
  login: (role: UserRole, overrides?: Partial<User>) => void;
  logout: () => void;
  updateUser: (patch: Partial<User>) => void;
  theme: Theme;
  toggleTheme: () => void;
  view: AppView;
  setView: (v: AppView) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  notificationsOpen: boolean;
  setNotificationsOpen: (v: boolean) => void;
  savedItems: SavedItem[];
  toggleSave: (item: Omit<SavedItem, 'id' | 'savedAt'>) => void;
  isSaved: (type: SavedItem['type'], refId: string) => boolean;
  activityHistory: ActivityEvent[];
  logActivity: (event: Omit<ActivityEvent, 'id' | 'time'>) => void;
  notificationPrefs: NotificationPrefs;
  setNotificationPrefs: (prefs: NotificationPrefs) => void;
  privacySettings: PrivacySettings;
  setPrivacySettings: (settings: PrivacySettings) => void;
  deleteAccount: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [theme, setTheme] = useState<Theme>('dark');
  const [view, setView] = useState<AppView>('landing');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [savedItems, setSavedItems] = useState<SavedItem[]>([
    { id: 'sv1', type: 'career', refId: 'c1', title: 'Software Engineer', subtitle: 'Technology · ₹8–40 LPA', savedAt: 'Jul 28' },
    { id: 'sv2', type: 'career', refId: 'c5', title: 'AI Research Engineer', subtitle: 'Technology · ₹15–60 LPA', savedAt: 'Jul 26' },
    { id: 'sv3', type: 'college', refId: 'col1', title: 'IIT Bombay', subtitle: 'Mumbai · #1 ranked', savedAt: 'Jul 25' },
    { id: 'sv4', type: 'scholarship', refId: 's2', title: 'Tata Scholarship for STEM', subtitle: '₹2,00,000/year', savedAt: 'Jul 24' },
    { id: 'sv5', type: 'job', refId: 'j1', title: 'Software Engineer Intern', subtitle: 'TechNova Inc. · 94% match', savedAt: 'Jul 30' },
  ]);
  const [activityHistory, setActivityHistory] = useState<ActivityEvent[]>(initialActivityHistory);
  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>(defaultNotificationPrefs);
  const [privacySettings, setPrivacySettings] = useState<PrivacySettings>(defaultPrivacySettings);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  const login = (role: UserRole, overrides?: Partial<User>) => {
    const baseUser = usersByRole[role];
    const mergedUser = { ...baseUser, ...overrides };
    setUser(mergedUser);
    setView(role === 'student' ? 'onboarding' : `${role}-dashboard`);
    setSidebarOpen(true);
  };

  const logout = () => {
    setUser(null);
    setView('landing');
    setSavedItems([]);
    setActivityHistory(initialActivityHistory);
    setNotificationPrefs(defaultNotificationPrefs);
    setPrivacySettings(defaultPrivacySettings);
  };

  const updateUser = (patch: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const toggleSave = (item: Omit<SavedItem, 'id' | 'savedAt'>) => {
    setSavedItems((prev) => {
      const existing = prev.find((s) => s.type === item.type && s.refId === item.refId);
      if (existing) {
        return prev.filter((s) => s.id !== existing.id);
      }
      return [...prev, { ...item, id: `sv${Date.now()}`, savedAt: 'Just now' }];
    });
  };

  const isSaved = (type: SavedItem['type'], refId: string) =>
    savedItems.some((s) => s.type === type && s.refId === refId);

  const logActivity = (event: Omit<ActivityEvent, 'id' | 'time'>) => {
    setActivityHistory((prev) => [
      { ...event, id: `ac${Date.now()}`, time: 'Just now' },
      ...prev,
    ]);
  };

  const deleteAccount = () => {
    logout();
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <AppContext.Provider
      value={{
        user, login, logout, updateUser, theme, toggleTheme,
        view, setView, sidebarOpen, setSidebarOpen,
        notificationsOpen, setNotificationsOpen,
        savedItems, toggleSave, isSaved,
        activityHistory, logActivity,
        notificationPrefs, setNotificationPrefs,
        privacySettings, setPrivacySettings,
        deleteAccount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
