import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PageHeader, SectionCard } from '@/components/ui/Layout';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import * as Icons from 'lucide-react';
import type { NotificationPrefs, PrivacySettings } from '@/types';

const notifOptions: { key: keyof NotificationPrefs; label: string; desc: string; icon: string }[] = [
  { key: 'newJobs', label: 'New Job Matches', desc: 'When a new job matches your profile 85%+', icon: 'Briefcase' },
  { key: 'scholarships', label: 'Scholarship Alerts', desc: 'Scholarship deadlines and new opportunities', icon: 'Award' },
  { key: 'mentorSessions', label: 'Mentor Sessions', desc: 'Reminders for upcoming mentor sessions', icon: 'CalendarDays' },
  { key: 'achievements', label: 'Achievements', desc: 'When you earn a new badge or milestone', icon: 'Trophy' },
  { key: 'weeklyReport', label: 'Weekly Progress Report', desc: 'Summary of your week every Sunday', icon: 'FileBarChart' },
  { key: 'productUpdates', label: 'Product Updates', desc: 'New features and platform announcements', icon: 'Sparkles' },
];

const privacyOptions: { key: keyof PrivacySettings; label: string; desc: string; icon: string }[] = [
  { key: 'profileVisible', label: 'Public Profile', desc: 'Allow mentors and recruiters to see your profile', icon: 'Eye' },
  { key: 'showProgress', label: 'Show Progress', desc: 'Let your parents/mentors see your learning progress', icon: 'TrendingUp' },
  { key: 'showAchievements', label: 'Show Achievements', desc: 'Display your badges and achievements publicly', icon: 'Trophy' },
  { key: 'allowMentorMessages', label: 'Mentor Messages', desc: 'Allow assigned mentors to message you', icon: 'MessageSquare' },
  { key: 'dataCollection', label: 'Data Collection', desc: 'Allow analytics to improve AI recommendations', icon: 'Database' },
];

