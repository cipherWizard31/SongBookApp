'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, LogOut } from 'lucide-react';
import { theme } from '@/lib/theme';

type SettingsTab = 'general' | 'account';

const STORAGE_KEY = 'selah_admin_settings';

interface AdminSettings {
  consoleName: string;
  defaultSection: string;
  timezone: string;
}

const DEFAULT_SETTINGS: AdminSettings = {
  consoleName: 'Selah Kignit Admin',
  defaultSection: 'overview',
  timezone: 'Africa/Addis_Ababa',
};

const SECTIONS: { id: SettingsTab; label: string }[] = [
  { id: 'general', label: 'General' },
  { id: 'account', label: 'Admin Account' },
];

export function SettingsView() {
  const router = useRouter();
  const [active, setActive] = useState<SettingsTab>('general');
  const [settings, setSettings] = useState<AdminSettings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(raw) });
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveSettings = (next: AdminSettings) => {
    setSettings(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch {
      // Ignore storage errors
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  const inputStyle = {
    backgroundColor: theme.colors.background.primary,
    border: `1px solid ${theme.colors.border.subtle}`,
    color: theme.colors.text.primary,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {/* Settings Sub-nav */}
      <div
        className="rounded-xl p-2 self-start space-y-1"
        style={{
          backgroundColor: theme.colors.background.secondary,
          border: `1px solid ${theme.colors.border.subtle}`,
        }}
      >
        {SECTIONS.map((sec) => {
          const isSelected = active === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActive(sec.id)}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: isSelected
                  ? theme.colors.background.subtle
                  : 'transparent',
                color: isSelected
                  ? theme.colors.text.primary
                  : theme.colors.text.secondary,
              }}
            >
              {sec.label}
            </button>
          );
        })}
      </div>

      {/* Settings Content */}
      <div
        className="md:col-span-3 rounded-xl p-6 space-y-5"
        style={{
          backgroundColor: theme.colors.background.secondary,
          border: `1px solid ${theme.colors.border.subtle}`,
        }}
      >
        <div className="flex items-center justify-between">
          <h2
            className="text-base font-semibold"
            style={{ color: theme.colors.text.primary }}
          >
            {SECTIONS.find((s) => s.id === active)?.label} Settings
          </h2>
          {saved && (
            <span
              className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: 'rgba(34,197,94,0.15)',
                color: '#22c55e',
              }}
            >
              <Check className="h-3.5 w-3.5" /> Saved
            </span>
          )}
        </div>

        {active === 'general' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: theme.colors.text.secondary }}>
                Console Display Name
              </label>
              <input
                type="text"
                value={settings.consoleName}
                onChange={(e) => setSettings({ ...settings, consoleName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={inputStyle}
              />
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: theme.colors.text.secondary }}>
                Default Landing Section
              </label>
              <select
                value={settings.defaultSection}
                onChange={(e) => setSettings({ ...settings, defaultSection: e.target.value })}
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={inputStyle}
              >
                <option value="overview">Overview</option>
                <option value="songs">Songs Library</option>
                <option value="users">Users</option>
                <option value="updates">App Updates</option>
                <option value="bugs">Bug Reports</option>
                <option value="notifications">Notifications</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: theme.colors.text.secondary }}>
                Timezone
              </label>
              <input
                type="text"
                value={settings.timezone}
                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
                className="w-full px-3 py-2 rounded-lg text-sm outline-none"
                style={inputStyle}
              />
            </div>

            <button
              type="button"
              onClick={() => saveSettings(settings)}
              className="px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer"
              style={{
                backgroundColor: theme.colors.accent.primary,
                color: theme.colors.accent.foreground,
              }}
            >
              Save General Settings
            </button>
          </div>
        )}

        {active === 'account' && (
          <div className="space-y-4">
            <p className="text-sm" style={{ color: theme.colors.text.secondary }}>
              Admin authentication is secured via HMAC-SHA256 HTTP-only session cookies.
            </p>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer"
              style={{
                backgroundColor: 'rgba(239,68,68,0.15)',
                color: '#ef4444',
                border: '1px solid rgba(239,68,68,0.3)',
              }}
            >
              <LogOut className="h-4 w-4" />
              Sign Out of Admin Session
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
