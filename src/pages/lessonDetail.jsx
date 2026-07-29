import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { getLessonById } from '../data/lessons'
import { ArrowLeft, Volume2, CheckCircle, Star } from 'lucide-react'

function speak(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ja-JP'
    utterance.rate = 0.8
    window.speechSynthesis.speak(utterance)
  }
}

export default function LessonDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const lesson = getLessonById(id)
  const { completeLesson, addXP, completedLessons } = useApp()
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizScore, setQuizScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [quizFinished, setQuizFinished] = useState(false)

  if (!lesson) return <div className="container page">Урок не найден</div>

  const isCompleted = completedLessons.includes(lesson.id)

  const handleQuizAnswer = (idx) => {
    if (showResult) return
    setSelectedOption(idx)
    setShowResult(true)
    const correct = idx === lesson.quiz[quizIndex].correct
    if (correct) setQuizScore(s => s + 1)
  }

  const nextQuestion = () => {
    if (quizIndex + 1 < lesson.quiz.length) {
      setQuizIndex(i => i + 1)
      setSelectedOption(null)
      setShowResult(false)
    } else {
      setQuizFinished(true)
      const totalXP = lesson.xp + (quizScore === lesson.quiz.length ? 20 : 0)
      if (!isCompleted) {
        completeLesson(lesson.id)
        addXP(totalXP)
      }
    }
  }

  return (
    <div className="animate-fade-in">
      <button onClick={() => navigate('/lessons')} className="btn btn-secondary btn-sm" style={{ marginBottom: 20 }}>
        <ArrowLeft size={16} /> Назад к урокам
      </button>

      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <span className="badge badge-n5">{lesson.level}</span>
          {isCompleted && <CheckCircle size={20} style={{ color: 'var(--success)' }} />}
        </div>
        <h1 className="page-title">{lesson.title}</h1>
        <p className="page-subtitle">{lesson.description}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 32 }}>
        {lesson.content.map((block, i) => {
          if (block.type === 'text') {
            return (
              <div key={i} className="card">
                <p style={{ lineHeight: 1.7, color: 'var(--text-secondary)' }}>{block.text}</p>
              </div>
            )
          }
          if (block.type === 'vocab') {
            return (
              <div key={i} className="card">
                <h3 style={{ marginBottom: 16, fontSize: '1.1rem' }}>📚 Словарь урока</h3>
                <div style={{ display: 'grid', gap: 10 }}>
                  {block.items.map((item, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: 'var(--surface-2)', borderRadius: 8 }}>
                      <div>
                        <div className="jp" style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: 2 }}>{item.jp}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.romaji}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ color: 'var(--text)' }}>{item.ru}</span>
                        <button className="audio-btn" onClick={() => speak(item.jp)}>
                          <Volume2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          }
          if (block.type === 'grammar') {
            return (
              <div key={i} className="card" style={{ borderLeft: '4px solid var(--secondary)' }}>
                <h3 style={{ marginBottom: 8, fontSize: '1.1rem', color: 'var(--secondary)' }}>📖 {block.title}</h3>
                <p style={{ lineHeight: 1.7, color: 'var(--text-secondary)' }}>{block.text}</p>
              </div>
            )
          }
          if (block.type === 'example') {
            return (
              <div key={i} className="card" style={{ background: 'var(--surface-2)', borderStyle: 'dashed' }}>
                <div className="jp" style={{ fontSize: '1.3rem', fontWeight: 500, marginBottom: 6 }}>{block.jp}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 4 }}>{block.romaji}</div>
                <div style={{ color: 'var(--text)' }}>{block.ru}</div>
              </div>
            )
          }
          return null
        })}
      </div>

      {!quizFinished ? (
        <div className="card" style={{ marginBottom: 32 }}>
          <h3 style={{ marginBottom: 16, fontSize: '1.1rem' }}>
            📝 Проверка знаний — Вопрос {quizIndex + 1} из {lesson.quiz.length}
          </h3>
          <p style={{ fontSize: '1.05rem', marginBottom: 20, fontWeight: 500 }}>{lesson.quiz[quizIndex].q}</p>
          <div>
            {lesson.quiz[quizIndex].options.map((opt, idx) => (
              <div
                key={idx}
                className={`quiz-option ${showResult && idx === lesson.quiz[quizIndex].correct ? 'correct' : ''} ${showResult && idx === selectedOption && idx !== lesson.quiz[quizIndex].correct ? 'wrong' : ''}`}
                onClick={() => handleQuizAnswer(idx)}
              >
                <div style={{ width: 28, height: 28, borderRadius: '50%', border: '2px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '0.8rem', flexShrink: 0 }}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="jp">{opt}</span>
              </div>
            ))}
          </div>
          {showResult && (
            <div style={{ marginTop: 16, textAlign: 'center' }}>
              <button className="btn btn-primary" onClick={nextQuestion}>
                {quizIndex + 1 < lesson.quiz.length ? 'Следующий вопрос' : 'Завершить'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', marginBottom: 32, background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)' }}>
          <CheckCircle size={48} style={{ color: 'var(--success)', marginBottom: 12 }} />
          <h3 style={{ fontSize: '1.3rem', marginBottom: 8 }}>Урок завершён! 🎉</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
            Вы ответили правильно на {quizScore} из {lesson.quiz.length} вопросов
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: '1.1rem', fontWeight: 600, color: 'var(--primary)' }}>
            <Star size={20} />
            +{lesson.xp + (quizScore === lesson.quiz.length ? 20 : 0)} XP получено
          </div>
        </div>
      )}
    </div>
  )
}