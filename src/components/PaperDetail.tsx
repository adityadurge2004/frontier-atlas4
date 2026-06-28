import { memo } from 'react';
import { ArrowLeft, FileText, ExternalLink, Trophy, BookOpen } from 'lucide-react';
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

function PaperDetail({ paper, onBack }: { paper: Paper; onBack: () => void }) {
  const paperHref = paper.landingPage || paper.paperUrl || (paper.doi ? `https://doi.org/${paper.doi}` : '#');
  const previewSrc = getPreviewImageUrl(paper);
  const sotaGroups = parseSotaGroups(paper.sotaOn);

  return (
    <div style={{ maxWidth: '760px' }}>
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#6C3EF4', fontSize: '13px', fontWeight: 600,
          padding: '4px 0', marginBottom: '20px',
          transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
      >
        <ArrowLeft size={15} />
        Back to feed
      </button>

      {/* Card */}
      <div style={{
        background: '#fff',
        border: '1.5px solid #EBEBF0',
        borderRadius: '16px',
        boxShadow: '0 2px 12px rgba(20,20,43,0.06)',
        overflow: 'hidden',
      }}>
        {/* Hero thumbnail */}
        <a href={paperHref} target="_blank" rel="noopener noreferrer" style={{ display: 'block', textDecoration: 'none' }}>
          <div style={{
            height: '220px', overflow: 'hidden', position: 'relative',
            background: 'linear-gradient(135deg, #F5F5FA, #ECECF4)',
            borderBottom: '1px solid #EBEBF0',
          }}>
            <img
              src={previewSrc}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
              onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.35) 100%)',
            }} />
            <div style={{
              position: 'absolute', bottom: '12px', right: '12px',
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              background: 'rgba(255,255,255,0.92)', borderRadius: '8px',
              padding: '5px 10px', fontSize: '12px', fontWeight: 600, color: '#6C3EF4',
            }}>
              <ExternalLink size={12} />
              View paper
            </div>
          </div>
        </a>

        {/* Body */}
        <div style={{ padding: '24px 28px 28px' }}>
          {/* Title */}
          <h1 style={{
            fontSize: '20px', fontWeight: 800, color: '#1C1B3A',
            lineHeight: 1.3, margin: '0 0 12px', letterSpacing: '-0.02em',
          }}>
            {paper.title}
          </h1>

          {/* Meta row */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap',
            fontSize: '13px', color: '#7B7E93', marginBottom: '16px',
          }}>
            <span>{paper.authors.join(', ')}</span>
            {paper.date && (
              <>
                <span style={{ color: '#C4C7D4' }}>·</span>
                <span>{paper.date}</span>
              </>
            )}
            {paper.citations > 0 && (
              <>
                <span style={{ color: '#C4C7D4' }}>·</span>
                <span style={{ fontWeight: 600, color: '#5C5F70' }}>
                  {formatCount(paper.citations)} citations
                </span>
              </>
            )}
          </div>

          {/* Stats pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {paper.upvotes > 0 && (
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                background: '#F5F3FF', border: '1px solid #DDD6FE',
                borderRadius: '8px', padding: '5px 12px',
                fontSize: '12px', fontWeight: 600, color: '#6C3EF4',
              }}>
                ▲ {formatCount(paper.upvotes)} upvotes
              </div>
            )}
            {paper.repoStars > 0 && (
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '5px',
                background: '#FFFBEB', border: '1px solid #FDE68A',
                borderRadius: '8px', padding: '5px 12px',
                fontSize: '12px', fontWeight: 600, color: '#B45309',
              }}>
                ★ {formatCount(paper.repoStars)} stars
              </div>
            )}
          </div>

          {/* Abstract */}
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '12px', fontWeight: 700, color: '#9A9DB0', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
              Abstract
            </h2>
            <p style={{
              fontSize: '14px', color: 'rgba(28,27,58,0.8)', lineHeight: 1.65, margin: 0,
            }}>
              {paper.abstract}
            </p>
          </div>

          {/* SOTA */}
          {sotaGroups.length > 0 && (
            <div style={{ marginBottom: '20px' }}>
              <h2 style={{ fontSize: '12px', fontWeight: 700, color: '#9A9DB0', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                State of the Art
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {sotaGroups.map(group => (
                  <div key={group.rank} style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 700, color: '#B45309', fontSize: '12px' }}>
                      <Trophy size={12} style={{ color: '#D97706' }} />
                      {group.rank === 1 ? 'SOTA on' : `#${group.rank} on`}
                    </span>
                    {group.labels.map(label => (
                      <span key={label} style={{
                        fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                        fontSize: '11px', fontWeight: 600,
                        color: group.rank === 1 ? '#92400E' : '#4C3EAA',
                        background: group.rank === 1 ? '#FFFBEB' : '#F5F3FF',
                        border: `1px solid ${group.rank === 1 ? '#FDE68A' : '#DDD6FE'}`,
                        borderRadius: '5px', padding: '2px 8px',
                      }}>
                        {label}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
            {paper.tags.map((tag, idx) => {
              const c = TAG_COLORS[tag.color];
              const isFirst = idx === 0;
              return (
                <span key={tag.label} style={{
                  fontSize: '12px', fontWeight: isFirst ? 600 : 500,
                  padding: '4px 10px', borderRadius: '6px',
                  background: isFirst ? c.bg : '#F4F4F8',
                  color: isFirst ? c.color : '#5C5F70',
                  border: isFirst ? `1px solid ${c.border}` : '1px solid #E4E4EC',
                  display: 'inline-flex', alignItems: 'center', gap: '5px',
                }}>
                  {isFirst && (
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: c.color, flexShrink: 0 }} />
                  )}
                  {tag.label}
                </span>
              );
            })}
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', borderTop: '1px solid #F0F0F5', paddingTop: '20px' }}>
            {paper.pdfUrl && (
              <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: '#6C3EF4', color: '#fff', border: 'none',
                borderRadius: '8px', padding: '8px 16px',
                fontSize: '13px', fontWeight: 600, textDecoration: 'none',
                transition: 'opacity 0.15s',
              }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                <FileText size={14} /> PDF
              </a>
            )}
            {paper.paperUrl && (
              <a href={paper.paperUrl} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: '#F4F4F8', color: '#1C1B3A', border: '1px solid #E4E4EC',
                borderRadius: '8px', padding: '8px 16px',
                fontSize: '13px', fontWeight: 600, textDecoration: 'none',
              }}>
                <BookOpen size={14} /> Paper
              </a>
            )}
            {paper.repositoryUrl && (
              <a href={paper.repositoryUrl} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: '#F4F4F8', color: '#1C1B3A', border: '1px solid #E4E4EC',
                borderRadius: '8px', padding: '8px 16px',
                fontSize: '13px', fontWeight: 600, textDecoration: 'none',
              }}>
                Code
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(PaperDetail);
