import { useState } from 'react';
import type { VideoItem, FilterCategory } from '../types';
import { useInView } from '../hooks/useInView';
import { useStaggeredAnimation } from '../hooks/useStaggeredAnimation';
import { videos, categories } from '../data/videos';
import FilterBar from './FilterBar';
import VideoCard from './VideoCard';
import VideoModal from './VideoModal';
import styles from './VideoGrid.module.css';

export default function VideoGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const { ref: sectionRef, isInView } = useInView({ threshold: 0.05 });

  const filteredVideos =
    activeFilter === 'all'
      ? videos
      : videos.filter((v) => v.category === activeFilter);

  const visibleItems = useStaggeredAnimation(isInView, filteredVideos.length, 100);

  const handleFilterChange = (cat: FilterCategory) => {
    setActiveFilter(cat);
  };

  return (
    <section id="portfolio" className={styles.section} ref={sectionRef}>
      <div className={styles.sectionHeader}>
        <h2 className={`${styles.sectionTitle} ${isInView ? styles.visible : ''}`}>
          Featured Work
        </h2>
        <p className={`${styles.sectionSubtitle} ${isInView ? styles.visible : ''}`}>
          Select a video to watch it embedded right here — supporting YouTube, Vimeo, and direct video sources.
        </p>
      </div>

      <FilterBar
        categories={categories}
        active={activeFilter}
        onSelect={handleFilterChange}
      />

      <div className={styles.grid}>
        {filteredVideos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            index={index}
            isVisible={visibleItems.has(index)}
            onClick={() => setSelectedVideo(video)}
          />
        ))}
      </div>

      {filteredVideos.length === 0 && (
        <div className={styles.empty}>
          <p>No videos in this category yet.</p>
        </div>
      )}

      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  );
}
