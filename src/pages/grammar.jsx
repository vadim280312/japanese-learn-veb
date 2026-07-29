import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { grammarPoints } from '../data/grammar'
import { BookMarked, CheckCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'

export default function Grammar() {
  const { grammarLearned, learnGrammar, addXP } = useApp()
  const [expanded, setExpanded] = useState({})
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? grammarPoints : grammarPoints.filter(g => g.level === filter)

  const toggleExpand = (id) => {
    setExpanded(e => ({ ...e, [id]: !e[id] }))
  }

  const handleLearn = (id) => {
    if (!grammarLearned.includes(id)) {
      learnGrammar(id)
      addXP(20)
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Грамматика</h1>
        <p className="page-subtitle">Ключевые грамматические конструкции с примерами</p>
      </div>

      <div className="tabs">
        <button className={`tab ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Все</button>
        <button className={`tab ${filter === 'N5' ? 'active' : ''}`} onClick={() => setFilter('N5')}>N5</button>
        <button className={`tab ${filter === 'N4' ? 'active' : ''}`} onClick={() => setFilter('N4')}>N4</button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.map(g => (
          <div key={g.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div
              onClick={() => toggleExpand(g.id)}
              style={{
                padding: '18px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                background: expanded[g.id] ? 'var(--surface-2)' : 'var(--surface)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span className={`badge badge-${g.level.toLowerCase()}`}>{g.level}</span>
                <div>
                  <div className="jp" style={{ fontSize: '1.2rem', fontWeight: 500 }}>{g.pattern}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 2 }}>{g.meaning}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {grammarLearned.includes(g.id) && <CheckCircle size={20} style={{ color: 'var(--success)' }} />}
                {expanded[g.id] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>

            {expanded[g.id] && (
              <div style={{ padding: '18px 20px', borderTop: '1px solid var(--border)' }}>
                <div style={{ marginBottom: 16 }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>Объяснение</h4>
                  <p style={{ lineHeight: 1.7 }}>{g.explanation}</p>
                </div>

                <div style={{ marginBottom: 16 }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 1 }}>Примеры</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {g.examples.map((ex, i) => (
                      <div key={i} style={{ padding: '14px 16px', background: 'var(--surface-2)', borderRadius: 10 }}>
                        <div className="jp" style={{ fontSize: '1.1rem', fontWeight: 500, marginBottom: 4 }}>{ex.jp}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 2 }}>{ex.romaji}</div>
                        <div style={{ color: 'var(--text)' }}>{ex.ru}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {!grammarLearned.includes(g.id) && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleLearn(g.id)}>
                    <CheckCircle size={14} /> Отметить как изученное (+20 XP)
                  </button>
                )}

                {g.related.length > 0 && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
                    <h4 style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 8 }}>Связанные темы:</h4>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {g.related.map(rid => {
                        const related = grammarPoints.find(gp => gp.id === rid)
                        return related ? (
                          <button key={rid} className="btn btn-sm btn-secondary">
                            <ArrowRight size={12} /> {related.pattern}
                          </button>
                        ) : null
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}