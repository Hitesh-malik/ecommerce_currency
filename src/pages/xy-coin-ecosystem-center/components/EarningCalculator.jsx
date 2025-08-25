import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const EarningCalculator = () => {
  const [selectedActivity, setSelectedActivity] = useState('video-review');
  const [timeInvestment, setTimeInvestment] = useState(30);
  const [frequency, setFrequency] = useState('daily');
  const [calculatedEarnings, setCalculatedEarnings] = useState({
    daily: 0,
    weekly: 0,
    monthly: 0,
    yearly: 0
  });

  const activities = [
    {
      value: 'video-review',
      label: 'Product Review Videos',
      description: 'Create authentic video reviews',
      baseEarning: 125, // average of 50-200
      timeRequired: 20,
      difficulty: 'Medium',
      icon: 'Video'
    },
    {
      value: 'daily-checkin',
      label: 'Daily Check-in',
      description: 'Daily platform visits',
      baseEarning: 15, // average of 5-25
      timeRequired: 1,
      difficulty: 'Easy',
      icon: 'Calendar'
    },
    {
      value: 'referral',
      label: 'User Referrals',
      description: 'Invite friends to join',
      baseEarning: 300, // average of 100-500
      timeRequired: 5,
      difficulty: 'Medium',
      icon: 'Users'
    },
    {
      value: 'social-engagement',
      label: 'Social Engagement',
      description: 'Like, comment, share content',
      baseEarning: 6, // average of 2-10
      timeRequired: 10,
      difficulty: 'Easy',
      icon: 'Heart'
    },
    {
      value: 'photography',
      label: 'Product Photography',
      description: 'Submit quality product photos',
      baseEarning: 62, // average of 25-100
      timeRequired: 15,
      difficulty: 'Medium',
      icon: 'Camera'
    },
    {
      value: 'challenges',
      label: 'Weekly Challenges',
      description: 'Complete themed challenges',
      baseEarning: 550, // average of 100-1000
      timeRequired: 45,
      difficulty: 'Hard',
      icon: 'Trophy'
    }
  ];

  const frequencyOptions = [
    { value: 'daily', label: 'Daily', multiplier: 1 },
    { value: 'weekly', label: 'Weekly', multiplier: 1/7 },
    { value: 'monthly', label: 'Monthly', multiplier: 1/30 }
  ];

  const selectedActivityData = activities?.find(a => a?.value === selectedActivity);
  const selectedFrequencyData = frequencyOptions?.find(f => f?.value === frequency);

  useEffect(() => {
    if (selectedActivityData && selectedFrequencyData) {
      const dailyEarnings = selectedActivityData?.baseEarning * selectedFrequencyData?.multiplier;
      const weeklyEarnings = dailyEarnings * 7;
      const monthlyEarnings = dailyEarnings * 30;
      const yearlyEarnings = dailyEarnings * 365;

      setCalculatedEarnings({
        daily: Math.round(dailyEarnings),
        weekly: Math.round(weeklyEarnings),
        monthly: Math.round(monthlyEarnings),
        yearly: Math.round(yearlyEarnings)
      });
    }
  }, [selectedActivity, frequency, selectedActivityData, selectedFrequencyData]);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-success bg-success/10';
      case 'Medium': return 'text-warning bg-warning/10';
      case 'Hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatCurrency = (coins) => {
    return `$${(coins * 0.01)?.toFixed(2)}`;
  };

  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Earning Calculator</h2>
          <p className="text-sm text-muted-foreground">Estimate your potential XY Coin earnings</p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Calculator" size={20} color="var(--color-primary)" />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calculator Inputs */}
        <div className="space-y-4">
          <div>
            <Select
              label="Select Activity"
              description="Choose the earning activity you want to calculate"
              options={activities?.map(activity => ({
                value: activity?.value,
                label: activity?.label,
                description: activity?.description
              }))}
              value={selectedActivity}
              onChange={setSelectedActivity}
            />
          </div>

          <div>
            <Select
              label="Frequency"
              description="How often will you perform this activity?"
              options={frequencyOptions}
              value={frequency}
              onChange={setFrequency}
            />
          </div>

          <div>
            <Input
              type="number"
              label="Time Investment (minutes)"
              description="How much time will you spend per session?"
              value={timeInvestment}
              onChange={(e) => setTimeInvestment(Number(e?.target?.value))}
              min="1"
              max="480"
            />
          </div>

          {/* Activity Details */}
          {selectedActivityData && (
            <div className="bg-background rounded-lg p-4 border border-border">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={selectedActivityData?.icon} size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedActivityData?.label}</h3>
                  <p className="text-sm text-muted-foreground">{selectedActivityData?.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <div className="text-lg font-bold text-accent">
                    {selectedActivityData?.baseEarning}
                  </div>
                  <div className="text-xs text-muted-foreground">Avg. Coins</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">
                    {selectedActivityData?.timeRequired}m
                  </div>
                  <div className="text-xs text-muted-foreground">Time Req.</div>
                </div>
                <div className="text-center">
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(selectedActivityData?.difficulty)}`}>
                    {selectedActivityData?.difficulty}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Earnings Projection */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-lg p-6 border border-accent/20">
            <h3 className="text-lg font-semibold text-foreground mb-4">Projected Earnings</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
                  <span className="font-medium text-foreground">Daily</span>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-accent">
                    {calculatedEarnings?.daily?.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    ≈ {formatCurrency(calculatedEarnings?.daily)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
                  <span className="font-medium text-foreground">Weekly</span>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-accent">
                    {calculatedEarnings?.weekly?.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    ≈ {formatCurrency(calculatedEarnings?.weekly)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-background rounded-lg">
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
                  <span className="font-medium text-foreground">Monthly</span>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-accent">
                    {calculatedEarnings?.monthly?.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    ≈ {formatCurrency(calculatedEarnings?.monthly)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={16} color="var(--color-primary)" />
                  <span className="font-medium text-primary">Yearly</span>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-primary">
                    {calculatedEarnings?.yearly?.toLocaleString()}
                  </div>
                  <div className="text-xs text-primary">
                    ≈ {formatCurrency(calculatedEarnings?.yearly)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Time Investment Analysis */}
          <div className="bg-background rounded-lg p-4 border border-border">
            <h4 className="font-semibold text-foreground mb-3">Time Investment Analysis</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Time per session:</span>
                <span className="text-sm font-medium text-foreground">{timeInvestment} minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Sessions per week:</span>
                <span className="text-sm font-medium text-foreground">
                  {frequency === 'daily' ? '7' : frequency === 'weekly' ? '1' : '0.23'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Weekly time investment:</span>
                <span className="text-sm font-medium text-foreground">
                  {frequency === 'daily' ? timeInvestment * 7 : frequency === 'weekly' ? timeInvestment : Math.round(timeInvestment * 0.23)} minutes
                </span>
              </div>
              <div className="flex justify-between border-t border-border pt-2">
                <span className="text-sm font-medium text-foreground">Coins per minute:</span>
                <span className="text-sm font-bold text-accent">
                  {frequency === 'daily' 
                    ? Math.round(calculatedEarnings?.daily / timeInvestment)
                    : frequency === 'weekly' 
                    ? Math.round(calculatedEarnings?.weekly / (timeInvestment * 7))
                    : Math.round(calculatedEarnings?.monthly / (timeInvestment * 7))
                  }
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2">
            <Button variant="default" fullWidth iconName="Play" iconPosition="left">
              Start This Activity
            </Button>
            <Button variant="outline" iconName="BookOpen" iconPosition="left">
              Learn More
            </Button>
          </div>
        </div>
      </div>
      {/* Tips and Recommendations */}
      <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={20} color="var(--color-primary)" className="mt-0.5" />
          <div>
            <h4 className="font-semibold text-primary mb-2">Optimization Tips</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Combine multiple activities for maximum earnings</li>
              <li>• Maintain consistency to unlock streak bonuses</li>
              <li>• Focus on high-value activities during peak hours</li>
              <li>• Join challenges and competitions for bonus rewards</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningCalculator;