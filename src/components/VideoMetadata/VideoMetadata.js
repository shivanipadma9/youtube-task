import React, { useState } from 'react';
import { Button, Divider, Icon } from "semantic-ui-react";
import './VideoMetadata.scss';
import { Rating } from '../Rating/Rating';
import { ShareModal } from '../VideoPreview/ShareModal';
export function VideoMetadata(props) {
  
  const [isShareModalOpen,setIsShareModalOpen] =useState(false);

  if (!props.video || !props.video.statistics) {
    return null; 
  }
  
  const isSaved = props.watchLaterList?.some(
    v => v.id === props.video.id
  );

  const handleAdd = () => {
    if (props.addToWatchList) {
      props.addToWatchList(props.video);
    }
  };

  const handleRemove = () => {
    if (props.removeFromWatchList) {
      props.removeFromWatchList(props.video);
    }
  };

  const viewCount = Number(props.video.statistics.viewCount).toLocaleString();
  
  return (
    <div className='video-metadata'>
      <h3>{props.video.snippet.title}</h3>

      <div className='video-stats'>
        <span>{viewCount} views</span>

        <div className='video-actions'>
          <Rating
            likeCount={props.video.statistics.likeCount}
            dislikeCount={props.video.statistics.dislikeCount}
          />

          <Button basic icon labelPosition='left' onClick={() => setIsShareModalOpen(true)}>
            <Icon name='share' />
            Share
          </Button>

         
          {!isSaved && (
            <Button basic icon onClick={handleAdd}>
              <Icon name='add circle' />
            </Button>
          )}

          {isSaved && (
            <Button basic color="red" onClick={handleRemove}>
              <Icon name='trash' />
            </Button>
          )}

          <Button basic icon>
            <Icon name='ellipsis horizontal' />
          </Button>
        </div>
      </div>

      <Divider />
      <ShareModal 
        isOpen={isShareModalOpen} 
        onClose={() => setIsShareModalOpen(false)} 
        video={props.video} 
      />
    </div>
  );
}