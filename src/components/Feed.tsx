import { memo } from 'react';
import type { Paper } from '../types';
import PaperCard from './PaperCard';

interface FeedProps {
  papers: Paper[];
  onPaperClick: (paper: Paper) => void;
}

function Feed({ papers, onPaperClick }: FeedProps) {
  if (papers.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-white p-11 text-center text-muted">
        <div className="text-[32px] mb-3">🔍</div>
        <strong className="mb-1.5 block text-[16px] text-ink">No papers found</strong>
        <p className="text-[13px]">Try a different search term or category.</p>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-3">
      {papers.map((paper) => (
        <PaperCard key={paper.id} paper={paper} onCardClick={onPaperClick} />
      ))}
    </section>
  );
}

export default memo(Feed);
