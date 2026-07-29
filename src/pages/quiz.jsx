import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { vocabulary } from '../data/vocabulary'
import { kanjiList } from '../data/kanji'
import { grammarPoints } from '../data/grammar'
import { HelpCircle, CheckCircle, XCircle, ArrowRight, RotateCcw, Trophy, Zap } from 'lucide-react'

const quizTypes = [
  { id: 'vocab-meaning', name: 'Значение слова', desc: 'Выбери правильный перевод', icon: Zap },
  { id: 'vocab-reading', name: 'Чтение слова', desc: 'Выбери правильное чтение', icon: Zap },
  { id: 'kanji-meaning', name: 'Значение кандзи', desc: 'Что означает этот иероглиф?', icon: Trophy },
  { id: 'grammar', name: 'Грамматика', desc: 'Выбери правильную конструкцию', icon: HelpCircle },
]

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

function generateQuestions(type) {
  const questions = []

  if (type === 'vocab-meaning') {
    const words = shuffle(vocabulary).slice(0, 10)
    words.forEach(word => {
      const wrong = shuffle(vocabulary.filter(w => w.ru !== word.ru)).slice(0, 3).map(w => w.ru)
      questions.push({
        q: `Что означает "${word.jp}"?`,
        options: shuffle([word.ru, ...wrong]),
        correct: word.ru,
        hint: word.romaji,
      })
    })
  }

  if (type === 'vocab-reading') {
    const words = shuffle(vocabulary).slice(0, 10)
    words.forEach(word => {
      const wrong = shuffle(vocabulary.filter(w => w.romaji !== word.romaji)).slice(0, 3).map(w => w.romaji)
      questions.push({
        q: `Как читается "${word.jp}"?`,
        options: shuffle([word.romaji, ...wrong]),
        correct: word.romaji,
        hint: word.ru,
      })
    })
  }

  if (type === 'kanji-meaning') {
    const items = shuffle(kanjiList).slice(0, 10)
    items.forEach(k => {
      const wrong = shuffle(kanjiList.filter(x => x.meaning !== k.meaning)).slice(0, 3).map(x => x.meaning.split(',')[0])
      questions.push({
        q: `Что означает кандзи "${k.char}"?`,
        options: shuffle([k.meaning.split(',')[0], ...wrong]),
        correct: k.meaning.split(',')[0],
        hint: `Онъёми: ${k.onyomi}`,
      })
    })
  }

  if (type === 'grammar') {
    const items = shuffle(grammarPoints).slice(0, 10)
    items.forEach(g => {
      const wrong = shuffle(grammarPoints.filter(x => x.meaning !== g.meaning)).slice(0, 3).map(x => x.meaning)
      questions.push({
        q: `Что означает конструкция "${g.pattern}"?`,
        options: shuffle([g.meaning, ...wrong]),
        correct: g.meaning,
        hint: g.level,
      })
    })
  }

  return questions
}

export default function Quiz() {
  const { addXP, completeQuiz } = useApp()
  const [selectedType, setSelectedType] = useState(null)
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [finished, setFinished] = useState(false)

  const startQuiz = (type) => {
    setSelectedType(type)
    setQuestions(generateQuestions(type))
    setCurrent(0)
    setScore(0)
    setSelected(null)
    setShowResult(false)
    setFinished(false)
  }

  const handleAnswer = (opt) => {
    if (showResult) return
    setSelected(opt)
    setShowResult(true)
    if (opt === questions[current].correct) {
      setScore(s => s + 1)
    }
  }

  const next = () => {
    if (current + 1 < questions.length) {
      setCurrent(c => c + 1)
      setSelected(null)
      setShowResult(false)
    } else {
      setFinished(true)
      const xpGain = score * 15 + (score === questions.length ? 50 : 0)
      addXP(xpGain)
      completeQuiz(selectedType, { total: questions.length, correct: score })
    }
  }

  if (!selectedType) {
    return (
      <div className="animate-fade-in">
        <div className="page-header">
          <h1 className="page-title">Тесты</h1>
          <p className="page-subtitle">Проверь свои знания в разных форматах</p>
        </div>
        <div className="grid grid-2">
          {quizTypes.map(qt => (
            <button key={qt.id} className="card card-hover" onClick={() => startQuiz(qt.id)} style={{ textAlign: 'left', border: 'none', cursor: 'pointer', color: 'inherit' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <qt.icon size={22} style={{ color: 'var(--primary)' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{qt.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{qt.desc}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--primary)', fontWeight: 500, fontSize: '0.9rem' }}>
                Начать <ArrowRight size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="animate-fade-in">
        <div className="card" style={{ textAlign: 'center', maxWidth: 500, margin: '40px auto' }}>
          <Trophy size={56} style={{ color: pct >= 80 ? '#f59e0b' : 'var(--text-secondary)', marginBottom: 16 }} />
          <h2 style={{ fontSize: '1.5rem', marginBottom: 8 }}>Тест завершён!</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
            Вы ответили правильно на {score} из {questions.length} ({pct}%)
          </p>
          <div style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--primary)', marginBottom: 24 }}>
            +{score * 15 + (score === questions.length ? 50 : 0)} XP
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => startQuiz(selectedType)}>
              <RotateCcw size={16} /> Пройти ещё раз
            </button>
            <button className="btn btn-secondary" onClick={() => setSelectedType(null)}>
              К тестам
            </button>
          </div>
        </div>
      </div>
    )
  }

  const q = questions[current]

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <button className="btn btn-secondary btn-sm" onClick={() => setSelectedType(null)} style={{ marginBottom: 12 }}>
          ← К тестам
        </button>
        <h1 className="page-title">{quizTypes.find(qt => qt.id === selectedType)?.name}</h1>
        <p className="page-subtitle">Вопрос {current + 1} из {questions.length} · Правильных: {score}</p>
      </div>

      <div className="progress-bar" style={{ marginBottom: 24 }}>
        <div className="progress-fill" style={{ width: `${((current + 1) / questions.length) * 100}%` }} />
      </div>

      <div className="card" style={{ maxWidth: 600, margin: '0 auto' }}>
        <p style={{ fontSize: '1.15rem', fontWeight: 500, marginBottom: 8 }}>{q.q}</p>
        {q.hint && <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 20 }}>Подсказка: {q.hint}</p>}

        <div>
          {q.options.map((opt, idx) => (
            <div
              key={idx}
              className={`quiz-option ${showResult && opt === q.correct ? 'correct' : ''} ${showResult && opt === selected && opt !== q.correct ? 'wrong' : ''}`}
              onClick={() => handleAnswer(opt)}
            >
              <div style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '0.8rem', flexShrink: 0 }}>
                {String.fromCharCode(65 + idx)}
              </div>
              <span>{opt}</span>
              {showResult && opt === q.correct && <CheckCircle size={18} style={{ color: 'var(--success)', marginLeft: 'auto' }} />}
              {showResult && opt === selected && opt !== q.correct && <XCircle size={18} style={{ color: '#ef4444', marginLeft: 'auto' }} />}
            </div>
          ))}
        </div>

        {showResult && (
          <div style={{ marginTop: 20, textAlign: 'center' }}>
            <button className="btn btn-primary" onClick={next}>
              {current + 1 < questions.length ? 'Следующий вопрос' : 'Завершить'} <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}