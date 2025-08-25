import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AnalyticsSection = ({ analyticsData }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'BarChart3' },
    { id: 'audience', label: 'Audience', icon: 'Users' },
    { id: 'performance', label: 'Performance', icon: 'TrendingUp' },
    { id: 'earnings', label: 'Earnings', icon: 'DollarSign' }
  ];

  const COLORS = ['#2563EB', '#7C3AED', '#F59E0B', '#10B981', '#EF4444'];

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Views</p>
              <p className="text-2xl font-bold text-foreground">{analyticsData?.totalViews?.toLocaleString()}</p>
            </div>
            <Icon name="Eye" size={24} color="var(--color-primary)" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <Icon name="TrendingUp" size={14} color="var(--color-success)" />
            <span className="text-success ml-1">+12.5%</span>
            <span className="text-muted-foreground ml-1">vs last month</span>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Engagement Rate</p>
              <p className="text-2xl font-bold text-foreground">{analyticsData?.avgEngagement}%</p>
            </div>
            <Icon name="Heart" size={24} color="var(--color-secondary)" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <Icon name="TrendingUp" size={14} color="var(--color-success)" />
            <span className="text-success ml-1">+3.2%</span>
            <span className="text-muted-foreground ml-1">vs last month</span>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">XY Coins Earned</p>
              <p className="text-2xl font-bold text-foreground">{analyticsData?.totalEarnings?.toLocaleString()}</p>
            </div>
            <Icon name="Coins" size={24} color="var(--color-accent)" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <Icon name="TrendingUp" size={14} color="var(--color-success)" />
            <span className="text-success ml-1">+18.7%</span>
            <span className="text-muted-foreground ml-1">vs last month</span>
          </div>
        </div>

        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Referral Conversions</p>
              <p className="text-2xl font-bold text-foreground">{analyticsData?.referralConversions}</p>
            </div>
            <Icon name="Share" size={24} color="var(--color-success)" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <Icon name="TrendingUp" size={14} color="var(--color-success)" />
            <span className="text-success ml-1">+7.3%</span>
            <span className="text-muted-foreground ml-1">vs last month</span>
          </div>
        </div>
      </div>

      <div className="bg-background rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Views Over Time</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analyticsData?.viewsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-card)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }} 
              />
              <Line type="monotone" dataKey="views" stroke="var(--color-primary)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderAudience = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-background rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Age Demographics</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analyticsData?.ageDemographics}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="age" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="percentage" fill="var(--color-primary)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-background rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Top Locations</h3>
          <div className="space-y-4">
            {analyticsData?.topLocations?.map((location, index) => (
              <div key={location?.country} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">{index + 1}</span>
                  </div>
                  <span className="font-medium text-foreground">{location?.country}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${location?.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-muted-foreground w-12 text-right">
                    {location?.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-background rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Peak Engagement Times</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analyticsData?.peakTimes}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="hour" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-card)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="engagement" fill="var(--color-secondary)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderPerformance = () => (
    <div className="space-y-6">
      <div className="bg-background rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Top Performing Videos</h3>
        <div className="space-y-4">
          {analyticsData?.topVideos?.map((video, index) => (
            <div key={video?.id} className="flex items-center space-x-4 p-4 bg-card rounded-lg border border-border">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-primary">{index + 1}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{video?.title}</h4>
                <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                  <span>{video?.views?.toLocaleString()} views</span>
                  <span>{video?.engagement}% engagement</span>
                  <span>{video?.earnings} XY Coins</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold text-success">
                  +{video?.growth}%
                </div>
                <div className="text-xs text-muted-foreground">vs avg</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-background rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Earnings Breakdown</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={analyticsData?.earningsBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {analyticsData?.earningsBreakdown?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS?.[index % COLORS?.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {analyticsData?.earningsBreakdown?.map((item, index) => (
              <div key={item?.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS?.[index % COLORS?.length] }}
                  ></div>
                  <span className="text-sm text-foreground">{item?.name}</span>
                </div>
                <span className="text-sm font-medium text-foreground">{item?.value} XY</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-background rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Earnings Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analyticsData?.monthlyEarnings}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Line type="monotone" dataKey="earnings" stroke="var(--color-accent)" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'audience':
        return renderAudience();
      case 'performance':
        return renderPerformance();
      case 'earnings':
        return renderEarnings();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Analytics Dashboard</h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Calendar" size={16} />
          <span>Last 30 days</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-6 border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-t-lg transition-all duration-200 ${
              activeTab === tab?.id
                ? 'bg-primary text-primary-foreground border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="font-medium">{tab?.label}</span>
          </button>
        ))}
      </div>
      {renderTabContent()}
    </div>
  );
};

export default AnalyticsSection;