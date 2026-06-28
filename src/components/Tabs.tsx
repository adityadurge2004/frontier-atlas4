import type { Period } from '../types';

const PERIODS: Period[] = ['Today', 'This Week', 'This Month', 'All time'];

interface TabsProps {
  active: Period;
  onChange: (p: Period) => void;
}

export default function Tabs({ active, onChange }: TabsProps) {
  return (
    <div className="flex gap-0.5 border-b border-line">
      {PERIODS.map((p) => (
        <button
          key={p}
          aria-selected={p === active}
          onClick={() => onChange(p)}
          className={
            'relative rounded-t-lg px-4 py-2.5 text-[12.5px] font-semibold transition-all duration-150 ' +
            (p === active
              ? 'text-purple after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-full after:bg-purple after:content-[""]'
              : 'text-muted hover:text-ink hover:bg-[#FAFAFC]')
          }
        >
          {p}
        </button>
      ))}
    </div>
  );
}
