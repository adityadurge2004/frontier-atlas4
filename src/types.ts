export type Period = 'Today' | 'This Week' | 'This Month' | 'All time';

export interface NavItem {
  icon: string;
  label: string;
  active?: boolean;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export type TagColor = 'blue' | 'purple' | 'green' | 'orange' | 'neutral';

export interface PaperTag {
  label: string;
  color: TagColor;
}

export interface PaperStat {
  icon: string;
  value: string;
  label: string;
  highlight?: boolean;
}

/** A paper as rendered in the feed. */
export interface Paper {
  id: string;
  thumbnail: string;
  title: string;
  authors: string[];
  date: string;
  abstract: string;
  sotaOn?: string;
  tags: PaperTag[];
  // Local-only metrics shown in the right-hand stats column
  upvotes: number;
  citations: number;
  repoStars: number;
  // Source / link metadata
  doi?: string;
  pdfUrl?: string;
  paperUrl?: string;
  landingPage?: string;
  repositoryUrl?: string;
  source?: string;
}
