import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const CoinBalance = ({ balance, nextMilestone, progress }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [displayBalance, setDisplayBalance] = useState(balance);

  useEffect(() => {
    if (balance !== displayBalance) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setDisplayBalance(balance);
        setIsAnimating(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [balance, displayBalance]);

  const handleBalanceClick = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <div className="bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl p-6 border border-accent/20">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center xy-coin-glow">
            <Icon name="Coins" size={24} color="white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">XY Coin Balance</h2>
            <p className="text-sm text-muted-foreground">Your digital currency</p>
          </div>
        </div>
        <button
          onClick={handleBalanceClick}
          className="p-2 hover:bg-accent/10 rounded-lg transition-colors"
        >
          <Icon name="RefreshCw" size={16} color="var(--color-accent)" />
        </button>
      </div>
      <div className="mb-6">
        <div 
          className={`text-4xl font-bold text-accent font-mono transition-all duration-300 ${
            isAnimating ? 'earning-celebration scale-105' : ''
          }`}
        >
          {displayBalance?.toLocaleString()}
        </div>
        <div className="flex items-center space-x-2 mt-2">
          <span className="text-sm text-muted-foreground">≈ ${(displayBalance * 0.01)?.toFixed(2)} USD</span>
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-success font-medium">Live Rate</span>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">Next Milestone</span>
          <span className="text-sm text-accent font-semibold">{nextMilestone?.toLocaleString()}</span>
        </div>
        
        <div className="relative">
          <div className="w-full bg-muted rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-accent to-accent/80 h-3 rounded-full transition-all duration-500 relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </div>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-xs text-muted-foreground">{progress?.toFixed(1)}% Complete</span>
            <span className="text-xs text-muted-foreground">
              {(nextMilestone - displayBalance)?.toLocaleString()} to go
            </span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 mt-6 pt-4 border-t border-accent/10">
        <div className="text-center">
          <div className="text-lg font-bold text-success">+{Math.floor(Math.random() * 50 + 10)}</div>
          <div className="text-xs text-muted-foreground">Today</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-primary">+{Math.floor(Math.random() * 200 + 100)}</div>
          <div className="text-xs text-muted-foreground">This Week</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-secondary">+{Math.floor(Math.random() * 500 + 300)}</div>
          <div className="text-xs text-muted-foreground">This Month</div>
        </div>
      </div>
    </div>
  );
};

export default CoinBalance;