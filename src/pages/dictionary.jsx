import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { vocabulary } from '../data/vocabulary'
import { Search, Heart, Volume2, Filter, BookOpen } from 'lucide-react'

function speak(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ja-JP'
    utterance.rate = 0.8
    window.speechSynthesis.speak(utterance)
  }
}

const categories = ['все', ...new Set(vocabulary.map(v => v.category))]

export default function Dictionary() {
  const { favorites, toggleFavorite, addFlashcard, addXP } = useApp()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('все')
  const [showFavorites, setShowFavorites] = useState(false)

  const filtered = (showFavorites ? favorites : vocabulary).filter(word => {
    const matchQuery =
      word.jp.includes(query) ||
      word.ru.toLowerCase().includes(query.toLowerCase()) ||
      word.romaji.toLowerCase().includes(query.toLowerCase())
    const matchCategory = category === 'все' || word.category === category
    return matchQuery && matchCategory
  })

  const isFav = (word) => favorites.some(f => f.jp === word.jp)

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Словарь</h1>
        <p className="page-subtitle">{vocabulary.length}+ слов с произношением и избранным</p>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input
              className="search-input"
              style={{ paddingLeft: 42 }}
              placeholder="Поиск по японскому, русскому или ромадзи..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
          <button className={`btn btn-sm ${showFavorites ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setShowFavorites(!showFavorites)}>
            <Heart size={14} /> {showFavorites ? 'Все слова' : `Избранное (${favorites.length})`}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <Filter size={16} style={{ color: 'var(--text-secondary)', marginTop: 6 }} />
          {categories.map(cat => (
            <button key={cat} className={`btn btn-sm ${category === cat ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {filtered.map((word, i) => (
          <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: 1 }}>
              <div>
                <div className="jp" style={{ fontSize: '1.4rem', fontWeight: 500 }}>{word.jp}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{word.romaji}</div>
              </div>
              <div style={{ width: 1, height: 36, background: 'var(--border)' }} />
              <div>
                <div style={{ fontWeight: 500 }}>{word.ru}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                  <span className="badge" style={{ background: 'var(--surface-2)', color: 'var(--text-secondary)' }}>{word.category}</span>
                  <span className={`badge badge-${word.jlpt.toLowerCase()}`}>{word.jlpt}</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button className="audio-btn" onClick={() => speak(word.jp)}>
                <Volume2 size={16} />
              </button>
              <button className={`fav-btn ${isFav(word) ? 'active' : ''}`} onClick={() => toggleFavorite(word)}>
                <Heart size={20} fill={isFav(word) ? 'currentColor' : 'none'} />
              </button>
              <button
                className="btn btn-sm btn-secondary"
                onClick={() => { addFlashcard({ front: word.jp, back: `${word.ru} (${word.romaji})` }); addXP(5) }}
                title="Добавить в карточки"
              >
                <BookOpen size={14} />
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-state">
            <Search size={64} />
            <p>Слов не найдено</p>
          </div>
        )}
      </div>
    </div>
  )
}