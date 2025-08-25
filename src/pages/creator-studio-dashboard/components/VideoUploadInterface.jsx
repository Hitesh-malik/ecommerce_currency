import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoUploadInterface = ({ onVideoUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragging(false);
    const files = Array.from(e?.dataTransfer?.files);
    handleFileUpload(files?.[0]);
  };

  const handleFileUpload = (file) => {
    if (file && file?.type?.startsWith('video/')) {
      setIsUploading(true);
      setUploadProgress(0);
      
      // Simulate upload progress
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            onVideoUpload && onVideoUpload(file);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleFileSelect = (e) => {
    const file = e?.target?.files?.[0];
    handleFileUpload(file);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Upload New Video</h2>
        <div className="flex items-center space-x-2">
          <Icon name="Video" size={20} color="var(--color-secondary)" />
          <span className="text-sm text-muted-foreground">MP4, MOV, AVI</span>
        </div>
      </div>
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          isDragging
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isUploading ? (
          <div className="space-y-4">
            <Icon name="Upload" size={48} color="var(--color-primary)" className="mx-auto animate-pulse" />
            <div className="space-y-2">
              <div className="text-lg font-medium text-foreground">Uploading...</div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <div className="text-sm text-muted-foreground">{uploadProgress}% complete</div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Icon name="CloudUpload" size={48} color="var(--color-muted-foreground)" className="mx-auto" />
            <div className="space-y-2">
              <div className="text-lg font-medium text-foreground">
                Drag & drop your video here
              </div>
              <div className="text-sm text-muted-foreground">
                or click to browse files
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => fileInputRef?.current?.click()}
              iconName="FolderOpen"
              iconPosition="left"
            >
              Choose File
            </Button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>
      {/* Editing Tools */}
      <div className="mt-6 pt-6 border-t border-border">
        <h3 className="text-sm font-medium text-foreground mb-4">Quick Edit Tools</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button className="flex items-center space-x-2 p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors">
            <Icon name="Palette" size={16} />
            <span className="text-sm">Filters</span>
          </button>
          <button className="flex items-center space-x-2 p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors">
            <Icon name="Type" size={16} />
            <span className="text-sm">Text</span>
          </button>
          <button className="flex items-center space-x-2 p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors">
            <Icon name="Tag" size={16} />
            <span className="text-sm">Products</span>
          </button>
          <button className="flex items-center space-x-2 p-3 bg-muted hover:bg-muted/80 rounded-lg transition-colors">
            <Icon name="Music" size={16} />
            <span className="text-sm">Audio</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoUploadInterface;