import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ContentLibrary = ({ videos }) => {
  const [sortBy, setSortBy] = useState('recent');
  const [filterBy, setFilterBy] = useState('all');

  const sortedVideos = [...videos]?.sort((a, b) => {
    switch (sortBy) {
      case 'views':
        return b?.views - a?.views;
      case 'earnings':
        return b?.earnings - a?.earnings;
      case 'engagement':
        return b?.engagementRate - a?.engagementRate;
      default:
        return new Date(b.uploadDate) - new Date(a.uploadDate);
    }
  });

  const filteredVideos = sortedVideos?.filter(video => {
    if (filterBy === 'all') return true;
    return video?.status === filterBy;
  });

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 space-y-4 sm:space-y-0">
        <h2 className="text-xl font-semibold text-foreground">Content Library</h2>
        
        <div className="flex flex-wrap gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="recent">Most Recent</option>
            <option value="views">Most Views</option>
            <option value="earnings">Highest Earnings</option>
            <option value="engagement">Best Engagement</option>
          </select>
          
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Videos</option>
            <option value="published">Published</option>
            <option value="draft">Drafts</option>
            <option value="processing">Processing</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos?.map((video) => (
          <div key={video?.id} className="group bg-background rounded-lg border border-border overflow-hidden hover:shadow-md transition-all duration-200">
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={video?.thumbnail}
                alt={video?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200"></div>
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  video?.status === 'published' ? 'bg-success text-success-foreground' :
                  video?.status === 'draft' ? 'bg-warning text-warning-foreground' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {video?.status}
                </span>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs">
                {video?.duration}
              </div>
            </div>

            <div className="p-4">
              <h3 className="font-medium text-foreground mb-2 line-clamp-2">
                {video?.title}
              </h3>
              
              <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center space-x-1">
                  <Icon name="Eye" size={14} />
                  <span>{video?.views?.toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Heart" size={14} />
                  <span>{video?.engagementRate}%</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Coins" size={14} color="var(--color-accent)" />
                  <span>{video?.earnings}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Share" size={14} />
                  <span>{video?.referrals}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {new Date(video.uploadDate)?.toLocaleDateString()}
                </span>
                <div className="flex items-center space-x-2">
                  <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                    <Icon name="Edit" size={14} />
                  </button>
                  <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                    <Icon name="BarChart3" size={14} />
                  </button>
                  <button className="p-1.5 hover:bg-muted rounded-lg transition-colors">
                    <Icon name="MoreVertical" size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredVideos?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Video" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No videos found</h3>
          <p className="text-muted-foreground">
            {filterBy === 'all' ? 'Upload your first video to get started' : `No ${filterBy} videos available`}
          </p>
        </div>
      )}
    </div>
  );
};

export default ContentLibrary;