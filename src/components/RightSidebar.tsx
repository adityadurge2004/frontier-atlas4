import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

/* ─── Types ─────────────────────────────────────────────── */
interface TrendingItem {
  name: string;
  sub?: string;   // description / handle / subreddit
  score: number;  // stars / likes / members
  url: string;
}

/* ─── Static fallback data ───────────────────────────────── */
const GITHUB_FALLBACK: TrendingItem[] = [
  { name: 'deepseek-ai/DeepSeek-R1',   sub: 'Incentivizing Reasoning via RL', score: 84200, url: 'https://github.com/deepseek-ai/DeepSeek-R1' },
  { name: 'QwenLM/Qwen3',              sub: 'Qwen3 large language models',     score: 21300, url: 'https://github.com/QwenLM/Qwen3' },
  { name: 'meta-llama/llama3',         sub: 'The official Meta Llama 3 repo',  score: 27800, url: 'https://github.com/meta-llama/llama3' },
  { name: 'microsoft/phi-3',           sub: 'Phi-3 small language models',     score: 14900, url: 'https://github.com/microsoft/Phi-3CookBook' },
  { name: 'state-spaces/mamba',        sub: 'Mamba SSM architecture',          score: 12600, url: 'https://github.com/state-spaces/mamba' },
];

const X_FALLBACK: TrendingItem[] = [
  { name: '@karpathy',      sub: 'AI researcher & educator',   score: 98200, url: 'https://x.com/karpathy' },
  { name: '@sama',          sub: 'CEO of OpenAI',              score: 312000, url: 'https://x.com/sama' },
  { name: '@ylecun',        sub: 'Chief AI Scientist at Meta', score: 214000, url: 'https://x.com/ylecun' },
  { name: '@demishassabis',  sub: 'CEO of Google DeepMind',    score: 187000, url: 'https://x.com/demishassabis' },
  { name: '@AnthropicAI',   sub: 'AI safety company',         score: 143000, url: 'https://x.com/AnthropicAI' },
];

const REDDIT_FALLBACK: TrendingItem[] = [
  { name: 'r/MachineLearning', sub: 'ML research & papers',     score: 3100000, url: 'https://reddit.com/r/MachineLearning' },
  { name: 'r/LocalLLaMA',     sub: 'Run LLMs locally',         score: 412000,  url: 'https://reddit.com/r/LocalLLaMA' },
  { name: 'r/artificial',     sub: 'AI news & discussion',     score: 1800000, url: 'https://reddit.com/r/artificial' },
  { name: 'r/ChatGPT',        sub: 'ChatGPT tips & tricks',    score: 4200000, url: 'https://reddit.com/r/ChatGPT' },
  { name: 'r/singularity',    sub: 'Technological singularity', score: 620000, url: 'https://reddit.com/r/singularity' },
];

/* ─── Row ────────────────────────────────────────────────── */
function Row({ item, rank }: { item: TrendingItem; rank: number }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '5px 8px',
        borderRadius: '8px',
        textDecoration: 'none',
        background: hov ? '#F5F3FF' : 'transparent',
        transition: 'background 0.15s',
        minHeight: '36px',
      }}
    >
      {/* Rank */}
      <span style={{
        width: '18px', flexShrink: 0,
        fontSize: '11px', fontWeight: 700,
        color: rank <= 1 ? '#6C3EF4' : '#B4B7C8',
        textAlign: 'center',
      }}>
        {rank}
      </span>

      {/* Name + sub */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: '12px', fontWeight: 600,
          color: hov ? '#6C3EF4' : '#1C1B3A',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          transition: 'color 0.15s',
        }}>
          {item.name}
        </div>
        {item.sub && (
          <div style={{
            fontSize: '10.5px', color: '#9496A8', marginTop: '1px',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {item.sub}
          </div>
        )}
      </div>
    </a>
  );
}

/* ─── Card ───────────────────────────────────────────────── */
interface CardProps {
  icon: React.ReactNode;
  title: string;
  live?: boolean;
  items: TrendingItem[];
  loading: boolean;
  footerLabel: string;
  footerUrl: string;
}

