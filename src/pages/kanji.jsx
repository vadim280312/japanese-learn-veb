import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { kanjiList } from '../data/kanji'
import { PenTool, RotateCcw, CheckCircle, ChevronLeft, ChevronRight, Info, Volume2 } from 'lucide-react'

function speak(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ja-JP'
    utterance.rate = 0.8
    window.speechSynthesis.speak(utterance)
  }
}

export default function Kanji() {
  const { kanjiLearned, learnKanji, addXP } = useApp()
  const [index, setIndex] = useState(0)
  const [showInfo, setShowInfo] = useState(false)
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const kanji = kanjiList[index]

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.strokeStyle = '#e11d48'
    ctx.lineWidth = 4
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }, [index])

  const startDraw = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    const x = (e.clientX || e.touches[0].clientX) - rect.left
    const y = (e.clientY || e.touches[0].clientY) - rect.top
    ctx.beginPath()
    ctx.moveTo(x, y)
    setIsDrawing(true)
  }

  const draw = (e) => {
    if (!isDrawing) return
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    const x = (e.clientX || e.touches[0].clientX) - rect.left
    const y = (e.clientY || e.touches[0].clientY) - rect.top
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDraw = () => {
    setIsDrawing(false)
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.closePath()
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  const handleLearn = () => {
    if (!kanjiLearned.includes(kanji.char)) {
      learnKanji(kanji.char)
      addXP(15)
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Кандзи</h1>
        <p className="page-subtitle">Изучай, пиши и запоминай иероглифы</p>
      </div>

      <div className="grid grid-2">
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0}>
              <ChevronLeft size={18} />
            </button>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{index + 1} / {kanjiList.length}</span>
            <button className="btn btn-secondary btn-sm" onClick={() => setIndex(i => Math.min(kanjiList.length - 1, i + 1))} disabled={index === kanjiList.length - 1}>
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="jp" style={{ fontSize: '8rem', fontWeight: 300, lineHeight: 1, marginBottom: 16, color: 'var(--text)' }}>
            {kanji.char}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16 }}>
            <button className="audio-btn" onClick={() => speak(kanji.char)}>
              <Volume2 size={16} />
            </button>
            <button className="btn btn-sm btn-secondary" onClick={() => setShowInfo(!showInfo)}>
              <Info size={14} /> {showInfo ? 'Скрыть' : 'Подробнее'}
            </button>
          </div>

          {showInfo && (
            <div style={{ textAlign: 'left', background: 'var(--surface-2)', padding: 16, borderRadius: 12, marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}><strong>Значение:</strong> {kanji.meaning}</div>
              <div style={{ marginBottom: 8 }}><strong>Онъёми:</strong> {kanji.onyomi}</div>
              <div style={{ marginBottom: 8 }}><strong>Кунъёми:</strong> {kanji.kunyomi}</div>
              <div style={{ marginBottom: 8 }}><strong>Черты:</strong> {kanji.strokes}</div>
              <div><strong>Примеры:</strong></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
                {kanji.examples.map((ex, i) => (
                  <span key={i} className="jp" style={{ fontSize: '0.95rem' }}>{ex}</span>
                ))}
              </div>
            </div>
          )}

          <button className={`btn ${kanjiLearned.includes(kanji.char) ? 'btn-success' : 'btn-primary'}`} onClick={handleLearn} disabled={kanjiLearned.includes(kanji.char)}>
            {kanjiLearned.includes(kanji.char) ? <><CheckCircle size={16} /> Изучено</> : <><PenTool size={16} /> Отметить как изученное</>}
          </button>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: '1.1rem' }}>✏️ Практика написания</h3>
            <button className="btn btn-sm btn-secondary" onClick={clearCanvas}>
              <RotateCcw size={14} /> Очистить
            </button>
          </div>
          <canvas
            ref={canvasRef}
            width={320}
            height={320}
            className="kanji-canvas"
            style={{ width: '100%', maxWidth: 320, margin: '0 auto', display: 'block' }}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={stopDraw}
            onMouseLeave={stopDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={stopDraw}
          />
          <p style={{ textAlign: 'center', marginTop: 12, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Рисуй мышью или пальцем, следуя порядку черт
          </p>
        </div>
      </div>

      <div className="section">
        <h2 className="section-title"><PenTool size={22} style={{ color: 'var(--primary)' }} /> Все кандзи</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: 10 }}>
          {kanjiList.map((k, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className="card"
              style={{
                padding: '16px 8px',
                textAlign: 'center',
                cursor: 'pointer',
                border: index === i ? '2px solid var(--primary)' : '1px solid var(--border)',
                background: kanjiLearned.includes(k.char) ? '#f0fdf4' : 'var(--surface)',
              }}
            >
              <div className="jp" style={{ fontSize: '2rem', marginBottom: 4 }}>{k.char}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{k.meaning.split(',')[0]}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}