export type VideoSource = 'youtube' | 'vimeo' | 'direct';

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  source: VideoSource;
  embedUrl: string;
  category: string;
  duration?: string;
  date?: string;
}

export type FilterCategory = 'all' | string;
