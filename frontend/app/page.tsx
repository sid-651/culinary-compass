'use client';

import { useState, useEffect } from 'react';
import { getRecipes, updateRecipe, deleteRecipe } from '@/lib/api';
import RecipeModal from '@/components/RecipeModal';

type Recipe = {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
};

const STATUS_STYLES: Record<string, { label: string; color: string; bg: string }> = {
  PENDING:     { label: '⏳ Pending',     color: '#e8a030', bg: 'rgba(232,160,48,0.12)'  },
  IN_PROGRESS: { label: '🔥 In Progress', color: '#5b9bd5', bg: 'rgba(91,155,213,0.12)'  },
  COMPLETED:   { label: '✅ Completed',   color: '#5cb88a', bg: 'rgba(92,184,138,0.12)'  },
};

const PRIORITY_STYLES: Record<string, { color: string; emoji: string }> = {
  LOW:    { color: '#7a6a52', emoji: '🟢' },
  MEDIUM: { color: '#e8a030', emoji: '🟡' },
  HIGH:   { color: '#d96060', emoji: '🔴' },
};

export default function Dashboard() {
  const [recipes,   setRecipes]   = useState<Recipe[]>([]);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editItem,  setEditItem]  = useState<Recipe | null>(null);
  const [filter,    setFilter]    = useState('ALL');

  useEffect(() => { fetchData(); }, []);

  async function fetchData() {
    try {
      setLoading(true);
      const data = await getRecipes();
      setRecipes(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(id: string, status: string) {
    await updateRecipe(id, { status });
    setRecipes(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this recipe?')) return;
    await deleteRecipe(id);
    setRecipes(prev => prev.filter(r => r.id !== id));
  }

  const filtered = recipes.filter(r => filter === 'ALL' || r.status === filter);

  if (loading) return (
    <div style={{ background: '#0d0b08', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c8902a', fontFamily: 'Georgia, serif', fontSize: 20 }}>
      🍽 Loading recipes...
    </div>
  );

  if (error) return (
    <div style={{ background: '#0d0b08', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d96060', fontFamily: 'sans-serif' }}>
      ⚠️ {error}
    </div>
  );

  return (
    <main style={{ background: '#0d0b08', minHeight: '100vh', color: '#f5ede0', fontFamily: 'sans-serif' }}>

      {/* TOP BAR */}
      <header style={{ background: 'rgba(13,11,8,0.98)', borderBottom: '1px solid rgba(255,220,140,0.1)', padding: '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg, #c8902a, #7a5018)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, boxShadow: '0 0 20px rgba(200,144,42,0.3)' }}>
            🍽
          </div>
          <div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 700, color: '#f5ede0', lineHeight: 1.1 }}>
              Culinary <span style={{ color: '#c8902a' }}>Compass</span>
            </div>
            <div style={{ fontSize: 10, color: '#7a6a52', letterSpacing: 2, textTransform: 'uppercase', marginTop: 2 }}>
              Recipe Manager
            </div>
          </div>
        </div>
        <button
          onClick={() => { setEditItem(null); setShowModal(true); }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg, #c8902a, #9a6a18)', border: 'none', borderRadius: 10, padding: '11px 22px', color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', boxShadow: '0 4px 20px rgba(200,144,42,0.35)' }}
        >
          ＋ New Recipe
        </button>
      </header>

      <div style={{ padding: '32px 40px' }}>

        {/* STAT CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
          {[
            { key: 'PENDING',     icon: '⏳', label: 'Pending',     color: '#e8a030' },
            { key: 'IN_PROGRESS', icon: '🔥', label: 'In Progress', color: '#5b9bd5' },
            { key: 'COMPLETED',   icon: '✅', label: 'Completed',   color: '#5cb88a' },
          ].map(s => (
            <div key={s.key}
              onClick={() => setFilter(filter === s.key ? 'ALL' : s.key)}
              style={{
                background: filter === s.key ? `rgba(${s.key==='PENDING'?'232,160,48':s.key==='IN_PROGRESS'?'91,155,213':'92,184,138'},0.12)` : 'rgba(255,255,255,0.03)',
                border: `1px solid ${filter === s.key ? s.color : 'rgba(255,220,140,0.08)'}`,
                borderRadius: 16, padding: '20px 24px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 16, transition: 'all 0.2s'
              }}
            >
              <div style={{ fontSize: 28 }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: 34, fontWeight: 700, color: s.color, fontFamily: 'Georgia, serif', lineHeight: 1 }}>
                  {recipes.filter(r => r.status === s.key).length}
                </div>
                <div style={{ fontSize: 11, color: '#7a6a52', letterSpacing: 1.5, textTransform: 'uppercase', marginTop: 4 }}>
                  {s.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FILTER BUTTONS */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
          {[
            { key: 'ALL',         label: '🍽 All'         },
            { key: 'PENDING',     label: '⏳ Pending'     },
            { key: 'IN_PROGRESS', label: '🔥 In Progress' },
            { key: 'COMPLETED',   label: '✅ Completed'   },
          ].map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              style={{
                background: filter === f.key ? 'rgba(200,144,42,0.15)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${filter === f.key ? '#c8902a' : 'rgba(255,220,140,0.1)'}`,
                borderRadius: 10, padding: '10px 18px',
                color: filter === f.key ? '#c8902a' : '#7a6a52',
                fontFamily: 'inherit', fontSize: 13, cursor: 'pointer', transition: 'all 0.15s'
              }}>
              {f.label}
            </button>
          ))}
        </div>

        {/* TABLE */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,220,140,0.08)', borderRadius: 18, overflow: 'hidden' }}>

          {/* Table Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr', padding: '14px 24px', borderBottom: '1px solid rgba(255,220,140,0.08)', background: 'rgba(255,220,140,0.03)' }}>
            {['Title', 'Status', 'Priority', 'Actions'].map(h => (
              <div key={h} style={{ fontSize: 10.5, letterSpacing: 1.8, textTransform: 'uppercase', color: '#7a6a52', fontWeight: 500 }}>{h}</div>
            ))}
          </div>

          {/* Rows */}
          {filtered.length === 0 ? (
            <div style={{ padding: '60px 24px', textAlign: 'center', color: '#7a6a52', fontFamily: 'Georgia, serif', fontSize: 18, fontStyle: 'italic' }}>
              No recipes found — add one above 🍳
            </div>
          ) : filtered.map((recipe, idx) => {
            const s = STATUS_STYLES[recipe.status] || STATUS_STYLES['PENDING'];
            const p = PRIORITY_STYLES[recipe.priority] || PRIORITY_STYLES['MEDIUM'];
            return (
              <div key={recipe.id}
                style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr', padding: '18px 24px', borderBottom: idx < filtered.length - 1 ? '1px solid rgba(255,220,140,0.05)' : 'none', alignItems: 'center', transition: 'background 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,220,140,0.03)')}
                onMouseLeave={e => (e.currentTarget.style.background = '')}
              >
                {/* Title */}
                <div style={{ fontWeight: 600, fontSize: 14, color: '#f5ede0' }}>
                  🍴 {recipe.title}
                </div>

                {/* Status Dropdown */}
                <select
                  title="status"
                  value={recipe.status}
                  onChange={e => handleStatusChange(recipe.id, e.target.value)}
                  style={{ background: s.bg, border: `1px solid ${s.color}40`, borderRadius: 8, padding: '6px 10px', color: s.color, fontSize: 12, cursor: 'pointer', outline: 'none', fontFamily: 'inherit' }}
                >
                  <option value="PENDING">⏳ Pending</option>
                  <option value="IN_PROGRESS">🔥 In Progress</option>
                  <option value="COMPLETED">✅ Completed</option>
                </select>

                {/* Priority */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, color: p.color }}>
                    {p.emoji} {recipe.priority}
                  </span>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    onClick={() => { setEditItem(recipe); setShowModal(true); }}
                    style={{ background: 'rgba(91,155,213,0.12)', border: '1px solid rgba(91,155,213,0.25)', borderRadius: 7, padding: '7px 12px', color: '#5b9bd5', cursor: 'pointer', fontSize: 13, fontFamily: 'inherit' }}
                  >✎ Edit</button>
                  <button
                    onClick={() => handleDelete(recipe.id)}
                    style={{ background: 'rgba(217,96,96,0.1)', border: '1px solid rgba(217,96,96,0.2)', borderRadius: 7, padding: '7px 12px', color: '#d96060', cursor: 'pointer', fontSize: 13, fontFamily: 'inherit' }}
                  >🗑 Delete</button>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 14, textAlign: 'right', fontSize: 12, color: '#7a6a52' }}>
          {filtered.length} of {recipes.length} recipes
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <RecipeModal
          item={editItem}
          onClose={() => setShowModal(false)}
          onSave={fetchData}
        />
      )}
    </main>
  );
}