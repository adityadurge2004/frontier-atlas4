import {
  Flame, Clock3, Star,
  Bot, Brain, Languages, Code2, Monitor, Globe2, Cpu,
  Zap, Link2, ScanSearch, Layers, BarChart2, GitMerge, Plug,
  FileText, Image, Video, Music,
  type LucideIcon
} from 'lucide-react';

interface SidebarProps {
  active: string;
  onSelect: (label: string) => void;
}

const NAV_GROUPS: { label: string; items: { label: string; Icon: LucideIcon }[] }[] = [
  {
    label: 'Discover',
    items: [
      { label: 'Trending Papers',   Icon: Flame },
      { label: 'Latest Papers',     Icon: Clock3 },
      { label: 'Most GitHub Stars', Icon: Star },
    ],
  },
  {
    label: 'Tasks',
    items: [
      { label: 'Agents',            Icon: Bot },
      { label: 'Reasoning',         Icon: Brain },
      { label: 'Language Modeling', Icon: Languages },
      { label: 'Coding Agents',     Icon: Code2 },
      { label: 'Computer Use',      Icon: Monitor },
      { label: 'World Models',      Icon: Globe2 },
      { label: 'Robotics',          Icon: Cpu },
    ],
  },
  {
    label: 'Methods',
    items: [
      { label: 'Transformer',      Icon: Zap },
      { label: 'Chain of Thought', Icon: Link2 },
      { label: 'ReAct',            Icon: ScanSearch },
      { label: 'LoRA',             Icon: Layers },
      { label: 'RLHF',             Icon: BarChart2 },
      { label: 'DPO',              Icon: GitMerge },
      { label: 'MCP',              Icon: Plug },
    ],
  },
  {
    label: 'Generation',
    items: [
      { label: 'Text Generation',  Icon: FileText },
      { label: 'Image Generation', Icon: Image },
      { label: 'Video Generation', Icon: Video },
      { label: 'Audio Generation', Icon: Music },
    ],
  },
];

export default function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <aside
      style={{
        width: '200px',
        flexShrink: 0,
        height: '100%',
        overflowY: 'auto',
        overflowX: 'hidden',
        borderRight: '1px solid #EBEBF0',
        background: '#fff',
        scrollbarWidth: 'thin',
        scrollbarColor: '#E0E0E8 transparent',
      }}
    >
      <nav style={{ padding: '16px 6px 20px' }}>
        {NAV_GROUPS.map((group, gi) => (
          <div key={group.label}>
            {gi > 0 && (
              <div style={{ height: '1px', background: '#EBEBF0', margin: '4px 6px 3px' }} />
            )}
            <p style={{
              fontSize: '9px',
              fontWeight: 700,
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: '#9496A8',
              padding: '4px 8px 2px',
              margin: 0,
            }}>
              {group.label}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0px' }}>
              {group.items.map(({ label, Icon }) => {
                const isActive = label === active;
                return (
                  <button
                    key={label}
                    onClick={() => onSelect(label)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '7px',
                      width: '100%',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '11.5px',
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? '#1C1B3A' : '#5C5F70',
                      background: isActive ? '#F0EEFF' : 'transparent',
                      textAlign: 'left',
                      transition: 'background 0.12s, color 0.12s, transform 0.12s',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        const el = e.currentTarget;
                        el.style.background = '#F6F6FA';
                        el.style.color = '#1C1B3A';
                        el.style.transform = 'translateX(2px)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        const el = e.currentTarget;
                        el.style.background = 'transparent';
                        el.style.color = '#5C5F70';
                        el.style.transform = 'translateX(0)';
                      }
                    }}
                  >
                    <Icon
                      size={13}
                      strokeWidth={isActive ? 2.2 : 1.7}
                      style={{ color: isActive ? '#6C3EF4' : '#9496A8', flexShrink: 0 }}
                    />
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {label}
                    </span>
                    {isActive && (
                      <span style={{
                        width: '5px', height: '5px', borderRadius: '50%',
                        background: '#6C3EF4', flexShrink: 0,
                      }} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
