import {
  Flame, Clock3, Star,
  Bot, Brain, Languages, Code2, Monitor, Globe2, Cpu,
  Zap, Link2, ScanSearch, Layers, BarChart2, GitMerge, Plug,
  FileText, Image, Video, Music,
  Bookmark, List, Settings,
  type LucideIcon
} from 'lucide-react';

interface SidebarProps {
  active: string;
  onSelect: (label: string) => void;
}

interface NavItem {
  label: string;
  Icon: LucideIcon;
}

interface NavGroup {
  label: string;
  items: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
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
      { label: 'Transformer',       Icon: Zap },
      { label: 'Chain of Thought',  Icon: Link2 },
      { label: 'ReAct',             Icon: ScanSearch },
      { label: 'LoRA',              Icon: Layers },
      { label: 'RLHF',              Icon: BarChart2 },
      { label: 'DPO',               Icon: GitMerge },
      { label: 'MCP',               Icon: Plug },
    ],
  },
  {
    label: 'Generation',
    items: [
      { label: 'Text Generation',   Icon: FileText },
      { label: 'Image Generation',  Icon: Image },
      { label: 'Video Generation',  Icon: Video },
      { label: 'Audio Generation',  Icon: Music },
    ],
  },
  {
    label: 'Other',
    items: [
      { label: 'Bookmarks',         Icon: Bookmark },
      { label: 'Lists',             Icon: List },
      { label: 'Settings',          Icon: Settings },
    ],
  },
];

export default function Sidebar({ active, onSelect }: SidebarProps) {
  return (
    <aside
      className="hidden lg:flex flex-col border-r border-[#EBEBF0] bg-white shrink-0"
      style={{
        width: '260px',
        position: 'sticky',
        top: '76px',
        alignSelf: 'flex-start',
        height: 'fit-content',
        minHeight: 0,
      }}
    >
      <nav className="flex flex-col px-2 py-3">
        {NAV_GROUPS.map((group, gi) => (
          <div key={group.label}>
            {/* Divider between sections */}
            {gi > 0 && (
              <div
                style={{
                  height: '1px',
                  background: '#EBEBF0',
                  margin: '6px 8px',
                }}
              />
            )}

            {/* Section heading */}
            <p
              style={{
                fontSize: '9px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#9496A8',
                padding: '4px 10px 4px',
              }}
            >
              {group.label}
            </p>

            {/* Items */}
            <div className="flex flex-col" style={{ gap: '1px' }}>
              {group.items.map(({ label, Icon }) => {
                const isActive = label === active;
                return (
                  <button
                    key={label}
                    onClick={() => onSelect(label)}
                    className="flex w-full items-center text-left transition-colors duration-100"
                    style={{
                      gap: '8px',
                      padding: '5px 8px',
                      borderRadius: '6px',
                      fontSize: '12.5px',
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? '#1C1B3A' : '#5C5F70',
                      background: isActive ? '#F0EEFF' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      minHeight: '30px',
                      lineHeight: 1,
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLButtonElement).style.background = '#F6F6FA';
                        (e.currentTarget as HTMLButtonElement).style.color = '#1C1B3A';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                        (e.currentTarget as HTMLButtonElement).style.color = '#5C5F70';
                      }
                    }}
                  >
                    <Icon
                      size={14}
                      strokeWidth={isActive ? 2.2 : 1.7}
                      style={{ color: isActive ? '#6C3EF4' : '#7B7E93', flexShrink: 0 }}
                    />
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {label}
                    </span>
                    {isActive && (
                      <span
                        style={{
                          width: '5px',
                          height: '5px',
                          borderRadius: '50%',
                          background: '#6C3EF4',
                          flexShrink: 0,
                        }}
                      />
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
