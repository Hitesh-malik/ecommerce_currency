import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialConnections = ({ connections }) => {
  const [activeTab, setActiveTab] = useState('followers');

  const tabs = [
    { id: 'followers', label: 'Followers', count: connections?.followers?.length },
    { id: 'following', label: 'Following', count: connections?.following?.length },
    { id: 'collaborators', label: 'Collaborators', count: connections?.collaborators?.length }
  ];

  const getActiveConnections = () => {
    return connections?.[activeTab] || [];
  };

  const handleFollow = (userId) => {
    console.log('Follow user:', userId);
  };

  const handleMessage = (userId) => {
    console.log('Message user:', userId);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Social Connections</h2>
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-primary hover:bg-primary/10 rounded-lg transition-colors">
          <Icon name="UserPlus" size={16} />
          <span>Find Friends</span>
        </button>
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border mb-6">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab?.id
                ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            <span>{tab?.label}</span>
            <span className="bg-muted text-muted-foreground px-2 py-0.5 rounded-full text-xs">
              {tab?.count}
            </span>
          </button>
        ))}
      </div>
      {/* Connections List */}
      <div className="space-y-4 max-h-80 overflow-y-auto">
        {getActiveConnections()?.map((connection) => (
          <div key={connection?.id} className="flex items-center justify-between p-4 hover:bg-muted/50 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Image
                  src={connection?.avatar}
                  alt={connection?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {connection?.isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-card"></div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-foreground truncate">{connection?.name}</h3>
                  {connection?.isVerified && (
                    <Icon name="CheckCircle" size={14} color="var(--color-success)" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">@{connection?.username}</p>
                
                {/* Connection Stats */}
                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Icon name="Users" size={10} />
                    {connection?.followers?.toLocaleString()} followers
                  </span>
                  {connection?.mutualFollowers > 0 && (
                    <span className="flex items-center gap-1">
                      <Icon name="UserCheck" size={10} />
                      {connection?.mutualFollowers} mutual
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              {activeTab === 'followers' && (
                <button
                  onClick={() => handleFollow(connection?.id)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    connection?.isFollowing
                      ? 'bg-muted text-muted-foreground hover:bg-muted/80'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  {connection?.isFollowing ? 'Following' : 'Follow Back'}
                </button>
              )}
              
              {activeTab === 'following' && (
                <button
                  onClick={() => handleFollow(connection?.id)}
                  className="px-3 py-1.5 text-sm font-medium bg-muted text-muted-foreground hover:bg-muted/80 rounded-lg transition-colors"
                >
                  Unfollow
                </button>
              )}
              
              {activeTab === 'collaborators' && (
                <div className="flex items-center gap-1">
                  <span className="text-xs text-success font-medium">Active</span>
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                </div>
              )}
              
              <button
                onClick={() => handleMessage(connection?.id)}
                className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                <Icon name="MessageCircle" size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {getActiveConnections()?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Users" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <p className="text-muted-foreground mb-2">No {activeTab} yet</p>
          <p className="text-sm text-muted-foreground">Start connecting with other creators and shoppers!</p>
        </div>
      )}
    </div>
  );
};

export default SocialConnections;