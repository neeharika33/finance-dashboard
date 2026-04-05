import React from 'react';
import { Bell, Shield, User, CreditCard, Globe, Moon } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Settings: React.FC = () => {
  const { theme, toggleTheme, role } = useApp();

  const sections = [
    {
      title: 'Profile Settings',
      icon: User,
      items: [
        { label: 'Full Name', value: 'Neeharika' },
        { label: 'Email Address', value: 'neeharika.s@example.com' },
        { label: 'Role', value: role, badge: true },
      ]
    },
    {
      title: 'Preferences',
      icon: Moon,
      items: [
        { label: 'Dark Mode', toggle: true, active: theme === 'dark', action: toggleTheme },
        { label: 'Language', value: 'English (US)' },
        { label: 'Currency', value: 'USD ($)' },
      ]
    },
    {
      title: 'Security',
      icon: Shield,
      items: [
        { label: 'Two-Factor Authentication', value: 'Enabled', color: 'text-emerald-600' },
        { label: 'Last Login', value: '2 hours ago' },
      ]
    }
  ];

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Account Settings</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage your profile and application preferences.</p>
      </div>

      <div className="grid gap-6">
        {sections.map((section) => (
          <div key={section.title} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                <section.icon size={20} />
              </div>
              <h3 className="text-lg font-semibold">{section.title}</h3>
            </div>

            <div className="space-y-4">
              {section.items.map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2">
                  <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{item.label}</span>
                  {item.toggle ? (
                    <button
                      onClick={item.action}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${item.active ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'}`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${item.active ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                  ) : (
                    <span className={`text-sm font-semibold ${item.badge ? 'rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 capitalize' : item.color || ''}`}>
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-4">
        <button className="rounded-xl border border-slate-200 px-6 py-2 text-sm font-semibold transition-all hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800">
          Cancel
        </button>
        <button className="rounded-xl bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-700">
          Save Changes
        </button>
      </div>
    </div>
  );
};
