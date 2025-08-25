import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const PreferenceSettings = ({ preferences, onUpdatePreferences }) => {
  const [settings, setSettings] = useState(preferences);
  const [activeSection, setActiveSection] = useState('privacy');

  const sections = [
    { id: 'privacy', label: 'Privacy', icon: 'Shield' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'content', label: 'Content Feed', icon: 'Layout' },
    { id: 'earning', label: 'Earning Preferences', icon: 'Coins' }
  ];

  const handleToggle = (section, key) => {
    const newSettings = {
      ...settings,
      [section]: {
        ...settings?.[section],
        [key]: !settings?.[section]?.[key]
      }
    };
    setSettings(newSettings);
    onUpdatePreferences(newSettings);
  };

  const handleSelectChange = (section, key, value) => {
    const newSettings = {
      ...settings,
      [section]: {
        ...settings?.[section],
        [key]: value
      }
    };
    setSettings(newSettings);
    onUpdatePreferences(newSettings);
  };

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Profile Visibility</h3>
          <p className="text-sm text-muted-foreground">Control who can see your profile information</p>
        </div>
        <select
          value={settings?.privacy?.profileVisibility}
          onChange={(e) => handleSelectChange('privacy', 'profileVisibility', e?.target?.value)}
          className="px-3 py-1.5 border border-border rounded-lg bg-card text-foreground text-sm"
        >
          <option value="public">Public</option>
          <option value="followers">Followers Only</option>
          <option value="private">Private</option>
        </select>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Show Earnings</h3>
          <p className="text-sm text-muted-foreground">Display your XY Coin earnings on your profile</p>
        </div>
        <button
          onClick={() => handleToggle('privacy', 'showEarnings')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.privacy?.showEarnings ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.privacy?.showEarnings ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Show Purchase History</h3>
          <p className="text-sm text-muted-foreground">Allow others to see items you've purchased</p>
        </div>
        <button
          onClick={() => handleToggle('privacy', 'showPurchases')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.privacy?.showPurchases ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.privacy?.showPurchases ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Allow Direct Messages</h3>
          <p className="text-sm text-muted-foreground">Let other users send you direct messages</p>
        </div>
        <select
          value={settings?.privacy?.allowMessages}
          onChange={(e) => handleSelectChange('privacy', 'allowMessages', e?.target?.value)}
          className="px-3 py-1.5 border border-border rounded-lg bg-card text-foreground text-sm"
        >
          <option value="everyone">Everyone</option>
          <option value="followers">Followers Only</option>
          <option value="none">No One</option>
        </select>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Push Notifications</h3>
          <p className="text-sm text-muted-foreground">Receive notifications on your device</p>
        </div>
        <button
          onClick={() => handleToggle('notifications', 'push')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.notifications?.push ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.notifications?.push ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Email Notifications</h3>
          <p className="text-sm text-muted-foreground">Receive updates via email</p>
        </div>
        <button
          onClick={() => handleToggle('notifications', 'email')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.notifications?.email ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.notifications?.email ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Order Updates</h3>
          <p className="text-sm text-muted-foreground">Get notified about order status changes</p>
        </div>
        <button
          onClick={() => handleToggle('notifications', 'orders')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.notifications?.orders ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.notifications?.orders ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Earning Opportunities</h3>
          <p className="text-sm text-muted-foreground">Get alerts about new ways to earn XY Coins</p>
        </div>
        <button
          onClick={() => handleToggle('notifications', 'earnings')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.notifications?.earnings ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.notifications?.earnings ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );

  const renderContentSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Content Algorithm</h3>
          <p className="text-sm text-muted-foreground">How we personalize your feed</p>
        </div>
        <select
          value={settings?.content?.algorithm}
          onChange={(e) => handleSelectChange('content', 'algorithm', e?.target?.value)}
          className="px-3 py-1.5 border border-border rounded-lg bg-card text-foreground text-sm"
        >
          <option value="personalized">Personalized</option>
          <option value="trending">Trending</option>
          <option value="following">Following Only</option>
          <option value="chronological">Chronological</option>
        </select>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Show Adult Content</h3>
          <p className="text-sm text-muted-foreground">Display content marked as mature</p>
        </div>
        <button
          onClick={() => handleToggle('content', 'adultContent')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.content?.adultContent ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.content?.adultContent ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Auto-play Videos</h3>
          <p className="text-sm text-muted-foreground">Automatically play videos in your feed</p>
        </div>
        <button
          onClick={() => handleToggle('content', 'autoplay')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.content?.autoplay ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.content?.autoplay ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );

  const renderEarningSettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Earning Notifications</h3>
          <p className="text-sm text-muted-foreground">Get notified when you earn XY Coins</p>
        </div>
        <select
          value={settings?.earning?.notifications}
          onChange={(e) => handleSelectChange('earning', 'notifications', e?.target?.value)}
          className="px-3 py-1.5 border border-border rounded-lg bg-card text-foreground text-sm"
        >
          <option value="all">All Earnings</option>
          <option value="milestones">Milestones Only</option>
          <option value="none">None</option>
        </select>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Auto-invest Earnings</h3>
          <p className="text-sm text-muted-foreground">Automatically reinvest a portion of earnings</p>
        </div>
        <button
          onClick={() => handleToggle('earning', 'autoInvest')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.earning?.autoInvest ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.earning?.autoInvest ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-foreground">Referral Program</h3>
          <p className="text-sm text-muted-foreground">Participate in referral earning opportunities</p>
        </div>
        <button
          onClick={() => handleToggle('earning', 'referrals')}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings?.earning?.referrals ? 'bg-primary' : 'bg-muted'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings?.earning?.referrals ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'privacy':
        return renderPrivacySettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'content':
        return renderContentSettings();
      case 'earning':
        return renderEarningSettings();
      default:
        return renderPrivacySettings();
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground mb-6">Preferences & Settings</h2>
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Section Navigation */}
        <div className="lg:w-64">
          <nav className="space-y-1">
            {sections?.map((section) => (
              <button
                key={section?.id}
                onClick={() => setActiveSection(section?.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeSection === section?.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={section?.icon} size={16} />
                <span className="font-medium">{section?.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {renderActiveSection()}
        </div>
      </div>
    </div>
  );
};

export default PreferenceSettings;