export function SettingsPage() {
  const { user, notificationPrefs, setNotificationPrefs, privacySettings, setPrivacySettings, logout, deleteAccount, setView } = useApp();
  const [notifs, setNotifs] = useState<NotificationPrefs>(notificationPrefs);
  const [privacy, setPrivacy] = useState<PrivacySettings>(privacySettings);
  const [showDelete, setShowDelete] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [savedToast, setSavedToast] = useState('');

  if (!user) return null;

  const toggleNotif = (key: keyof NotificationPrefs) => {
    const updated = { ...notifs, [key]: !notifs[key] };
    setNotifs(updated);
    setNotificationPrefs(updated);
    showToast('Notification preferences updated');
  };

  const togglePrivacy = (key: keyof PrivacySettings) => {
    const updated = { ...privacy, [key]: !privacy[key] };
    setPrivacy(updated);
    setPrivacySettings(updated);
    showToast('Privacy settings updated');
  };

  const showToast = (msg: string) => { setSavedToast(msg); setTimeout(() => setSavedToast(''), 2500); };

  const changePassword = () => {
    setPasswordError('');
    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) { setPasswordError('All fields are required'); return; }
    if (passwordForm.new.length < 8) { setPasswordError('New password must be at least 8 characters'); return; }
    if (passwordForm.new !== passwordForm.confirm) { setPasswordError('New passwords do not match'); return; }
    setPasswordSuccess(true);
    setPasswordForm({ current: '', new: '', confirm: '' });
    setTimeout(() => { setShowPassword(false); setPasswordSuccess(false); }, 2000);
    showToast('Password changed successfully');
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeader title="Settings" subtitle="Manage your account, notifications, privacy, and security"
        action={<Button variant="ghost" onClick={() => setView('student-profile')} icon={<Icons.ArrowLeft className="h-4 w-4" />}>Back to Profile</Button>} />

      {/* Account info */}
      <SectionCard title="Account" subtitle="Your account details" icon="UserCircle">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white shadow-lg">{user.avatar}</div>
            <div>
              <p className="font-display text-sm font-bold">{user.name}</p>
              <p className="text-xs text-ink-400">{user.email}</p>
              <Badge variant="brand" className="mt-1">{user.role}</Badge>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => setView('student-profile')} icon={<Icons.User className="h-4 w-4" />}>Edit Profile</Button>
            <Button variant="danger" onClick={logout} icon={<Icons.LogOut className="h-4 w-4" />}>Logout</Button>
          </div>
        </div>
      </SectionCard>

      {/* Notification preferences */}
      <SectionCard title="Notification Preferences" subtitle="Choose what notifications you receive" icon="Bell">
        <div className="space-y-3">
          {notifOptions.map((opt) => {
            const Icon = (Icons as any)[opt.icon];
            const enabled = notifs[opt.key];
            return (
              <div key={opt.key} className="glass-soft flex items-center gap-3 rounded-xl p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-brand-soft"><Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink-800 dark:text-ink-100">{opt.label}</p>
                  <p className="text-[11px] text-ink-400">{opt.desc}</p>
                </div>
                <button onClick={() => toggleNotif(opt.key)} className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? 'bg-brand-500' : 'bg-ink-300 dark:bg-ink-700'}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${enabled ? 'left-5' : 'left-0.5'}`} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-4 border-t border-ink-200/50 pt-4 dark:border-ink-800/50">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-400">Delivery Method</p>
          <div className="space-y-3">
            <div className="glass-soft flex items-center gap-3 rounded-xl p-3.5">
              <Icons.Mail className="h-5 w-5 text-brand-500" />
              <div className="flex-1"><p className="text-sm font-bold">Email Notifications</p><p className="text-[11px] text-ink-400">Receive notifications via email</p></div>
              <button onClick={() => toggleNotif('emailNotifications')} className={`relative h-6 w-11 rounded-full transition ${notifs.emailNotifications ? 'bg-brand-500' : 'bg-ink-300 dark:bg-ink-700'}`}>
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${notifs.emailNotifications ? 'left-5' : 'left-0.5'}`} />
              </button>
            </div>
            <div className="glass-soft flex items-center gap-3 rounded-xl p-3.5">
              <Icons.Smartphone className="h-5 w-5 text-brand-500" />
              <div className="flex-1"><p className="text-sm font-bold">Push Notifications</p><p className="text-[11px] text-ink-400">Receive push notifications on your device</p></div>
              <button onClick={() => toggleNotif('pushNotifications')} className={`relative h-6 w-11 rounded-full transition ${notifs.pushNotifications ? 'bg-brand-500' : 'bg-ink-300 dark:bg-ink-700'}`}>
                <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${notifs.pushNotifications ? 'left-5' : 'left-0.5'}`} />
              </button>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Privacy controls */}
      <SectionCard title="Privacy Controls" subtitle="Control who can see your information" icon="Shield">
        <div className="space-y-3">
          {privacyOptions.map((opt) => {
            const Icon = (Icons as any)[opt.icon];
            const enabled = privacy[opt.key];
            return (
              <div key={opt.key} className="glass-soft flex items-center gap-3 rounded-xl p-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-brand-soft"><Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-ink-800 dark:text-ink-100">{opt.label}</p>
                  <p className="text-[11px] text-ink-400">{opt.desc}</p>
                </div>
                <button onClick={() => togglePrivacy(opt.key)} className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled ? 'bg-brand-500' : 'bg-ink-300 dark:bg-ink-700'}`}>
                  <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${enabled ? 'left-5' : 'left-0.5'}`} />
                </button>
              </div>
            );
          })}
        </div>
      </SectionCard>

      {/* Security */}
      <SectionCard title="Security" subtitle="Manage your password and account security" icon="Lock">
        <div className="space-y-3">
          <div className="glass-soft flex items-center gap-3 rounded-xl p-3.5">
            <Icons.KeyRound className="h-5 w-5 text-brand-500" />
            <div className="flex-1"><p className="text-sm font-bold">Change Password</p><p className="text-[11px] text-ink-400">Update your account password</p></div>
            <Button size="sm" variant="ghost" onClick={() => setShowPassword(true)} icon={<Icons.Pencil className="h-3.5 w-3.5" />}>Change</Button>
          </div>
          <div className="glass-soft flex items-center gap-3 rounded-xl p-3.5">
            <Icons.ShieldCheck className="h-5 w-5 text-success-500" />
            <div className="flex-1"><p className="text-sm font-bold">Two-Factor Authentication</p><p className="text-[11px] text-ink-400">Add an extra layer of security</p></div>
            <Badge variant="warning">Not enabled</Badge>
            <Button size="sm" variant="soft">Enable</Button>
          </div>
          <div className="glass-soft flex items-center gap-3 rounded-xl p-3.5">
            <Icons.History className="h-5 w-5 text-accent-500" />
            <div className="flex-1"><p className="text-sm font-bold">Login Activity</p><p className="text-[11px] text-ink-400">See recent login sessions and devices</p></div>
            <Button size="sm" variant="ghost">View</Button>
          </div>
        </div>
      </SectionCard>

      {/* Danger zone */}
      <GlassCard className="border-danger-200/50 p-5 dark:border-danger-500/20">
        <div className="flex items-center gap-2 text-danger-600 dark:text-danger-400">
          <Icons.AlertTriangle className="h-5 w-5" />
          <h3 className="font-display text-sm font-bold">Danger Zone</h3>
        </div>
        <p className="mt-2 text-xs text-ink-500 dark:text-ink-400">Once you delete your account, there is no going back. All your data, progress, saved items, and achievements will be permanently removed.</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold">Delete Account</p>
            <p className="text-[11px] text-ink-400">Permanently delete your account and all data</p>
          </div>
          <Button variant="danger" onClick={() => setShowDelete(true)} icon={<Icons.Trash2 className="h-4 w-4" />}>Delete Account</Button>
        </div>
      </GlassCard>

      {/* Change password modal */}
      <Modal open={showPassword} onClose={() => setShowPassword(false)} title="Change Password" size="sm"
        footer={<div className="flex justify-between"><Button variant="ghost" onClick={() => setShowPassword(false)}>Cancel</Button><Button onClick={changePassword} icon={<Icons.Check className="h-4 w-4" />}>Update Password</Button></div>}>
        <div className="space-y-4">
          {passwordSuccess ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-success-500 to-accent-500 shadow-glow-success"><Icons.Check className="h-7 w-7 text-white" /></div>
              <p className="font-display text-sm font-bold">Password changed successfully!</p>
            </div>
          ) : (
            <>
              <div><label className="mb-1.5 block text-xs font-semibold">Current Password</label><div className="relative"><Icons.Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" /><input className="input-field pl-10" type="password" placeholder="••••••••" value={passwordForm.current} onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })} /></div></div>
              <div><label className="mb-1.5 block text-xs font-semibold">New Password</label><div className="relative"><Icons.KeyRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" /><input className="input-field pl-10" type="password" placeholder="At least 8 characters" value={passwordForm.new} onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })} /></div></div>
              <div><label className="mb-1.5 block text-xs font-semibold">Confirm New Password</label><div className="relative"><Icons.KeyRound className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" /><input className="input-field pl-10" type="password" placeholder="••••••••" value={passwordForm.confirm} onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })} /></div></div>
              {passwordError && <div className="flex items-center gap-2 rounded-lg bg-danger-50 p-2.5 text-xs font-semibold text-danger-600 dark:bg-danger-500/10"><Icons.AlertCircle className="h-4 w-4" />{passwordError}</div>}
            </>
          )}
        </div>
      </Modal>

      {/* Delete account modal */}
      <Modal open={showDelete} onClose={() => setShowDelete(false)} title="Delete Account" subtitle="This action cannot be undone" size="sm"
        footer={<div className="flex justify-between"><Button variant="ghost" onClick={() => setShowDelete(false)}>Cancel</Button><Button variant="danger" onClick={deleteAccount} icon={<Icons.Trash2 className="h-4 w-4" />}>Yes, Delete My Account</Button></div>}>
        <div className="space-y-4">
          <div className="flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-danger-100 text-danger-600 dark:bg-danger-500/15 dark:text-danger-400"><Icons.AlertTriangle className="h-8 w-8" /></div>
          </div>
          <p className="text-center text-sm text-ink-600 dark:text-ink-300">Are you absolutely sure? This will permanently delete your account and remove all associated data including:</p>
          <div className="glass-soft rounded-xl p-3 space-y-1.5">
            {['Profile information & settings', 'Career roadmap & progress', 'Saved careers, colleges, jobs', 'Achievements & badges', 'Activity history', 'Resume & mock interview data'].map((item) => (
              <div key={item} className="flex items-center gap-2 text-xs text-ink-600 dark:text-ink-300"><Icons.X className="h-3.5 w-3.5 text-danger-500" />{item}</div>
            ))}
          </div>
          <p className="text-center text-xs font-bold text-danger-600">Type DELETE to confirm</p>
          <input className="input-field text-center" placeholder="DELETE" />
        </div>
      </Modal>

      {/* Toast */}
      {savedToast && (
        <div className="fixed bottom-6 right-6 z-[200] animate-fade-in-scale">
          <div className="glass-card flex items-center gap-3 px-5 py-3 shadow-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success-500"><Icons.Check className="h-4 w-4 text-white" /></div>
            <p className="text-sm font-bold">{savedToast}</p>
          </div>
        </div>
      )}
    </div>
  );
}
