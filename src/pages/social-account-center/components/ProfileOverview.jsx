import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ProfileOverview = ({ user, stats }) => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
        {/* Profile Image & Basic Info */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 lg:flex-col lg:items-center">
          <div className="relative">
            <Image
              src={user?.avatar}
              alt={user?.name}
              className="w-24 h-24 lg:w-32 lg:h-32 rounded-full object-cover border-4 border-primary/20"
            />
            {user?.isVerified && (
              <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-success rounded-full flex items-center justify-center border-2 border-card">
                <Icon name="CheckCircle" size={16} color="white" />
              </div>
            )}
          </div>
          
          <div className="text-center sm:text-left lg:text-center">
            <h1 className="text-2xl font-bold text-foreground mb-1">{user?.name}</h1>
            <p className="text-muted-foreground mb-2">@{user?.username}</p>
            <div className="flex items-center justify-center sm:justify-start lg:justify-center gap-2 mb-3">
              <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">{user?.location}</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">{user?.bio}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Icon name="Users" size={20} color="var(--color-primary)" />
            </div>
            <div className="text-2xl font-bold text-foreground">{stats?.followers?.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Followers</div>
          </div>
          
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Icon name="Video" size={20} color="var(--color-secondary)" />
            </div>
            <div className="text-2xl font-bold text-foreground">{stats?.contentCount}</div>
            <div className="text-sm text-muted-foreground">Content</div>
          </div>
          
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Icon name="Coins" size={20} color="var(--color-accent)" />
            </div>
            <div className="text-2xl font-bold text-accent">{stats?.totalEarnings?.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">XY Coins</div>
          </div>
          
          <div className="text-center p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              <Icon name="Star" size={20} color="var(--color-warning)" />
            </div>
            <div className="text-2xl font-bold text-foreground">{stats?.reputation}</div>
            <div className="text-sm text-muted-foreground">Reputation</div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-border">
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Icon name="Edit" size={16} />
          <span>Edit Profile</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors">
          <Icon name="Share" size={16} />
          <span>Share Profile</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
          <Icon name="Settings" size={16} />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileOverview;