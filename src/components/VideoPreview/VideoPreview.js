import React from 'react';
import { Image, Dropdown, Icon } from 'semantic-ui-react';
import './VideoPreview.scss';
import TimeAgo from 'javascript-time-ago';
import en from 'javascript-time-ago/locale/en';
import { getShortNumberString } from '../../services/number/number-format';
import { getVideoDurationString } from '../../services/date/date-format';
import { Link } from 'react-router-dom';

import { ShareModal } from './ShareModal'; 

TimeAgo.locale(en);
const timeAgo = new TimeAgo('en-US');

export class VideoPreview extends React.Component {
  state = {
    isShareModalOpen: false,
  };

  render() {
    const { video, horizontal, expanded } = this.props;
    
    if (!video) {
      return <div />;
    }
    const existingWatchLater = JSON.parse(localStorage.getItem('watchLater')) || [];
    const isInWatchLater = existingWatchLater.some((v) => v.id === video.id);
    const duration = video.contentDetails ? video.contentDetails.duration : null;
    const videoDuration = getVideoDurationString(duration);
    const viewAndTimeString = VideoPreview.getFormattedViewAndTime(video);
    
    const horizontalClass = horizontal ? 'horizontal' : '';
    const expandedClass = expanded ? 'expanded' : '';
    const description = expanded ? video.snippet.description : null;

    const menuOptions = [
      {
        key: isInWatchLater ? 'remove' : 'add',
        value: isInWatchLater ? 'remove' : 'add',
        text: isInWatchLater ? 'Remove from Watch Later' : 'Add to Watch Later',
        icon: 'clock outline'
      },
      {
        key: 'share',
        value: 'share',
        text: 'Share',
        icon: 'share'
      }
    ];
    
    const menuTrigger = <Icon name="ellipsis vertical" />;

    return (
      <div className="video-preview-wrapper">
        
        <Link 
          to={{ pathname: this.props.pathname, search: this.props.search }} 
          className="video-link-overlay"
        />

        <div className={`video-preview ${horizontalClass} ${expandedClass}`}>
          
          <div className="image-container">
            <Image src={video.snippet.thumbnails.medium.url} />
            <div className="time-label">
              <span>{videoDuration}</span>
            </div>
          </div>

          <div className="video-info">
            <div className="video-header">
              <div className={`semi-bold show-max-two-lines ${expandedClass}`}>
                {video.snippet.title}
              </div>
              
            <div className="video-menu">
                <Dropdown
                  trigger={menuTrigger}
                  icon={null}
                  pointing="top left"
                  options={menuOptions}
                  onChange={this.handleMenuClick}
                  selectOnBlur={false}
          
                />
              </div>
            </div>

            <div className="video-preview-metadata-container">
              <div className="channel-title">{video.snippet.channelTitle}</div>
              <div className="view-and-time">{viewAndTimeString}</div>
              <div className="show-max-two-lines">{description}</div>
            </div>
          </div>

        </div>

    
        <ShareModal 
          isOpen={this.state.isShareModalOpen}
          onClose={this.handleCloseShareModal}
          video={video}
        />

      </div>
    );
  }

  static getFormattedViewAndTime(video) {
    const publicationDate = new Date(video.snippet.publishedAt);
    const viewCount = video.statistics ? video.statistics.viewCount : null;
    if (viewCount) {
      const viewCountShort = getShortNumberString(video.statistics.viewCount);
      return `${viewCountShort} views • ${timeAgo.format(publicationDate)}`;
    }
    return '';
  }

  handleMenuClick = (e, { value }) => {
    const { video } = this.props;

    if (value === 'add') {
      this.addToWatchList(video);
    }
    if (value === 'remove') {
      this.removeFromWatchList(video);
    }
    if (value === 'share') {
      this.setState({ isShareModalOpen: true });
    }
  };

  handleCloseShareModal = () => {
    this.setState({ isShareModalOpen: false });
  };
   addToWatchList = (video) => {
  const existing = JSON.parse(localStorage.getItem('watchLater')) || [];
  const alreadyExists = existing.some((v) => v.id === video.id);

  if (!alreadyExists) {
    existing.push(video);
    localStorage.setItem('watchLater', JSON.stringify(existing));
    

    this.setState({ watchLater: existing }); 
  }
};
removeFromWatchList = (video) => {
  let existing = JSON.parse(localStorage.getItem('watchLater')) || [];
  existing = existing.filter(v => v.id !== video.id);
  
  localStorage.setItem('watchLater', JSON.stringify(existing));
  
  this.setState({ watchLater: existing });
};
}