import React from 'react';
import { Modal, Input } from 'semantic-ui-react';

export class ShareModal extends React.Component {
  state = {
    isCopied: false
  };

  handleCopyLink = () => {
    const { video } = this.props;
    
  
    const videoId = typeof video.id === 'object' ? video.id.videoId : video.id;
    const shareUrl = `https://youtu.be/${videoId}`;

   
    navigator.clipboard.writeText(shareUrl).then(() => {
      this.setState({ isCopied: true });
      
    
      setTimeout(() => this.setState({ isCopied: false }), 2000);
    });
  };

  render() {
    const { isOpen, onClose, video } = this.props;
    const { isCopied } = this.state;

   
    if (!video) return null;

    const videoId = typeof video.id === 'object' ? video.id.videoId : video.id;
    const shareUrl = `https://youtu.be/${videoId}`;

    return (
      <Modal
        size="tiny"
        open={isOpen}
        onClose={onClose}
        closeIcon 
      >
        <Modal.Header>Share</Modal.Header>
        <Modal.Content>
          <Input 
            fluid 
            readOnly
            value={shareUrl}
            action={{
              color: isCopied ? 'black' : 'blue',
              labelPosition: 'right',
              icon: 'copy',
              content: isCopied ? 'Copied!' : 'Copy',
              onClick: this.handleCopyLink
            }}
          />
        </Modal.Content>
      </Modal>
    );
  }
}