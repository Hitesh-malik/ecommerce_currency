import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CreatorVerification = ({ verificationData }) => {
  const [activeStep, setActiveStep] = useState(1);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const verificationSteps = [
    {
      id: 1,
      title: "Identity Verification",
      description: "Verify your identity with a government-issued ID",
      status: verificationData?.identityVerified ? "completed" : "pending",
      icon: "Shield",
      requirements: ["Government-issued photo ID", "Clear photo of yourself", "Matching personal information"]
    },
    {
      id: 2,
      title: "Content Quality Review",
      description: "Demonstrate content creation skills and quality",
      status: verificationData?.contentReviewed ? "completed" : "pending",
      icon: "Video",
      requirements: ["Upload 3 high-quality videos", "Original content only", "Professional presentation"]
    },
    {
      id: 3,
      title: "Community Guidelines",
      description: "Complete training on platform policies",
      status: verificationData?.guidelinesCompleted ? "completed" : "pending",
      icon: "BookOpen",
      requirements: ["Read community guidelines", "Pass policy quiz", "Agree to creator terms"]
    },
    {
      id: 4,
      title: "Expertise Badges",
      description: "Showcase your areas of expertise",
      status: verificationData?.expertiseBadges?.length > 0 ? "completed" : "optional",
      icon: "Award",
      requirements: ["Select expertise areas", "Provide credentials", "Complete skill assessment"]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'optional':
        return 'bg-muted text-muted-foreground border-border';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return 'CheckCircle';
      case 'pending':
        return 'Clock';
      case 'optional':
        return 'Star';
      default:
        return 'Circle';
    }
  };

  const availableBadges = [
    { id: 1, name: "Tech Reviewer", icon: "Smartphone", earned: true },
    { id: 2, name: "Fashion Expert", icon: "Shirt", earned: false },
    { id: 3, name: "Fitness Coach", icon: "Dumbbell", earned: true },
    { id: 4, name: "Food Critic", icon: "UtensilsCrossed", earned: false },
    { id: 5, name: "Travel Guide", icon: "MapPin", earned: false },
    { id: 6, name: "Beauty Guru", icon: "Sparkles", earned: true }
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Creator Verification</h2>
        <div className="flex items-center space-x-2">
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            verificationData?.verificationLevel === 'verified' 
              ? 'bg-success/10 text-success' :'bg-warning/10 text-warning'
          }`}>
            {verificationData?.verificationLevel === 'verified' ? 'Verified Creator' : 'In Progress'}
          </div>
          {verificationData?.verificationLevel === 'verified' && (
            <Icon name="BadgeCheck" size={20} color="var(--color-success)" />
          )}
        </div>
      </div>
      {/* Progress Overview */}
      <div className="bg-background rounded-lg p-4 mb-6 border border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-foreground">Verification Progress</span>
          <span className="text-sm text-muted-foreground">
            {verificationData?.completedSteps}/4 steps completed
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(verificationData?.completedSteps / 4) * 100}%` }}
          ></div>
        </div>
      </div>
      {/* Verification Steps */}
      <div className="space-y-4 mb-6">
        {verificationSteps?.map((step) => (
          <div
            key={step?.id}
            className={`border rounded-lg p-4 transition-all duration-200 cursor-pointer ${
              activeStep === step?.id ? 'border-primary bg-primary/5' : 'border-border bg-background'
            }`}
            onClick={() => setActiveStep(step?.id)}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Icon name={step?.icon} size={20} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{step?.title}</h3>
                  <p className="text-sm text-muted-foreground">{step?.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(step?.status)}`}>
                  {step?.status}
                </span>
                <Icon name={getStatusIcon(step?.status)} size={16} />
              </div>
            </div>

            {activeStep === step?.id && (
              <div className="mt-4 pt-4 border-t border-border">
                <h4 className="text-sm font-medium text-foreground mb-2">Requirements:</h4>
                <ul className="space-y-1 mb-4">
                  {step?.requirements?.map((requirement, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="Check" size={14} color="var(--color-success)" />
                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
                
                {step?.status !== 'completed' && (
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Upload"
                    onClick={() => setShowUploadModal(true)}
                  >
                    {step?.status === 'pending' ? 'Upload Documents' : 'Get Started'}
                  </Button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Expertise Badges */}
      <div className="bg-background rounded-lg p-4 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Expertise Badges</h3>
          <span className="text-sm text-muted-foreground">
            {verificationData?.expertiseBadges?.length} earned
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {availableBadges?.map((badge) => (
            <div
              key={badge?.id}
              className={`flex items-center space-x-2 p-3 rounded-lg border transition-all duration-200 ${
                badge?.earned
                  ? 'bg-success/5 border-success/20 text-success' :'bg-muted/50 border-border text-muted-foreground hover:bg-muted'
              }`}
            >
              <Icon name={badge?.icon} size={16} />
              <span className="text-sm font-medium">{badge?.name}</span>
              {badge?.earned && <Icon name="Check" size={14} />}
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <Button variant="outline" size="sm" iconName="Plus">
            Apply for New Badge
          </Button>
        </div>
      </div>
      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card rounded-xl p-6 w-full max-w-md mx-4 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Upload Documents</h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setShowUploadModal(false)}
              />
            </div>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Icon name="Upload" size={32} color="var(--color-muted-foreground)" className="mx-auto mb-2" />
                <p className="text-sm text-muted-foreground mb-2">
                  Drag & drop your documents here
                </p>
                <Button variant="outline" size="sm">
                  Choose Files
                </Button>
              </div>
              
              <div className="text-xs text-muted-foreground">
                <p>Accepted formats: PDF, JPG, PNG (max 10MB)</p>
                <p>All documents will be securely encrypted and reviewed within 24-48 hours.</p>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowUploadModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  fullWidth
                  iconName="Upload"
                >
                  Upload
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreatorVerification;