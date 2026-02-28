import { useEffect, useState } from 'react';
import type { VideoItem } from '../types';
import styles from './VideoModal.module.css';

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (video) {
      requestAnimationFrame(() => setIsVisible(true));
      document.body.style.overflow = 'hidden';
    } else {
      setIsVisible(false);
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [video]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  if (!video) return null;

  return (
    <div
      className={`${styles.backdrop} ${isVisible ? styles.visible : ''}`}
      onClick={handleClose}
    >
      <div
        className={`${styles.modal} ${isVisible ? styles.visible : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className={styles.closeBtn}
          onClick={handleClose}
          aria-label="Close modal"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="4" y1="4" x2="16" y2="16" />
            <line x1="16" y1="4" x2="4" y2="16" />
          </svg>
        </button>

        <div className={styles.embedContainer}>
          <iframe
            src={video.embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className={styles.iframe}
          />
        </div>

        <div className={styles.details}>
          <div className={styles.detailsHeader}>
            <div>
              <span className={styles.category}>{video.category}</span>
              <h2 className={styles.title}>{video.title}</h2>
            </div>
            <div className={styles.badges}>
              <span className={`${styles.sourceBadge} ${styles[video.source]}`}>
                {video.source === 'youtube' ? 'YouTube' : video.source === 'vimeo' ? 'Vimeo' : 'Direct'}
              </span>
              {video.duration && (
                <span className={styles.durationBadge}>{video.duration}</span>
              )}
            </div>
          </div>
          <p className={styles.description}>{video.description}</p>
          {video.date && (
            <p className={styles.date}>
              Published{' '}
              {new Date(video.date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