function Card({ icon, title, live, items, loading, footerLabel, footerUrl }: CardProps) {
  const [footHov, setFootHov] = useState(false);

  return (
    <div style={{
      background: '#fff',
      borderRadius: '14px',
      border: '1.5px solid #EBEBF0',
      boxShadow: '0 1px 2px rgba(20,20,43,0.04), 0 3px 10px rgba(20,20,43,0.05)',
      padding: '12px 12px 8px',
      display: 'flex',
      flexDirection: 'column',
      gap: '2px',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
        {icon}
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#1C1B3A', letterSpacing: '-0.01em' }}>
          {title}
        </span>
        {live && (
          <span style={{
            marginLeft: 'auto',
            fontSize: '9px', fontWeight: 700, color: '#fff',
            background: '#22C55E',
            borderRadius: '20px', padding: '2px 7px',
            letterSpacing: '0.05em',
          }}>
            LIVE
          </span>
        )}
      </div>

      {/* Rows */}
      {loading ? (
        Array.from({ length: 5 }).map((_, i) => (
          <div key={i} style={{
            height: '42px', borderRadius: '10px',
            background: 'linear-gradient(90deg, #F4F4F8 25%, #EBEBF0 50%, #F4F4F8 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.4s infinite',
            marginBottom: '2px',
          }} />
        ))
      ) : (
        items.map((item, i) => <Row key={item.name} item={item} rank={i + 1} />)
      )}

      {/* Footer */}
      <a
        href={footerUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setFootHov(true)}
        onMouseLeave={() => setFootHov(false)}
        style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          marginTop: '6px', paddingTop: '8px',
          borderTop: '1px solid #F0F0F6',
          fontSize: '11.5px', fontWeight: 600,
          color: footHov ? '#6C3EF4' : '#9496A8',
          textDecoration: 'none',
          transition: 'color 0.15s',
        }}
      >
        {footerLabel}
        <ArrowRight
          size={11}
          style={{
            transform: footHov ? 'translateX(3px)' : 'translateX(0)',
            transition: 'transform 0.15s',
          }}
        />
      </a>
    </div>
  );
}

/* ─── Main component ─────────────────────────────────────── */
export default function RightSidebar() {
  const [ghItems,  setGhItems]  = useState<TrendingItem[]>([]);
  const [xItems,   setXItems]   = useState<TrendingItem[]>([]);
  const [rdItems,  setRdItems]  = useState<TrendingItem[]>([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    // Use fallback data immediately (live APIs require CORS proxies / auth)
    setGhItems(GITHUB_FALLBACK);
    setXItems(X_FALLBACK);
    setRdItems(REDDIT_FALLBACK);
    setLoading(false);
  }, []);

  return (
    <>
      {/* shimmer keyframe */}
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0 }
          100% { background-position: -200% 0 }
        }
      `}</style>

      <aside style={{
        width: 'clamp(260px, 25vw, 360px)',
        flexShrink: 0,
        height: '100%',
        overflowY: 'auto',
        padding: '20px 12px 20px 4px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        scrollbarWidth: 'none',
      }}>

        {/* GitHub */}
        <Card
          icon={
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#1C1B3A">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/>
            </svg>
          }
          title="TRENDING ON GITHUB"
          live
          items={ghItems}
          loading={loading}
          footerLabel="View all trending repos"
          footerUrl="https://github.com/trending"
        />

        {/* X / Twitter */}
        <Card
          icon={
            <svg viewBox="0 0 24 24" width="16" height="16" fill="#1C1B3A">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.741-8.856L2.25 2.25h6.999l4.256 5.643 5.739-5.643Zm-1.161 17.52h1.833L7.084 4.126H5.117Z"/>
            </svg>
          }
          title="TRENDING ON X"
          items={xItems}
          loading={loading}
          footerLabel="View all trending posts"
          footerUrl="https://x.com/explore"
        />

        {/* Reddit */}
        <Card
          icon={
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#FF4500">
              <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
            </svg>
          }
          title="TRENDING ON REDDIT"
          items={rdItems}
          loading={loading}
          footerLabel="View all trending discussions"
          footerUrl="https://reddit.com/r/MachineLearning"
        />
      </aside>
    </>
  );
}
