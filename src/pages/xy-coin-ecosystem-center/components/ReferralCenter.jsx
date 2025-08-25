import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ReferralCenter = () => {
  const [referralLink] = useState('https://econosocial.hub/ref/user123');
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');

  const referralStats = {
    totalReferrals: 23,
    activeReferrals: 18,
    totalEarnings: 4650,
    thisMonthEarnings: 850,
    conversionRate: 78.3,
    currentTier: 'Gold',
    nextTier: 'Platinum',
    progressToNext: 65
  };

  const recentReferrals = [
    {
      id: 1,
      name: 'Sarah Johnson',
      email: 's***@gmail.com',
      status: 'active',
      joinDate: new Date('2025-01-20'),
      earnings: 300,
      purchases: 2,
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg'
    },
    {
      id: 2,
      name: 'Mike Chen',
      email: 'm***@yahoo.com',
      status: 'active',
      joinDate: new Date('2025-01-18'),
      earnings: 150,
      purchases: 1,
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg'
    },
    {
      id: 3,
      name: 'Emma Wilson',
      email: 'e***@outlook.com',
      status: 'pending',
      joinDate: new Date('2025-01-22'),
      earnings: 0,
      purchases: 0,
      avatar: 'https://randomuser.me/api/portraits/women/3.jpg'
    },
    {
      id: 4,
      name: 'David Rodriguez',
      email: 'd***@gmail.com',
      status: 'active',
      joinDate: new Date('2025-01-15'),
      earnings: 450,
      purchases: 3,
      avatar: 'https://randomuser.me/api/portraits/men/4.jpg'
    }
  ];

  const tierBenefits = [
    { tier: 'Bronze', commission: '5%', bonus: 'Welcome Kit', minReferrals: 0 },
    { tier: 'Silver', commission: '7%', bonus: 'Monthly Rewards', minReferrals: 10 },
    { tier: 'Gold', commission: '10%', bonus: 'Priority Support', minReferrals: 20 },
    { tier: 'Platinum', commission: '12%', bonus: 'Exclusive Events', minReferrals: 50 },
    { tier: 'Diamond', commission: '15%', bonus: 'Personal Manager', minReferrals: 100 }
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link');
    }
  };

  const handleSendInvite = () => {
    if (email) {
      console.log(`Sending invite to ${email}`);
      setEmail('');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success bg-success/10';
      case 'pending': return 'text-warning bg-warning/10';
      case 'inactive': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Bronze': return 'text-amber-600 bg-amber-50';
      case 'Silver': return 'text-gray-600 bg-gray-50';
      case 'Gold': return 'text-yellow-600 bg-yellow-50';
      case 'Platinum': return 'text-purple-600 bg-purple-50';
      case 'Diamond': return 'text-blue-600 bg-blue-50';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="space-y-6">
      {/* Referral Stats Overview */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Referral Program</h2>
            <p className="text-sm text-muted-foreground">Earn XY Coins by inviting friends</p>
          </div>
          <div className={`inline-flex items-center px-3 py-2 rounded-full text-sm font-medium ${getTierColor(referralStats?.currentTier)}`}>
            <Icon name="Award" size={16} className="mr-2" />
            {referralStats?.currentTier} Tier
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{referralStats?.totalReferrals}</div>
            <div className="text-sm text-muted-foreground">Total Referrals</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{referralStats?.activeReferrals}</div>
            <div className="text-sm text-muted-foreground">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{referralStats?.totalEarnings?.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Total Earned</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">{referralStats?.conversionRate}%</div>
            <div className="text-sm text-muted-foreground">Conversion Rate</div>
          </div>
        </div>

        {/* Progress to Next Tier */}
        <div className="bg-background rounded-lg p-4 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Progress to {referralStats?.nextTier}</span>
            <span className="text-sm text-muted-foreground">{referralStats?.progressToNext}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
              style={{ width: `${referralStats?.progressToNext}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-muted-foreground">
              {Math.floor(50 * referralStats?.progressToNext / 100)} referrals
            </span>
            <span className="text-xs text-muted-foreground">50 needed</span>
          </div>
        </div>
      </div>
      {/* Referral Link & Sharing */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Share Your Referral Link</h3>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <Input
                value={referralLink}
                readOnly
                className="pr-20"
              />
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyLink}
                className="absolute right-1 top-1/2 -translate-y-1/2"
                iconName={copied ? "Check" : "Copy"}
              >
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Input
              type="email"
              placeholder="Enter friend's email"
              value={email}
              onChange={(e) => setEmail(e?.target?.value)}
              className="flex-1"
            />
            <Button
              onClick={handleSendInvite}
              disabled={!email}
              iconName="Send"
              iconPosition="right"
            >
              Send Invite
            </Button>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" iconName="MessageCircle">
              WhatsApp
            </Button>
            <Button variant="outline" size="sm" iconName="Mail">
              Email
            </Button>
            <Button variant="outline" size="sm" iconName="Share">
              Facebook
            </Button>
            <Button variant="outline" size="sm" iconName="Twitter">
              Twitter
            </Button>
            <Button variant="outline" size="sm" iconName="Linkedin">
              LinkedIn
            </Button>
          </div>
        </div>
      </div>
      {/* Recent Referrals */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Recent Referrals</h3>
          <Button variant="outline" size="sm" iconName="ExternalLink">
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {recentReferrals?.map((referral) => (
            <div
              key={referral?.id}
              className="flex items-center space-x-4 p-4 bg-background rounded-lg border border-border"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                <img
                  src={referral?.avatar}
                  alt={referral?.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground">{referral?.name}</h4>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(referral?.status)}`}>
                    {referral?.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{referral?.email}</p>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-xs text-muted-foreground">
                    Joined {referral?.joinDate?.toLocaleDateString()}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {referral?.purchases} purchases
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-bold text-accent">
                  +{referral?.earnings}
                </div>
                <div className="text-xs text-muted-foreground">XY Coins earned</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Tier Benefits */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-6">Tier Benefits</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tierBenefits?.map((tier, index) => (
            <div
              key={tier?.tier}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                tier?.tier === referralStats?.currentTier
                  ? 'border-primary bg-primary/5' :'border-border bg-background hover:border-primary/20'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className={`font-semibold ${getTierColor(tier?.tier)?.split(' ')?.[0]}`}>
                  {tier?.tier}
                </h4>
                {tier?.tier === referralStats?.currentTier && (
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">
                    Current
                  </span>
                )}
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Icon name="Percent" size={14} color="var(--color-success)" />
                  <span className="text-sm text-foreground">{tier?.commission} commission</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Gift" size={14} color="var(--color-secondary)" />
                  <span className="text-sm text-foreground">{tier?.bonus}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={14} color="var(--color-primary)" />
                  <span className="text-sm text-muted-foreground">
                    {tier?.minReferrals}+ referrals
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReferralCenter;