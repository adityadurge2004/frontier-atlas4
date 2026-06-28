import { memo, useState } from 'react';
import { FileText, Trophy } from 'lucide-react';
import type { Paper, TagColor } from '../types';
import { getPreviewImageUrl } from '../utils/thumbnail';

const TAG_COLORS: Record<TagColor, { bg: string; color: string; border: string }> = {
  blue:    { bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' },
  purple:  { bg: '#F5F3FF', color: '#6C3EF4', border: '#DDD6FE' },
  green:   { bg: '#ECFDF5', color: '#065F46', border: '#A7F3D0' },
  orange:  { bg: '#FFF7ED', color: '#C2410C', border: '#FED7AA' },
  neutral: { bg: '#F4F4F8', color: '#5C5F70', border: '#E4E4EC' },
};

function formatCount(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}

function parseSotaGroups(sotaOn?: string): { rank: number; labels: string[] }[] {
  if (!sotaOn) return [];
  if (sotaOn.includes('|') || /^#\d+:/.test(sotaOn)) {
    const groups = sotaOn.split('|');
    const result: { rank: number; labels: string[] }[] = [];
    for (const group of groups) {
      const match = group.match(/^#(\d+):(.+)$/);
      if (match) {
        const rank = parseInt(match[1], 10);
        const labels = match[2].split(',').map(s => s.trim()).filter(Boolean);
        if (labels.length) result.push({ rank, labels });
      }
    }
    return result;
  }
  const labels = sotaOn.split(',').map(s => s.trim()).filter(Boolean);
  return labels.length ? [{ rank: 1, labels }] : [];
}

function PaperCard({ paper, onCardClick }: { paper: Paper; onCardClick: (paper: Paper) => void }) {
  const [imgFailed, setImgFailed] = useState(false);
  const [hovered, setHovered] = useState(false);

  const paperHref = paper.landingPage || paper.paperUrl || (paper.doi ? `https://doi.org/${paper.doi}` : '#');
  const previewSrc = getPreviewImageUrl(paper);
  const sotaGroups = parseSotaGroups(paper.sotaOn);
  const authorsLine = paper.authors.join(', ');

  return (
    <>
      <style>{`
        .paper-card {
          display: flex;
          flex-direction: row;
          gap: 16px;
          align-items: stretch;
          background: #fff;
          border-radius: 14px;
          border: 1.5px solid #EBEBF0;
          box-shadow: 0 1px 2px rgba(20,20,43,0.04), 0 2px 8px rgba(20,20,43,0.05);
          transition: box-shadow 0.18s, border-color 0.18s, transform 0.18s;
          padding: 14px 18px 14px 14px;
          min-height: 190px;
        }
        .paper-card:hover {
          border-color: rgba(108,62,244,0.25);
          box-shadow: 0 4px 16px rgba(108,62,244,0.09), 0 1px 4px rgba(20,20,43,0.05);
          transform: translateY(-1px);
        }
        .paper-thumb {
          flex-shrink: 0;
          width: 115px;
          align-self: stretch;
          margin: 0;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid #E4E4EC;
          background: #F8F8FC;
          box-shadow: 0 1px 4px rgba(0,0,0,0.07);
          display: block;
          text-decoration: none;
        }
        .paper-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          display: block;
          transition: transform 0.22s;
        }
        .paper-card:hover .paper-thumb img { transform: scale(1.04); }
        .paper-title {
          font-size: 15px;
          font-weight: 700;
          line-height: 1.3;
          color: #1C1B3A;
          text-decoration: none;
          letter-spacing: -0.01em;
          transition: color 0.15s;
          background: none;
          border: none;
          padding: 0;
          cursor: pointer;
          text-align: left;
        }
        .paper-card:hover .paper-title { color: #6C3EF4; }
        .paper-meta {
          font-size: 12px;
          color: #7B7E93;
          display: flex;
          align-items: center;
          gap: 5px;
          flex-wrap: wrap;
          line-height: 1.4;
        }
        .paper-abstract {
          font-size: 12.5px;
          color: rgba(28,27,58,0.65);
          line-height: 1.55;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        @media (max-width: 480px) {
          .paper-card { gap: 10px; padding: 10px 12px; min-height: 160px; border-radius: 10px; }
          .paper-thumb { width: 76px; }
          .paper-title { font-size: 13px; }
          .paper-meta { font-size: 11px; }
          .paper-abstract { font-size: 11.5px; -webkit-line-clamp: 2; }
        }
        @media (min-width: 481px) and (max-width: 767px) {
          .paper-card { gap: 12px; padding: 12px 14px; min-height: 170px; }
          .paper-thumb { width: 92px; }
          .paper-title { font-size: 14px; }
          .paper-abstract { -webkit-line-clamp: 2; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .paper-card { min-height: 180px; }
          .paper-thumb { width: 100px; }
          .paper-abstract { -webkit-line-clamp: 2; }
        }
      `}</style>

      <article
        className="paper-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Thumbnail */}
        <a href={paperHref} target="_blank" rel="noopener noreferrer" className="paper-thumb">
          {!imgFailed ? (
            <img src={previewSrc} alt="" loading="lazy" onError={() => setImgFailed(true)} />
          ) : (
            <div style={{
              width: '100%', height: '100%', minHeight: '140px',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '6px',
              background: 'linear-gradient(135deg, #F5F5FA, #ECECF4)', padding: '8px',
            }}>
              <FileText size={16} style={{ color: '#B4B7C8' }} />
              <span style={{
                fontSize: '8px', color: '#9A9DB0', textAlign: 'center', lineHeight: 1.3,
                display: '-webkit-box', WebkitLineClamp: 4,
                WebkitBoxOrient: 'vertical', overflow: 'hidden',
              }}>{paper.title}</span>
            </div>
          )}
        </a>

        {/* Body */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '7px' }}>

          {/* Row 1 — Title */}
          <button className="paper-title" onClick={() => onCardClick(paper)}>
            {paper.title}
          </button>

          {/* Row 2 — Authors · Date · Citations */}
          <div className="paper-meta">
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }}>
              {authorsLine}
            </span>
            {paper.date && <span style={{ color: '#C4C7D4', flexShrink: 0 }}>·</span>}
            {paper.date && <span style={{ flexShrink: 0 }}>{paper.date}</span>}
            {paper.citations > 0 && (
              <>
                <span style={{ color: '#C4C7D4', flexShrink: 0 }}>·</span>
                <span style={{ fontWeight: 600, color: '#5C5F70', flexShrink: 0 }}>
                  {formatCount(paper.citations)} citations
                </span>
              </>
            )}
          </div>

          {/* Row 3 — Abstract */}
          <p className="paper-abstract">{paper.abstract}</p>

          {/* Row 4 — SOTA (shown for all cards that have sotaOn) */}
          {sotaGroups.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap', fontSize: '11px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 700, color: '#B45309', fontSize: '11px' }}>
                <Trophy size={11} style={{ color: '#D97706' }} />
                SOTA
              </span>
              {sotaGroups.map((group, gIdx) => (
                <span key={group.rank} style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', flexWrap: 'wrap' }}>
                  {gIdx > 0 && <span style={{ color: '#D1D5DB' }}>·</span>}
                  <span style={{ fontWeight: 700, color: group.rank === 1 ? '#B45309' : '#6C3EF4', fontSize: '11px' }}>
                    {group.rank === 1 ? 'on' : `#${group.rank} on`}
                  </span>
                  {group.labels.map((label, lIdx) => (
                    <span key={label} style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                      <span style={{
                        fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                        fontSize: '10.5px', fontWeight: 600,
                        color: group.rank === 1 ? '#92400E' : '#4C3EAA',
                        background: group.rank === 1 ? '#FFFBEB' : '#F5F3FF',
                        border: `1px solid ${group.rank === 1 ? '#FDE68A' : '#DDD6FE'}`,
                        borderRadius: '4px', padding: '1px 6px', whiteSpace: 'nowrap',
                      }}>{label}</span>
                      {lIdx < group.labels.length - 1 && <span style={{ color: '#C4C7D4', fontSize: '11px' }}>,</span>}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          )}

          {/* Row 5 — Tags */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '2px' }}>
            {paper.tags.map((tag, idx) => {
              const c = TAG_COLORS[tag.color];
              const isFirst = idx === 0;
              return (
                <span key={tag.label} style={{
                  fontSize: '11px',
                  fontWeight: isFirst ? 600 : 500,
                  padding: '2px 8px',
                  borderRadius: '5px',
                  background: isFirst ? c.bg : '#F4F4F8',
                  color: isFirst ? c.color : '#5C5F70',
                  border: isFirst ? `1px solid ${c.border}` : '1px solid #E4E4EC',
                  whiteSpace: 'nowrap',
                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                }}>
                  {isFirst && (
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: c.color, flexShrink: 0, display: 'inline-block' }} />
                  )}
                  {tag.label}
                </span>
              );
            })}
          </div>

        </div>
      </article>
    </>
  );
}

export default memo(PaperCard);
