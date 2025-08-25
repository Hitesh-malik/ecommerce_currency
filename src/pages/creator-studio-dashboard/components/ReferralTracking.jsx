import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReferralTracking = ({ referralData }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateLink, setShowCreateLink] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text);
    // You could add a toast notification here
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Active Links</span>
            <Icon name="Link" size={16} color="var(--color-primary)" />
          </div>
          <div className="text-2xl font-bold text-foreground">{referralData?.activeLinks}</div>
          <div className="text-xs text-success">+3 this week</div>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Conversion Rate</span>
            <Icon name="Target" size={16} color="var(--color-success)" />
          </div>
          <div className="text-2xl font-bold text-foreground">{referralData?.conversionRate}%</div>
          <div className="text-xs text-success">+2.1% vs avg</div>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Total Earnings</span>
            <Icon name="Coins" size={16} color="var(--color-accent)" />
          </div>
          <div className="text-2xl font-bold text-foreground">{referralData?.totalEarnings?.toLocaleString()}</div>
          <div className="text-xs text-success">+{referralData?.earningsGrowth}% this month</div>
        </div>
      </div>

      <div className="bg-background rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Recent Referrals</h3>
          <Button variant="outline" size="sm" iconName="Plus" onClick={() => setShowCreateLink(true)}>
            Create Link
          </Button>
        </div>

        <div className="space-y-3">
          {referralData?.recentReferrals?.map((referral) => (
            <div key={referral?.id} className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="var(--color-primary)" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{referral?.userName}</div>
                  <div className="text-sm text-muted-foreground">
                    Joined {new Date(referral.joinDate)?.toLocaleDateString()}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-accent">+{referral?.earnings} XY</div>
                <div className="text-sm text-muted-foreground">{referral?.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderLinks = () => (
    <div className="space-y-4">
      {referralData?.referralLinks?.map((link) => (
        <div key={link?.id} className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="font-medium text-foreground">{link?.name}</h3>
              <p className="text-sm text-muted-foreground">{link?.description}</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                link?.status === 'active' ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'
              }`}>
                {link?.status}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 mb-3 p-2 bg-muted rounded-lg">
            <code className="flex-1 text-sm text-foreground font-mono">{link?.url}</code>
            <Button
              variant="ghost"
              size="sm"
              iconName="Copy"
              onClick={() => copyToClipboard(link?.url)}
            >
              Copy
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Clicks:</span>
              <span className="ml-2 font-medium text-foreground">{link?.clicks}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Conversions:</span>
              <span className="ml-2 font-medium text-foreground">{link?.conversions}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Rate:</span>
              <span className="ml-2 font-medium text-foreground">{link?.conversionRate}%</span>
            </div>
            <div>
              <span className="text-muted-foreground">Earned:</span>
              <span className="ml-2 font-medium text-accent">{link?.earnings} XY</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Referral Tracking</h2>
        <div className="flex items-center space-x-2">
          <Icon name="Users" size={20} color="var(--color-primary)" />
          <span className="text-sm text-muted-foreground">Network Growth</span>
        </div>
      </div>

      <div className="flex space-x-1 mb-6 bg-muted rounded-lg p-1">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === 'overview' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('links')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            activeTab === 'links' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
          }`}
        >
          My Links
        </button>
      </div>

      {activeTab === 'overview' ? renderOverview() : renderLinks()}

      {/* Create Link Modal */}
      {showCreateLink && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl p-6 w-full max-w-md mx-4 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Create Referral Link</h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setShowCreateLink(false)}
              />
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Link Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Summer Sale Promotion"
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Target Product/Page
                </label>
                <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Homepage</option>
                  <option>Featured Products</option>
                  <option>Specific Product</option>
                  <option>Category Page</option>
                </select>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowCreateLink(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  fullWidth
                  iconName="Plus"
                  onClick={() => setShowCreateLink(false)}
                >
                  Create Link
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReferralTracking;