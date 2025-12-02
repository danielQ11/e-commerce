'use client';

import { useState, useEffect } from 'react';
import { useI18n } from '@/contexts/I18nProvider';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import LanguageSelector from '@/components/dashboard/LanguageSelector';
import { 
  FiSettings, 
  FiShield, 
  FiKey, 
  FiBell, 
  FiMail,
  FiLock,
  FiUser,
  FiDatabase,
  FiHardDrive,
  FiWifi,
  FiServer,
  FiCpu,
  FiMonitor,
  FiTerminal,
  FiCode,
  FiGitBranch,
  FiLayers,
  FiCommand,
  FiAperture,
  FiHexagon,
  FiSave,
  FiRefreshCw,
  FiDownload,
  FiUpload,
  FiTrash2,
  FiCheck,
  FiZap,
  FiActivity,
  FiTrendingUp,
  FiClock,
  FiCalendar,
  FiGlobe,
  FiMapPin,
  FiPhone,
  FiCamera
} from 'react-icons/fi';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'error' | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [isClient, setIsClient] = useState(false);
  const [lastSave, setLastSave] = useState(new Date());
  const { t } = useI18n();

  useEffect(() => {
    setIsClient(true);
    const updateTime = () => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      }));
    };
    
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setLastSave(new Date());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleSave = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(null), 2000);
    }, 1000);
  };

  const tabs = [
    { id: 'general', name: t('settings.title'), icon: FiSettings, color: 'cyan' },
    { id: 'security', name: t('settings.security'), icon: FiShield, color: 'green' },
    { id: 'notifications', name: t('settings.notifications'), icon: FiBell, color: 'yellow' },
    { id: 'database', name: 'DATABASE', icon: FiDatabase, color: 'purple' },
    { id: 'system', name: t('settings.system'), icon: FiCpu, color: 'pink' },
  ];

  const generalSettings = [
    {
      category: '[SYSTEM CONFIGURATION]',
      settings: [
        { name: 'System Name', value: 'CYBER NEXUS v2.0', type: 'text', description: 'Main system identifier' },
        { name: 'Time Zone', value: 'UTC-5 (EST)', type: 'select', options: ['UTC-5 (EST)', 'UTC-8 (PST)', 'UTC+0 (GMT)'], description: 'System time zone' },
        { name: 'Auto-Save', value: 'enabled', type: 'toggle', description: 'Automatically save changes' },
      ]
    },
    {
      category: '[USER INTERFACE]',
      settings: [
        { name: 'Theme', value: 'CYBERPUNK', type: 'select', options: ['CYBERPUNK', 'NEON', 'DARK', 'MATRIX'], description: 'Visual theme' },
        { name: 'Animation Speed', value: 'normal', type: 'select', options: ['slow', 'normal', 'fast'], description: 'UI animation speed' },
        { name: 'Grid Density', value: 'medium', type: 'select', options: ['low', 'medium', 'high'], description: 'Background grid density' },
        { name: 'Particle Effects', value: 'enabled', type: 'toggle', description: 'Background particle animations' },
      ]
    }
  ];

  const securitySettings = [
    {
      category: '[ACCESS CONTROL]',
      settings: [
        { name: 'Two-Factor Auth', value: 'enabled', type: 'toggle', description: 'Require 2FA for all users' },
        { name: 'Session Timeout', value: '30 minutes', type: 'select', options: ['15 minutes', '30 minutes', '1 hour', '2 hours'], description: 'Auto-logout inactive sessions' },
        { name: 'Max Login Attempts', value: '5', type: 'number', description: 'Failed attempts before lockout' },
        { name: 'IP Whitelist', value: 'disabled', type: 'toggle', description: 'Restrict access by IP address' },
      ]
    },
    {
      category: '[DATA PROTECTION]',
      settings: [
        { name: 'Encryption Level', value: 'AES-256', type: 'select', options: ['AES-128', 'AES-256', 'AES-512'], description: 'Database encryption standard' },
        { name: 'Backup Frequency', value: 'daily', type: 'select', options: ['hourly', 'daily', 'weekly'], description: 'Automatic backup schedule' },
        { name: 'Log Retention', value: '90 days', type: 'select', options: ['30 days', '90 days', '180 days', '1 year'], description: 'Keep system logs for' },
        { name: 'Audit Trail', value: 'enabled', type: 'toggle', description: 'Record all system changes' },
      ]
    }
  ];

  const notificationSettings = [
    {
      category: '[EMAIL ALERTS]',
      settings: [
        { name: 'System Alerts', value: 'enabled', type: 'toggle', description: 'Critical system notifications' },
        { name: 'Security Events', value: 'enabled', type: 'toggle', description: 'Login attempts, breaches' },
        { name: 'Performance Reports', value: 'weekly', type: 'select', options: ['daily', 'weekly', 'monthly'], description: 'System performance summaries' },
        { name: 'User Activity', value: 'disabled', type: 'toggle', description: 'User registration, login activity' },
      ]
    },
    {
      category: '[IN-APP NOTIFICATIONS]',
      settings: [
        { name: 'Desktop Notifications', value: 'enabled', type: 'toggle', description: 'Browser push notifications' },
        { name: 'Sound Alerts', value: 'disabled', type: 'toggle', description: 'Audio notification sounds' },
        { name: 'Notification Duration', value: '5 seconds', type: 'select', options: ['3 seconds', '5 seconds', '10 seconds', '15 seconds'], description: 'How long notifications stay visible' },
      ]
    }
  ];

  const databaseSettings = [
    {
      category: '[CONNECTION]',
      settings: [
        { name: 'Database Host', value: 'localhost:5432', type: 'text', description: 'PostgreSQL connection string' },
        { name: 'Connection Pool', value: '20', type: 'number', description: 'Maximum concurrent connections' },
        { name: 'Query Timeout', value: '30 seconds', type: 'select', options: ['10 seconds', '30 seconds', '60 seconds', '120 seconds'], description: 'Query execution timeout' },
      ]
    },
    {
      category: '[PERFORMANCE]',
      settings: [
        { name: 'Index Optimization', value: 'enabled', type: 'toggle', description: 'Automatic index maintenance' },
        { name: 'Cache Size', value: '1GB', type: 'select', options: ['512MB', '1GB', '2GB', '4GB'], description: 'Database cache allocation' },
        { name: 'Vacuum Frequency', value: 'daily', type: 'select', options: ['hourly', 'daily', 'weekly'], description: 'Database cleanup schedule' },
      ]
    }
  ];

  const systemSettings = [
    {
      category: '[MONITORING]',
      settings: [
        { name: 'Health Checks', value: 'enabled', type: 'toggle', description: 'System health monitoring' },
        { name: 'Metrics Collection', value: 'enabled', type: 'toggle', description: 'Performance metrics tracking' },
        { name: 'Alert Thresholds', value: '80%', type: 'select', options: ['70%', '80%', '90%', '95%'], description: 'CPU/Memory alert levels' },
      ]
    },
    {
      category: '[LOGGING]',
      settings: [
        { name: 'Log Level', value: 'INFO', type: 'select', options: ['DEBUG', 'INFO', 'WARN', 'ERROR'], description: 'Minimum log severity' },
        { name: 'Log Rotation', value: 'weekly', type: 'select', options: ['daily', 'weekly', 'monthly'], description: 'Log file rotation schedule' },
        { name: 'External Logging', value: 'disabled', type: 'toggle', description: 'Send logs to external service' },
      ]
    }
  ];

  const getSettingsContent = () => {
    switch (activeTab) {
      case 'general': return generalSettings;
      case 'security': return securitySettings;
      case 'notifications': return notificationSettings;
      case 'database': return databaseSettings;
      case 'system': return systemSettings;
      default: return generalSettings;
    }
  };

  return (
    <DashboardLayout title="[SETTINGS]" description="[SYSTEM CONFIGURATION]">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 bg-clip-text text-transparent" style={{ animation: 'glitchText 3s infinite' }}>
              [SYSTEM SETTINGS]
            </h1>
            <p className="text-cyan-400/60 font-mono mt-2">Configure your cyber infrastructure</p>
          </div>
          <div className="flex items-center space-x-4">
            {isClient && (
              <div className="text-cyan-400/60 text-sm font-mono">
                Last saved: {lastSave.toLocaleTimeString()}
              </div>
            )}
            <button
              onClick={handleSave}
              className="cyber-button inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500/20 to-green-400/20 hover:from-green-500/30 hover:to-green-400/30 border border-green-400/50 hover:border-green-400 rounded-xl text-green-400 font-black text-lg tracking-wider transition-all duration-300"
            >
              <FiSave className="mr-3 h-5 w-5" />
              [SAVE CHANGES]
            </button>
          </div>
        </div>

        {/* Save Status */}
        {saveStatus && (
          <div className={`mb-6 p-4 rounded-xl border font-mono text-sm ${
            saveStatus === 'saved' 
              ? 'bg-green-500/20 border-green-400/50 text-green-400'
              : saveStatus === 'saving'
              ? 'bg-yellow-500/20 border-yellow-400/50 text-yellow-400'
              : 'bg-red-500/20 border-red-400/50 text-red-400'
          }`}>
            {saveStatus === 'saved' && '✓ Settings saved successfully'}
            {saveStatus === 'saving' && '⟳ Saving changes...'}
            {saveStatus === 'error' && '✗ Failed to save settings'}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-cyan-400/20 pb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 ${
                activeTab === tab.id
                  ? `bg-${tab.color}-500/20 border border-${tab.color}-400/50 text-${tab.color}-400`
                  : 'text-cyan-400/60 hover:text-cyan-400 hover:bg-cyan-400/10'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        {/* Settings Content */}
        <div className="space-y-6">
          {/* Language Selector Section */}
          <div className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
            <h3 className="text-lg font-black text-cyan-400 font-mono mb-4">[LANGUAGE & REGION]</h3>
            <div className="space-y-4">
              <LanguageSelector />
            </div>
          </div>
          
          {getSettingsContent().map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-black/60 border border-cyan-400/30 rounded-xl p-6 backdrop-blur-xl">
              <h3 className="text-lg font-black text-cyan-400 font-mono mb-4">{category.category}</h3>
              <div className="space-y-4">
                {category.settings.map((setting, settingIndex) => (
                  <div key={settingIndex} className="flex items-center justify-between p-4 bg-black/40 border border-cyan-400/20 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <span className="text-cyan-300 font-mono text-sm">{setting.name}</span>
                        {setting.type === 'toggle' && setting.value === 'enabled' && (
                          <FiCheck className="h-3 w-3 text-green-400" />
                        )}
                      </div>
                      <div className="text-cyan-400/60 text-xs font-mono">{setting.description}</div>
                    </div>
                    <div className="ml-4">
                      {setting.type === 'text' && (
                        <input
                          type="text"
                          defaultValue={setting.value}
                          className="bg-black/60 border border-cyan-400/30 text-cyan-400 px-3 py-2 rounded-lg font-mono text-sm w-48"
                        />
                      )}
                      {setting.type === 'number' && (
                        <input
                          type="number"
                          defaultValue={setting.value}
                          className="bg-black/60 border border-cyan-400/30 text-cyan-400 px-3 py-2 rounded-lg font-mono text-sm w-20"
                        />
                      )}
                      {setting.type === 'select' && (
                        <select
                          defaultValue={setting.value}
                          className="bg-black/60 border border-cyan-400/30 text-cyan-400 px-3 py-2 rounded-lg font-mono text-sm w-48"
                        >
                          {setting.options?.map((option) => (
                            <option key={option} value={option.toLowerCase()}>{option}</option>
                          ))}
                        </select>
                      )}
                      {setting.type === 'toggle' && (
                        <button
                          className={`w-12 h-6 rounded-full transition-colors duration-300 ${
                            setting.value === 'enabled' 
                              ? 'bg-green-500 border-green-400' 
                              : 'bg-gray-600 border-gray-500'
                          } border`}
                        >
                          <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                            setting.value === 'enabled' ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
