import { useMemo, useState, useCallback } from 'react';
import type { Period } from './types';
import { seedPapers } from './data/staticData';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Tabs from './components/Tabs';
import Feed from './components/Feed';

export default function App() {
  const [category, setCategory] = useState('Trending Papers');
  const [period, setPeriod] = useState<Period>('Today');
  const [query, setQuery] = useState('');

  const handleQueryChange = useCallback((v: string) => setQuery(v), []);
  const handlePeriodChange = useCallback((p: Period) => setPeriod(p), []);
  const handleCategorySelect = useCallback((label: string) => setCategory(label), []);

  // All paper data is local/static — no network requests, no thumbnail fetching.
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

  return (
    <div className="min-h-screen bg-[#FCFCFD]">
      <Header query={query} onQueryChange={handleQueryChange} />
      <div className="flex items-start">
        <Sidebar active={category} onSelect={handleCategorySelect} />
        <main className="flex min-w-0 flex-1">
          <div className="min-w-0 flex-1 px-5 py-5">
            <div className="flex flex-col gap-4">
              <Tabs active={period} onChange={handlePeriodChange} />
              <Feed papers={papers} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
