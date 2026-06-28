import { useMemo, useState, useCallback, useEffect } from 'react';
import type { Period, Paper } from './types';
import { seedPapers } from './data/staticData';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Tabs from './components/Tabs';
import Feed from './components/Feed';
import RightSidebar from './components/RightSidebar';
import PaperDetail from './components/PaperDetail';
import { Menu, X } from 'lucide-react';

function useBreakpoint() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);
  return { isMobile: width < 768, isTablet: width >= 768 && width < 1024, isDesktop: width >= 1024 };
}

export default function App() {
  const [category, setCategory] = useState('Trending Papers');
  const [period, setPeriod] = useState<Period>('Today');
  const [query, setQuery] = useState('');
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isMobile, isTablet } = useBreakpoint();

  const handleQueryChange = useCallback((v: string) => setQuery(v), []);
  const handlePeriodChange = useCallback((p: Period) => setPeriod(p), []);
  const handleCategorySelect = useCallback((label: string) => {
    setCategory(label);
    setSelectedPaper(null);
    setSidebarOpen(false);
  }, []);
  const handlePaperSelect = useCallback((paper: Paper) => setSelectedPaper(paper), []);
  const handleBack = useCallback(() => setSelectedPaper(null), []);

  const papers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return seedPapers;
    return seedPapers.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.authors.some((a) => a.toLowerCase().includes(q)) ||
        p.tags.some((t) => t.label.toLowerCase().includes(q))
    );
  }, [query, category, period]);

  const showLeftSidebar = !isMobile && !isTablet;
  const showRightSidebar = !isMobile;

  return (
    <div style={{ minHeight: '100vh', height: '100vh', display: 'flex', flexDirection: 'column', background: '#FCFCFD', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
        {(isMobile || isTablet) && (
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              position: 'absolute',
              left: '12px',
              zIndex: 60,
              padding: '6px',
              borderRadius: '8px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: '#5C5F70',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        )}
        <div style={{ flex: 1 }}>
          <Header query={query} onQueryChange={handleQueryChange} />
        </div>
      </div>

      {/* Mobile overlay sidebar */}
      {(isMobile || isTablet) && sidebarOpen && (
        <>
          <div
            onClick={() => setSidebarOpen(false)}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)',
              zIndex: 40, backdropFilter: 'blur(2px)',
            }}
          />
          <div style={{
            position: 'fixed', top: 0, left: 0, bottom: 0,
            width: '240px', zIndex: 50,
            background: '#fff', boxShadow: '4px 0 24px rgba(0,0,0,0.12)',
            overflowY: 'auto',
          }}>
            <div style={{ padding: '16px 12px 8px', borderBottom: '1px solid #EBEBF0', marginBottom: '4px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: '#1C1B3A' }}>Navigation</span>
            </div>
            <Sidebar active={category} onSelect={handleCategorySelect} />
          </div>
        </>
      )}

      {/* Body */}
      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {showLeftSidebar && <Sidebar active={category} onSelect={handleCategorySelect} />}

        <main style={{
          flex: 1,
          minWidth: 0,
          overflowY: 'auto',
          padding: isMobile ? '16px 12px 32px' : isTablet ? '20px 16px 32px' : '28px 20px 40px 28px',
        }}>
          {selectedPaper ? (
            <PaperDetail paper={selectedPaper} onBack={handleBack} />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '12px' : '20px' }}>
              <Tabs active={period} onChange={handlePeriodChange} />
              <Feed papers={papers} onPaperClick={handlePaperSelect} />
            </div>
          )}
        </main>

        {showRightSidebar && <RightSidebar />}
      </div>
    </div>
  );
}
