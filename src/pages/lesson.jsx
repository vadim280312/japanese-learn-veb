import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { lessons, getLessonsByLevel } from '../data/lessons'
import { BookOpen, CheckCircle, Lock, Play } from 'lucide-react'

const levels = ['N5', 'N4', 'N3', 'N2', 'N1']

export default function Lessons() {
  const [activeLevel, setActiveLevel] = useState('N5')
  const { completedLessons } = useApp()

  const levelLessons = getLessonsByLevel(activeLevel)

  const getLevelColor = (l) => {
    const map = { N5: 'badge-n5', N4: 'badge-n4', N3: 'badge-n3', N2: 'badge-n2', N1: 'badge-n1' }
    return map[l] || 'badge-n5'
  }

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Уроки</h1>
        <p className="page-subtitle">Структурированная программа от N5 до N1</p>
      </div>

      <div className="tabs">
        {levels.map(l => (
          <button key={l} className={`tab ${activeLevel === l ? 'active' : ''}`} onClick={() => setActiveLevel(l)}>
            {l}
          </button>
        ))}
      </div>

      {levelLessons.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={64} />
          <p>Уроки для уровня {activeLevel} скоро появятся</p>
        </div>
      ) : (
        <div className="grid grid-2">
          {levelLessons.map((lesson, idx) => {
            const isCompleted = completedLessons.includes(lesson.id)
            const isLocked = idx > 0 && !completedLessons.includes(levelLessons[idx - 1]?.id)

            return (
              <div key={lesson.id} className={`card ${!isLocked ? 'card-hover' : ''}`} style={{ opacity: isLocked ? 0.6 : 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <span className={`badge ${getLevelColor(lesson.level)}`}>{lesson.level}</span>
                  {isCompleted && <CheckCircle size={20} style={{ color: 'var(--success)' }} />}
                  {isLocked && <Lock size={20} style={{ color: 'var(--text-secondary)' }} />}
                </div>
                <h3 className="card-title">{lesson.title}</h3>
                <p className="card-desc">{lesson.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16 }}>
                  {!isLocked ? (
                    <Link to={`/lessons/${lesson.id}`} className="btn btn-primary btn-sm">
                      <Play size={14} />
                      {isCompleted ? 'Повторить' : 'Начать'}
                    </Link>
                  ) : (
                    <button className="btn btn-secondary btn-sm" disabled>
                      <Lock size={14} /> Заблокировано
                    </button>
                  )}
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>+{lesson.xp} XP</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}