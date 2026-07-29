import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { vocabulary } from '../data/vocabulary'
import { Layers, Plus, Volume2, Star, Brain } from 'lucide-react'

function speak(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ja-JP'
    utterance.rate = 0.8
    window.speechSynthesis.speak(utterance)
  }
}

const qualityLabels = [
  { label: 'Снова', color: '#ef4444', quality: 1 },
  { label: 'Сложно', color: '#f59e0b', quality: 2 },
  { label: 'Хорошо', color: '#22c55e', quality: 3 },
  { label: 'Легко', color: '#0ea5e9', quality: 4 },
]

export default function Flashcards() {
  const { flashcards, dueFlashcards, addFlashcard, updateFlashcard, addXP } = useApp()
  const [flipped, setFlipped] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [mode, setMode] = useState('study')
  const [newFront, setNewFront] = useState('')
  const [newBack, setNewBack] = useState('')

  const cardsToStudy = dueFlashcards.length > 0 ? dueFlashcards : flashcards.slice(0, 10)
  const currentCard = cardsToStudy[currentIndex]

  const handleRate = (quality) => {
    if (!currentCard) return
    updateFlashcard(currentCard.front, quality)
    addXP(quality >= 3 ? 10 : 5)
    setFlipped(false)
    if (currentIndex + 1 < cardsToStudy.length) {
      setCurrentIndex(i => i + 1)
    } else {
      setCurrentIndex(0)
    }
  }

  const handleAdd = () => {
    if (!newFront.trim() || !newBack.trim()) return
    addFlashcard({ front: newFront.trim(), back: newBack.trim() })
    setNewFront('')
    setNewBack('')
    addXP(5)
  }

  const addFromVocab = (word) => {
    addFlashcard({ front: word.jp, back: `${word.ru} (${word.romaji})` })
    addXP(5)
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Карточки</h1>
        <p className="page-subtitle">Интервальное повторение для лучшего запоминания</p>
      </div>

      <div className="tabs">
        <button className={`tab ${mode === 'study' ? 'active' : ''}`} onClick={() => setMode('study')}>
          <Brain size={16} /> Повторение ({dueFlashcards.length})
        </button>
        <button className={`tab ${mode === 'browse' ? 'active' : ''}`} onClick={() => setMode('browse')}>
          <Layers size={16} /> Мои карточки ({flashcards.length})
        </button>
        <button className={`tab ${mode === 'add' ? 'active' : ''}`} onClick={() => setMode('add')}>
          <Plus size={16} /> Добавить
        </button>
      </div>

      {mode === 'study' && (
        <>
          {cardsToStudy.length === 0 ? (
            <div className="empty-state">
              <Layers size={64} />
              <h3 style={{ marginBottom: 8 }}>Нет карточек для повторения</h3>
              <p>Добавьте карточки из словаря или создайте свои</p>
            </div>
          ) : (
            <>
              <div style={{ textAlign: 'center', marginBottom: 16, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                Карточка {currentIndex + 1} из {cardsToStudy.length}
              </div>

              <div className="flashcard" onClick={() => setFlipped(!flipped)} style={{ maxWidth: 500, margin: '0 auto 24px' }}>
                <div className={`flashcard-inner ${flipped ? 'flipped' : ''}`}>
                  <div className="flashcard-front">
                    <div className="jp" style={{ fontSize: '2.5rem', fontWeight: 500, marginBottom: 12 }}>{currentCard.front}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Нажмите, чтобы перевернуть</div>
                    <button className="audio-btn" style={{ marginTop: 16 }} onClick={(e) => { e.stopPropagation(); speak(currentCard.front) }}>
                      <Volume2 size={18} />
                    </button>
                  </div>
                  <div className="flashcard-back">
                    <div style={{ fontSize: '1.3rem', fontWeight: 500, marginBottom: 8 }}>{currentCard.back}</div>
                    {currentCard.interval && (
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Интервал: {currentCard.interval} дн. | Повторений: {currentCard.repetitions}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {flipped && (
                <div style={{ maxWidth: 500, margin: '0 auto' }}>
                  <p style={{ textAlign: 'center', marginBottom: 12, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Насколько хорошо вы помнили?
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                    {qualityLabels.map(q => (
                      <button key={q.quality} className="btn btn-sm" style={{ background: q.color, color: 'white' }} onClick={() => handleRate(q.quality)}>
                        {q.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}

      {mode === 'browse' && (
        <div className="grid grid-2">
          {flashcards.map((card, i) => (
            <div key={i} className="card">
              <div className="jp" style={{ fontSize: '1.5rem', marginBottom: 8 }}>{card.front}</div>
              <div style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>{card.back}</div>
              <div style={{ display: 'flex', gap: 8, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span>Интервал: {card.interval || 1}д</span>
                <span>Повторений: {card.repetitions || 0}</span>
              </div>
            </div>
          ))}
          {flashcards.length === 0 && (
            <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
              <Layers size={64} />
              <p>У вас пока нет карточек</p>
            </div>
          )}
        </div>
      )}

      {mode === 'add' && (
        <div className="grid grid-2">
          <div className="card">
            <h3 style={{ marginBottom: 16 }}>Создать свою карточку</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <input className="search-input" placeholder="Японское слово (front)" value={newFront} onChange={e => setNewFront(e.target.value)} />
              <input className="search-input" placeholder="Перевод / значение (back)" value={newBack} onChange={e => setNewBack(e.target.value)} />
              <button className="btn btn-primary" onClick={handleAdd}>
                <Plus size={16} /> Добавить карточку
              </button>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 16 }}>Быстрое добавление из словаря</h3>
            <div style={{ maxHeight: 400, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {vocabulary.slice(0, 20).map((word, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: 'var(--surface-2)', borderRadius: 8 }}>
                  <div>
                    <span className="jp" style={{ fontWeight: 500 }}>{word.jp}</span>
                    <span style={{ color: 'var(--text-secondary)', marginLeft: 8, fontSize: '0.85rem' }}>{word.ru}</span>
                  </div>
                  <button className="btn btn-sm btn-secondary" onClick={() => addFromVocab(word)}>
                    <Plus size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}