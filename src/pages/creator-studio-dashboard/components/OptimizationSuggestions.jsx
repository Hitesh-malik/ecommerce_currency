import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OptimizationSuggestions = ({ suggestions }) => {
  const getSuggestionIcon = (type) => {
    switch (type) {
      case 'trending':
        return 'TrendingUp';
      case 'timing':
        return 'Clock';
      case 'content':
        return 'Lightbulb';
      case 'product':
        return 'ShoppingBag';
      default:
        return 'Star';
    }
  };

  const getSuggestionColor = (type) => {
    switch (type) {
      case 'trending':
        return 'var(--color-success)';
      case 'timing':
        return 'var(--color-primary)';
      case 'content':
        return 'var(--color-secondary)';
      case 'product':
        return 'var(--color-accent)';
      default:
        return 'var(--color-muted-foreground)';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">AI Optimization Suggestions</h2>
        <div className="flex items-center space-x-2 px-3 py-1 bg-secondary/10 text-secondary rounded-full">
          <Icon name="Sparkles" size={16} />
          <span className="text-sm font-medium">AI Powered</span>
        </div>
      </div>
      <div className="space-y-4">
        {suggestions?.map((suggestion) => (
          <div key={suggestion?.id} className="bg-background rounded-lg border border-border p-4 hover:shadow-sm transition-shadow duration-200">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Icon 
                    name={getSuggestionIcon(suggestion?.type)} 
                    size={20} 
                    color={getSuggestionColor(suggestion?.type)} 
                  />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-foreground">{suggestion?.title}</h3>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      suggestion?.priority === 'high' ? 'bg-error/10 text-error' :
                      suggestion?.priority === 'medium'? 'bg-warning/10 text-warning' : 'bg-success/10 text-success'
                    }`}>
                      {suggestion?.priority} priority
                    </span>
                    <span className="text-xs text-muted-foreground">
                      +{suggestion?.potentialIncrease}% potential increase
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {suggestion?.description}
                </p>
                
                {suggestion?.actionItems && (
                  <div className="space-y-2 mb-3">
                    {suggestion?.actionItems?.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm">
                        <Icon name="CheckCircle2" size={14} color="var(--color-success)" />
                        <span className="text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span>Confidence: {suggestion?.confidence}%</span>
                    <span>Based on {suggestion?.dataPoints} data points</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" iconName="X">
                      Dismiss
                    </Button>
                    <Button variant="outline" size="sm" iconName="ExternalLink">
                      Apply
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {suggestions?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="CheckCircle" size={48} color="var(--color-success)" className="mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">All Optimized!</h3>
          <p className="text-muted-foreground">
            Your content is performing well. Check back later for new suggestions.
          </p>
        </div>
      )}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="RefreshCw" size={16} />
            <span>Last updated: 2 hours ago</span>
          </div>
          <Button variant="outline" size="sm" iconName="RefreshCw">
            Refresh Suggestions
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OptimizationSuggestions;