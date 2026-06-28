import { useState, useRef } from 'react';

interface HeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export default function Header({ query, onQueryChange }: HeaderProps) {
  const [focused, setFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="sticky top-0 z-50 flex h-[60px] md:h-[76px] items-center gap-4 border-b border-line bg-white/95 backdrop-blur-sm px-4 pl-12 md:pl-6">
      {/* Logo */}
      <div className="flex shrink-0 items-center gap-2 font-bold text-[15px]">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-pink to-purple text-white shadow-sm">
          <svg viewBox="0 0 42 42" className="h-4 w-4 fill-none stroke-white stroke-[2.5]">
            <path d="M21 3 8 23l13 16 13-16L21 3Z" />
            <path d="m21 3 1 27M8 23l14 7 12-7M13 15l9 15-15-2m22-13-7 15 14-2M21 39l1-9" />
          </svg>
        </span>
        <span className="text-ink">Frontier Atlas</span>
      </div>

      {/* Search — centered */}
      <div className="flex flex-1 justify-center px-4">
        <label
          className={
            'flex h-9 w-full max-w-[480px] cursor-text items-center gap-2 rounded-full border px-3.5 transition-all duration-200 ' +
            (focused
              ? 'border-purple/50 bg-white shadow-[0_0_0_3px_rgba(124,58,237,0.08)]'
              : 'border-line bg-[#FAFAFC] hover:border-line/70 hover:bg-white')
          }
        >
          <svg className="h-3.5 w-3.5 shrink-0 text-muted" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="9" r="6" />
            <path d="m15 15 3 3" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search papers, authors, topics…"
            className="w-full bg-transparent text-[13px] text-ink placeholder:text-muted focus:outline-none"
          />
          {query && (
            <button
              onClick={() => { onQueryChange(''); inputRef.current?.focus(); }}
              className="text-muted hover:text-ink transition-colors"
              aria-label="Clear search"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m4 4 8 8M12 4l-8 8" strokeLinecap="round" />
              </svg>
            </button>
          )}
          {!query && (
            <kbd className="shrink-0 rounded-md border border-line bg-white px-1.5 py-0.5 text-[10px] text-muted">⌘K</kbd>
          )}
        </label>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2">
        <button className="rounded-full bg-ink px-4 py-2 text-[12px] font-semibold text-white transition-all hover:bg-ink/80 hover:shadow-md active:scale-95">
          Submit
        </button>

        {/* Notification bell */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setUserOpen(false); }}
            className="relative flex h-8 w-8 items-center justify-center rounded-full text-muted transition-colors hover:bg-[#F4F4F8] hover:text-ink"
            aria-label="Notifications"
          >
            <svg className="h-4.5 w-4.5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M10 2a6 6 0 0 1 6 6c0 4 1 5 1 5H3s1-1 1-5a6 6 0 0 1 6-6Z" />
              <path d="M10 18a2 2 0 0 1-2-2h4a2 2 0 0 1-2 2Z" strokeLinejoin="round" />
            </svg>
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-pink" />
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-line bg-white p-4 shadow-card-hover animate-fadeIn z-50">
              <p className="text-[13px] font-semibold text-ink mb-2">Notifications</p>
              <div className="flex flex-col gap-2">
                {['New paper in Reasoning', 'GPT-4.5 Turbo trending', 'Weekly digest ready'].map((n, i) => (
                  <div key={i} className="flex items-center gap-2 rounded-lg p-2 text-[12px] text-ink hover:bg-[#FAFAFC] cursor-pointer transition-colors">
                    <span className="h-2 w-2 rounded-full bg-purple shrink-0" />
                    {n}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User avatar */}
        <div className="relative">
          <button
            onClick={() => { setUserOpen(!userOpen); setNotifOpen(false); }}
            className="flex items-center gap-1.5 rounded-full p-0.5 transition-all hover:ring-2 hover:ring-purple/30 active:scale-95"
            aria-label="User menu"
          >
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-pink to-purple shadow-sm" />
            <svg className="h-3 w-3 text-muted transition-transform" style={{ transform: userOpen ? 'rotate(180deg)' : '' }} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m2 4 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {userOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-line bg-white py-1 shadow-card-hover animate-fadeIn z-50">
              {['Profile', 'Settings', 'Sign out'].map((item) => (
                <button key={item} className="w-full px-4 py-2.5 text-left text-[13px] text-ink hover:bg-[#FAFAFC] transition-colors">
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
