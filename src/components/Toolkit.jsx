import { useState } from 'react';
import awsLogo from '../logos/AWS Logo.svg';

const GLYPHS = {
  sql: <><ellipse cx="12" cy="6" rx="7" ry="2.6" /><path d="M5 6v6c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12v5.5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V12" /></>,
  ai: <path d="M12 3l1.7 4.7L18.4 9.4l-4.7 1.7L12 15.8l-1.7-4.7-4.7-1.7 4.7-1.7L12 3Zm6 12 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />,
  router: <><circle cx="5" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M7 12h4l6-5M11 12l6 5" /></>,
  chart: <path d="M4 19h16M7 16v-5m5 5V7m5 9v-3" />,
  network: <><circle cx="12" cy="5" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" /><path d="M12 7v4.5m0 0-5.4 5M12 11.5l5.4 5" /></>,
  dsa: <><rect x="3" y="4" width="6" height="5" rx="1" /><rect x="15" y="4" width="6" height="5" rx="1" /><rect x="9" y="15" width="6" height="5" rx="1" /><path d="M6 9v3h12V9m-6 3v3" /></>,
  design: <><circle cx="12" cy="12" r="8" /><path d="M9 14.5c1.5 1.2 4.5 1.2 6 0M9.5 9.5h.01M14.5 9.5h.01" /></>,
  star: <path d="M12 3.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 3.5Z" />,
};

const GROUPS = [
  {
    num: '01',
    track: 'dev',
    span: 4,
    label: 'Languages & Core CS',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'SQL', glyph: 'sql' },
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css' },
      { name: 'DSA', glyph: 'dsa' },
      { name: 'Networking', glyph: 'network' },
    ],
  },
  {
    num: '02',
    track: 'dev',
    span: 4,
    label: 'Frontend & Backend',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express', icon: 'express' },
      { name: 'Flask', icon: 'flask' },
    ],
  },
  {
    num: '03',
    track: 'dev',
    span: 4,
    label: 'Databases & Platforms',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Neon DB', glyph: 'sql' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'MySQL Workbench', glyph: 'sql' },
      { name: 'NoSQL', glyph: 'sql' },
    ],
  },
  {
    num: '04',
    track: 'sec',
    span: 4,
    label: 'Cybersecurity & Labs',
    items: [
      { name: 'Kali Linux', icon: 'kalilinux' },
      { name: 'Wireshark', icon: 'wireshark' },
      { name: 'Burp Suite', icon: 'burpsuite' },
      { name: 'Nmap', glyph: 'network' },
      { name: 'Cisco Packet Tracer', icon: 'cisco' },
      { name: 'TryHackMe', icon: 'tryhackme' },
      { name: 'Hack The Box', icon: 'hackthebox' },
    ],
  },
  {
    num: '05',
    track: 'sec',
    span: 4,
    label: 'Cloud & DevOps',
    items: [
      { name: 'AWS', img: awsLogo },
      { name: 'Google Cloud', icon: 'googlecloud' },
      { name: 'Render', icon: 'render' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
    ],
  },
  {
    num: '06',
    track: 'ai',
    span: 4,
    label: 'Creative & Leadership',
    items: [
      { name: 'Canva', glyph: 'design' },
      { name: 'Product Management', glyph: 'star' },
      { name: 'Entrepreneurship', glyph: 'star' },
      { name: 'Public Speaking', glyph: 'star' },
      { name: 'Teamwork', glyph: 'star' },
      { name: 'Problem-Solving', glyph: 'star' },
    ],
  },
  {
    num: '07',
    track: 'ai',
    span: 12,
    label: 'AI, Models & IDEs',
    items: [
      { name: 'Cursor', icon: 'cursor' },
      { name: 'Gemini', icon: 'googlegemini' },
      { name: 'Claude', icon: 'claude' },
      { name: 'ChatGPT', glyph: 'ai' },
      { name: 'Kimi AI', icon: 'kimi' },
      { name: 'Hermes', glyph: 'ai' },
      { name: 'OpenRouter', glyph: 'router' },
      { name: 'AgentRouter', glyph: 'router' },
      { name: 'Ollama', icon: 'ollama' },
      { name: 'Generative AI', glyph: 'ai' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'Matplotlib', glyph: 'chart' },
    ],
  },
];

const FILTERS = [
  { id: 'all', label: 'All', count: GROUPS.length },
  { id: 'dev', label: 'Development', count: GROUPS.filter((g) => g.track === 'dev').length },
  { id: 'sec', label: 'Security & Cloud', count: GROUPS.filter((g) => g.track === 'sec').length },
  { id: 'ai', label: 'AI & Craft', count: GROUPS.filter((g) => g.track === 'ai').length },
];

function SkillIcon({ item }) {
  if (item.img) {
    return <img className="tk-logo tk-logo--local" src={item.img} alt="" loading="lazy" />;
  }
  if (item.icon) {
    return (
      <img
        className="tk-logo"
        src={`https://cdn.simpleicons.org/${item.icon}/ffffff`}
        alt=""
        loading="lazy"
      />
    );
  }
  return (
    <svg className="tk-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPHS[item.glyph || 'star']}
    </svg>
  );
}

export default function Toolkit() {
  const [active, setActive] = useState('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const visible = active === 'all' ? GROUPS : GROUPS.filter((g) => g.track === active);
  const activeFilter = FILTERS.find((f) => f.id === active);

  const selectFilter = (id) => {
    setActive(id);
    setFilterOpen(false);
  };

  return (
<section id="s4" data-w="4">
  <div className="tk-shell">
    <div className="tk-top">
      <h2>The toolkit</h2>
      <div className="tk-filter-wrap">
        <button
          type="button"
          className={`tk-filter-toggle${filterOpen || active !== 'all' ? ' on' : ''}`}
          aria-expanded={filterOpen}
          aria-label="Filter toolkit categories"
          onClick={() => setFilterOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6h16M7 12h10M10 18h4" />
          </svg>
          {active !== 'all' && <span className="tk-filter-badge">{activeFilter?.label}</span>}
        </button>
        <div className={`tk-tabs${filterOpen ? ' tk-tabs--open' : ''}`} role="tablist" aria-label="Filter toolkit categories">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active === f.id}
              className={active === f.id ? 'on' : ''}
              onClick={() => selectFilter(f.id)}
            >
              <span>{f.label}</span>
              <em>{f.count}</em>
            </button>
          ))}
        </div>
      </div>
    </div>

    <div className={`tk-bento${active !== 'all' ? ' tk-bento--filtered' : ''}`}>
      {visible.map((group) => (
        <article
          className="tk-panel"
          key={group.label}
          style={active === 'all' ? { gridColumn: `span ${group.span}` } : undefined}
        >
          <div className="tk-panel-head">
            <span className="tk-dot" aria-hidden="true" />
            <span className="tk-num">{group.num}</span>
            <h3>{group.label}</h3>
            <span className="tk-count">{group.items.length}</span>
          </div>
          <div className="tk-pills">
            {group.items.map((item) => (
              <span className="tk-pill" key={item.name}>
                <SkillIcon item={item} />
                <span>{item.name}</span>
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </div>
</section>
  );
}
