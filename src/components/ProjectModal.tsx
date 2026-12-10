import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, X, Github, RotateCcw } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import './ProjectModal.css';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/* 1. SatQuery AI Interactive Telemetry Simulator */
const SatQuerySandbox: React.FC = () => {
  const presets = [
    {
      label: 'Vegetation Canopy (NDVI)',
      region: 'Bengaluru North · 13.115° N, 77.635° E',
      ndvi: '0.78 (Healthy Canopy)',
      ndwi: '0.24',
      insight: 'Green belt coverage increased +4.2% around university corridor over 12 months.',
    },
    {
      label: 'Reservoir Water (NDWI)',
      region: 'Hesaraghatta Basin · 13.149° N, 77.492° E',
      ndvi: '0.31',
      ndwi: '0.69 (Active Surface Water)',
      insight: 'Post-monsoon surface water boundary expanded by 1.8 sq km across northern bank.',
    },
    {
      label: 'Solar Array Footprint',
      region: 'Pavagada Park · 14.099° N, 77.279° E',
      ndvi: '0.14',
      ndwi: '0.06',
      insight: 'High-reflectance photovoltaic grid arrays verified across 98.4% of target tile.',
    },
  ];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = presets[selectedIdx];

  return (
    <div className="sandbox-box">
      <span className="sandbox-label">Interactive Satellite Query Sandbox</span>
      <div className="sandbox-controls">
        {presets.map((p, idx) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            className={`sandbox-mini-btn ${selectedIdx === idx ? 'is-active' : ''}`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="sandbox-readout tabular-nums">
        <div>Target Tile: {current.region}</div>
        <div>Spectral Readout: NDVI {current.ndvi} · NDWI {current.ndwi}</div>
        <div className="text-emerald-400 mt-1.5">Insight: {current.insight}</div>
      </div>
    </div>
  );
};

/* 2. 2D Graphics Editor in C — Live Primitive Canvas */
interface ShapeCmd {
  tool: 'line' | 'circle' | 'rect';
  color: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

const GraphicsEditorSandbox: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [tool, setTool] = useState<'line' | 'circle' | 'rect'>('line');
  const [color, setColor] = useState<string>('#22d3ee');
  const [shapes, setShapes] = useState<ShapeCmd[]>([
    { tool: 'circle', color: '#22d3ee', x0: 110, y0: 105, x1: 158, y1: 105 },
    { tool: 'rect', color: '#a855f7', x0: 195, y0: 62, x1: 295, y1: 148 },
    { tool: 'line', color: '#34d399', x0: 55, y0: 160, x1: 325, y1: 48 },
  ]);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [dragCurrent, setDragCurrent] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(6, 182, 212, 0.09)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 24) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    const drawShape = (s: ShapeCmd) => {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (s.tool === 'line') {
        ctx.moveTo(s.x0, s.y0);
        ctx.lineTo(s.x1, s.y1);
      } else if (s.tool === 'circle') {
        const r = Math.hypot(s.x1 - s.x0, s.y1 - s.y0);
        ctx.arc(s.x0, s.y0, r, 0, Math.PI * 2);
      } else {
        ctx.rect(s.x0, s.y0, s.x1 - s.x0, s.y1 - s.y0);
      }
      ctx.stroke();
    };

    shapes.forEach(drawShape);
    if (dragStart && dragCurrent) {
      drawShape({
        tool,
        color,
        x0: dragStart.x,
        y0: dragStart.y,
        x1: dragCurrent.x,
        y1: dragCurrent.y,
      });
    }
  }, [shapes, dragStart, dragCurrent, tool, color]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = e.currentTarget.width / rect.width;
    const scaleY = e.currentTarget.height / rect.height;
    return {
      x: Math.round((e.clientX - rect.left) * scaleX),
      y: Math.round((e.clientY - rect.top) * scaleY),
    };
  };

  return (
    <div className="sandbox-box">
      <span className="sandbox-label">Interactive 2D Raster Primitive Canvas (Click &amp; Drag)</span>
      <div className="sandbox-controls">
        {(['line', 'circle', 'rect'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTool(t)}
            className={`sandbox-mini-btn ${tool === t ? 'is-active' : ''}`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
        {[
          { label: 'Cyan', hex: '#22d3ee' },
          { label: 'Violet', hex: '#a855f7' },
          { label: 'Emerald', hex: '#34d399' },
        ].map((c) => (
          <button
            key={c.hex}
            type="button"
            onClick={() => setColor(c.hex)}
            className={`sandbox-mini-btn ${color === c.hex ? 'is-active' : ''}`}
          >
            {c.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShapes((prev) => prev.slice(0, -1))}
          className="sandbox-mini-btn"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={() => setShapes([])}
          className="sandbox-mini-btn inline-flex items-center gap-1"
        >
          <RotateCcw size={12} aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={420}
        height={210}
        className="sandbox-canvas"
        onPointerDown={(e) => {
          const pt = getCoords(e);
          setDragStart(pt);
          setDragCurrent(pt);
        }}
        onPointerMove={(e) => {
          if (!dragStart) return;
          setDragCurrent(getCoords(e));
        }}
        onPointerUp={() => {
          if (dragStart && dragCurrent) {
            setShapes((prev) => [
              ...prev,
              {
                tool,
                color,
                x0: dragStart.x,
                y0: dragStart.y,
                x1: dragCurrent.x,
                y1: dragCurrent.y,
              },
            ]);
          }
          setDragStart(null);
          setDragCurrent(null);
        }}
      />
    </div>
  );
};

/* 3. Digital Wallet — Atomic Ledger Simulator */
const DigitalWalletSandbox: React.FC = () => {
  const [balance, setBalance] = useState(24500);
  const [amount, setAmount] = useState(1250);
  const [recipient, setRecipient] = useState('Campus Bookstore');
  const [ledger, setLedger] = useState([
    { id: 'TX-904', to: 'Cloud Compute Credits', amt: -850, status: 'Committed' },
    { id: 'TX-903', to: 'Hackathon Stipend', amt: 5000, status: 'Committed' },
  ]);

  const handleTransfer = () => {
    if (amount <= 0 || amount > balance) return;
    setBalance((b) => b - amount);
    setLedger((prev) => [
      {
        id: `TX-${905 + prev.length}`,
        to: recipient,
        amt: -amount,
        status: 'Committed',
      },
      ...prev.slice(0, 3),
    ]);
  };

  return (
    <div className="sandbox-box">
      <span className="sandbox-label">Atomic SQL Wallet Ledger Simulator</span>
      <div className="sandbox-readout tabular-nums flex items-center justify-between">
        <span>Available Balance</span>
        <strong className="text-emerald-400 text-base">
          ₹{balance.toLocaleString('en-IN')}
        </strong>
      </div>
      <div className="sandbox-controls">
        {['Campus Bookstore', 'Peer Split · Aarav', 'Metro Transit Pass'].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRecipient(r)}
            className={`sandbox-mini-btn ${recipient === r ? 'is-active' : ''}`}
          >
            {r}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={100}
          max={balance}
          step={50}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          aria-label="Transfer amount in INR"
          className="flex-1 bg-[#05070e] border border-cyan-500/35 rounded px-2.5 py-1.5 text-slate-50 font-mono-code text-xs"
        />
        <button
          type="button"
          onClick={handleTransfer}
          className="btn-cyber-primary text-xs py-2 px-3.5"
        >
          Send Instant Transfer
        </button>
      </div>
      <div className="sandbox-readout tabular-nums">
        {ledger.map((row) => (
          <div key={row.id} className="flex items-center justify-between py-0.5">
            <span>{row.id} · {row.to}</span>
            <span className={row.amt < 0 ? 'text-slate-50' : 'text-emerald-400'}>
              {row.amt < 0 ? `-₹${Math.abs(row.amt)}` : `+₹${row.amt}`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 4. Concert Ticket Booking — Arena Tier Calculator */
const ConcertBookingSandbox: React.FC = () => {
  const tiers = [
    { id: 'vip', name: 'VIP Front Pit', price: 4500, perks: 'Stage-Front Access + Express Entry' },
    { id: 'golden', name: 'Golden Circle', price: 2800, perks: 'Central Acoustic Zone' },
    { id: 'grand', name: 'Elevated Grandstand', price: 1400, perks: 'Reserved Panoramic Seating' },
  ];
  const [tierId, setTierId] = useState('golden');
  const [qty, setQty] = useState(2);
  const [booked, setBooked] = useState(false);

  const selectedTier = tiers.find((t) => t.id === tierId) || tiers[0];
  const total = selectedTier.price * qty;

  return (
    <div className="sandbox-box">
      <span className="sandbox-label">Live Arena Seat Tier &amp; Pass Preview</span>
      <div className="sandbox-controls">
        {tiers.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTierId(t.id);
              setBooked(false);
            }}
            className={`sandbox-mini-btn ${tierId === t.id ? 'is-active' : ''}`}
          >
            {t.name} (₹{t.price})
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="sandbox-controls">
          <span className="font-mono-code text-xs text-slate-400">Tickets:</span>
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                setQty(n);
                setBooked(false);
              }}
              className={`sandbox-mini-btn ${qty === n ? 'is-active' : ''}`}
            >
              0{n}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setBooked(true)}
          className="btn-cyber-primary text-xs py-1.5 px-3.5"
        >
          {booked ? 'Pass Issued' : 'Generate Pass'}
        </button>
      </div>
      <div className="sandbox-readout tabular-nums">
        <div>Zone: {selectedTier.name} · {selectedTier.perks}</div>
        <div>Total Fare ({qty}x): ₹{total.toLocaleString('en-IN')}</div>
        {booked && (
          <div className="text-cyan-400 mt-1.5">
            Digital Pass Ready · Gate B2 · Seat Block {tierId.toUpperCase()}-0{qty}
          </div>
        )}
      </div>
    </div>
  );
};

/* 5. SkillExtractor — Live Deployment Preview */
const SkillExtractorSandbox: React.FC = () => {
  const sampleSkills = [
    { group: 'Frontend & UI', items: ['React.js', 'TypeScript', 'Tailwind CSS'] },
    { group: '3D & Rendering', items: ['Three.js', 'WebGL Canvas'] },
    { group: 'Tooling & Hosting', items: ['Vite', 'Vercel'] },
  ];
  const [activeGroup, setActiveGroup] = useState(0);

  return (
    <div className="sandbox-box">
      <span className="sandbox-label">SkillExtractor Live Web Overview</span>
      <div className="sandbox-controls">
        {sampleSkills.map((g, idx) => (
          <button
            key={g.group}
            type="button"
            onClick={() => setActiveGroup(idx)}
            className={`sandbox-mini-btn ${activeGroup === idx ? 'is-active' : ''}`}
          >
            {g.group}
          </button>
        ))}
      </div>
      <div className="sandbox-readout">
        <div>Active Stack Group: {sampleSkills[activeGroup].group}</div>
        <div className="text-cyan-400 mt-1">
          Technologies: {sampleSkills[activeGroup].items.join(' · ')}
        </div>
        <div className="text-emerald-400 mt-2">
          Live Deployment: https://skillextractor-two.vercel.app/
        </div>
      </div>
    </div>
  );
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [showRepoNotice, setShowRepoNotice] = useState(false);

  useEffect(() => {
    setShowRepoNotice(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog animate-reveal">
        <div className="modal-top-bar">
          <div>
            <span className="section-index mb-1.5">
              {project.index}. {project.categoryLabel}
            </span>
            <h2 id="modal-project-title" className="section-heading text-2xl mb-1">
              {project.title}
            </h2>
            <p className="font-mono-code text-xs text-purple-200 m-0">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-content-grid">
          {/* Interactive Live Sandbox */}
          <div>
            {project.id === 'satquery-ai' && <SatQuerySandbox />}
            {project.id === 'graphics-editor-c' && <GraphicsEditorSandbox />}
            {project.id === 'digital-wallet' && <DigitalWalletSandbox />}
            {project.id === 'concert-booking' && <ConcertBookingSandbox />}
            {project.id === 'skill-extractor' && <SkillExtractorSandbox />}
          </div>

          {/* System Architecture & Highlights */}
          <div>
            <h3 className="modal-arch-heading">System Architecture</h3>
            <p className="modal-arch-copy">{project.architectureOverview}</p>

            <h3 className="modal-arch-heading">Key Engineering Highlights</h3>
            <ul className="modal-highlights-list">
              {project.highlights.map((item, idx) => (
                <li key={item} className="modal-highlight-item">
                  <span className="font-mono-code text-cyan-400 text-xs">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="modal-metrics-row">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-display tabular-nums text-sm font-semibold text-slate-50">
                    {m.value}
                  </div>
                  <div className="font-mono-code text-xs text-slate-400">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-primary"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
              {project.repoPlaceholder ? (
                <button
                  type="button"
                  onClick={() => setShowRepoNotice((prev) => !prev)}
                  className="btn-cyber-ghost"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>GitHub Repository</span>
                </button>
              ) : (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-ghost"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>View on GitHub</span>
                </a>
              )}
            </div>
            {project.repoPlaceholder && showRepoNotice && (
              <p className="font-mono-code text-xs text-purple-300 mt-3" role="status">
                Repository URL placeholder — GitHub link will be updated once published.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
