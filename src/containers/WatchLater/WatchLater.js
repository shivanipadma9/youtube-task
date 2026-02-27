import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Icon } from 'semantic-ui-react';

export class WatchLater extends React.Component {
 
  state = {
    videos: JSON.parse(localStorage.getItem('watchLater')) || []
  };

  removeFromWatchList = (video) => {
    let existing = JSON.parse(localStorage.getItem('watchLater')) || [];
    existing = existing.filter(v => v.id !== video.id); 
    
    localStorage.setItem('watchLater', JSON.stringify(existing));
   
    this.setState({ videos: existing });
    
  
  };

  render() {
    return (
      <div>
        <h2>Watch Later</h2>

       
        {this.state.videos.length === 0 && <p>No videos.</p>}

        {this.state.videos.map((video) => (
          <div
            key={video.id}
            className="watch-later-item"
            style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}
          >
            
            <Link
              to={`/watch?v=${video.id}`}
              style={{ display: 'flex', gap: '12px', textDecoration: 'none', color: 'inherit', flex: 1 }}
            >
              <img
                src={video.snippet?.thumbnails?.medium?.url}
                alt={video.snippet?.title || "Thumbnail"}
                width="200"
              />
              <div>
                <p>{video.snippet?.title}</p>
                <p>{video.snippet?.channelTitle}</p>
              </div>
            </Link>
            
            <Button basic color="red" onClick={() => this.removeFromWatchList(video)}>
              <Icon name='trash' />
            </Button>
          </div>
        ))}
      </div>
    );
  }
}

export default WatchLater;