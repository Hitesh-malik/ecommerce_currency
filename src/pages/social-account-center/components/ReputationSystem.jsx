import React from 'react';
import Icon from '../../../components/AppIcon';

const ReputationSystem = ({ reputation }) => {
  const getReputationLevel = (score) => {
    if (score >= 900) return { level: 'Elite', color: 'var(--color-accent)', icon: 'Crown' };
    if (score >= 750) return { level: 'Expert', color: 'var(--color-secondary)', icon: 'Award' };
    if (score >= 500) return { level: 'Trusted', color: 'var(--color-primary)', icon: 'Shield' };
    if (score >= 250) return { level: 'Verified', color: 'var(--color-success)', icon: 'CheckCircle' };
    return { level: 'New', color: 'var(--color-muted-foreground)', icon: 'User' };
  };

  const currentLevel = getReputationLevel(reputation?.score);
  const nextLevelThreshold = reputation?.score >= 900 ? 1000 : 
    reputation?.score >= 750 ? 900 :
    reputation?.score >= 500 ? 750 :
    reputation?.score >= 250 ? 500 : 250;

  const progressPercentage = (reputation?.score / nextLevelThreshold) * 100;

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground mb-6">Reputation & Trust Score</h2>
      {/* Current Reputation */}
      <div className="text-center mb-8">
        <div className="w-24 h-24 mx-auto mb-4 rounded-full border-4 flex items-center justify-center"
             style={{ borderColor: currentLevel?.color, backgroundColor: `${currentLevel?.color}20` }}>
          <Icon name={currentLevel?.icon} size={32} color={currentLevel?.color} />
        </div>
        
        <h3 className="text-2xl font-bold text-foreground mb-1">{reputation?.score}</h3>
        <p className="text-lg font-medium mb-2" style={{ color: currentLevel?.color }}>
          {currentLevel?.level} Member
        </p>
        
        {reputation?.score < 900 && (
          <div className="max-w-xs mx-auto">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Progress to next level</span>
              <span>{nextLevelThreshold - reputation?.score} points needed</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${progressPercentage}%`,
                  backgroundColor: currentLevel?.color 
                }}
              ></div>
            </div>
          </div>
        )}
      </div>
      {/* Reputation Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="font-semibold text-foreground mb-4">Trust Factors</h4>
          <div className="space-y-3">
            {reputation?.factors?.map((factor, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name={factor?.icon} size={16} color={factor?.color} />
                  <span className="text-sm text-foreground">{factor?.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">+{factor?.points}</span>
                  <div className="w-16 bg-muted rounded-full h-1">
                    <div 
                      className="h-1 rounded-full"
                      style={{ 
                        width: `${(factor?.points / 100) * 100}%`,
                        backgroundColor: factor?.color 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-foreground mb-4">Verification Status</h4>
          <div className="space-y-3">
            {reputation?.verifications?.map((verification, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon 
                    name={verification?.verified ? "CheckCircle" : "XCircle"} 
                    size={16} 
                    color={verification?.verified ? "var(--color-success)" : "var(--color-muted-foreground)"} 
                  />
                  <span className="text-sm text-foreground">{verification?.name}</span>
                </div>
                {verification?.verified ? (
                  <span className="text-xs text-success font-medium">Verified</span>
                ) : (
                  <button className="text-xs text-primary hover:underline">
                    Verify
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Recent Reviews */}
      <div className="mb-6">
        <h4 className="font-semibold text-foreground mb-4">Recent Community Feedback</h4>
        <div className="space-y-3">
          {reputation?.recentReviews?.map((review, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-1">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={12}
                    color={i < review?.rating ? "var(--color-warning)" : "var(--color-muted-foreground)"}
                  />
                ))}
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground mb-1">"{review?.comment}"</p>
                <p className="text-xs text-muted-foreground">
                  by {review?.reviewer} • {review?.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Reputation Benefits */}
      <div className="bg-muted/30 rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-3">Your {currentLevel?.level} Benefits</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {reputation?.benefits?.map((benefit, index) => (
            <div key={index} className="flex items-center gap-2">
              <Icon name="Check" size={14} color="var(--color-success)" />
              <span className="text-sm text-foreground">{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReputationSystem;