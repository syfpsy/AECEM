import type { ReactNode } from 'react';
import type { VideoItem } from '../types';
import styles from './VideoCard.module.css';

interface VideoCardProps {
  video: VideoItem;
  index: number;
  isVisible: boolean;
  onClick: () => void;
}

function SourceBadge({ source }: { source: VideoItem['source'] }) {
  const icons: Record<string, ReactNode> = {
    youtube: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.87.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    ),
    vimeo: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.98 6.22a3.82 3.82 0 0 1-.16 1.87c-.78 2.42-3.4 6.93-7.85 11.6C11.7 24.3 8.2 24.3 5.93 22 3.53 19.6 2.8 15.7 4 12.3c.69-1.97 2.76-4.7 5.22-4.7 1.66 0 2.65 1.11 2.95 2.23.15.56.35 1.8.48 2.52.21 1.16.7 3.04 1.48 3.04.56 0 2.2-2.28 2.38-3.1.25-1.2-.87-1.2-1.73-.87.69-3.48 4.5-5.5 7.06-4.32.88.4 1.95 1.52 2.14 3.12z" />
      </svg>
    ),
    direct: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    ),
  };

  return (
    <span className={`${styles.sourceBadge} ${styles[source]}`}>
      {icons[source]}
      {source === 'youtube' ? 'YouTube' : source === 'vimeo' ? 'Vimeo' : 'Video'}
    </span>
  );
}

export default function VideoCard({ video, isVisible, onClick }: VideoCardProps) {
  return (
    <article
      className={`${styles.card} ${isVisible ? styles.visible : ''}`}
      onClick={onClick}
    >
      <div className={styles.thumbnailWrap}>
        <img
          src={video.thumbnail}
          alt={video.title}
          className={styles.thumbnail}
          loading="lazy"
        />
        <div className={styles.overlay}>
          <div className={styles.playBtn}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <polygon points="8,5 20,12 8,19" />
            </svg>
          </div>
        </div>
        {video.duration && (
          <span className={styles.duration}>{video.duration}</span>
        )}
        <SourceBadge source={video.source} />
      </div>

      <div className={styles.info}>
        <div className={styles.meta}>
          <span className={styles.category}>{video.category}</span>
          {video.date && (
            <span className={styles.date}>
              {new Date(video.date).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              })}
            </span>
          )}
        </div>
        <h3 className={styles.title}>{video.title}</h3>
        <p className={styles.description}>{video.description}</p>
      </div>

      <div className={styles.shimmer} />
    </article>
  );
}
