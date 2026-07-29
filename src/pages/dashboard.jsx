import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'
import ProgressBar from '../components/ProgressBar'
import {
  BookOpen, Layers, PenTool, BookMarked, Flame, Star, Zap, Trophy, Target, TrendingUp
} from 'lucide-react'

export default function Dashboard() {
  const { xp, level, streak, dailyProgress, dailyGoal, completedLessons, kanjiLearned, grammarLearned, dueFlashcards, quizStats } = useApp()

  const xpForNext = level * 500
  const xpInLevel = xp % 500

  const stats = [
    { label: 'Уроков пройдено', value: completedLessons.length, icon: BookOpen, color: '#e11d48' },
    { label: 'Кандзи изучено', value: kanjiLearned.length, icon: PenTool, color: '#0ea5e9' },
    { label: 'Грамматики', value: grammarLearned.length, icon: BookMarked, color: '#8b5cf6' },
    { label: 'Карточек на повтор', value: dueFlashcards.length, icon: Layers, color: '#f59e0b' },
  ]

  const quickActions = [
    { to: '/lessons', icon: BookOpen, title: 'Продолжить уроки', desc: 'Изучай новый материал' },
    { to: '/flashcards', icon: Layers, title: 'Повторить карточки', desc: `${dueFlashcards.length} на сегодня` },
    { to: '/quiz', icon: Zap, title: 'Пройти тест', desc: 'Проверь свои знания' },
    { to: '/kanji', icon: PenTool, title: 'Практика кандзи', desc: 'Пиши и запоминай' },
  ]

  const accuracy = quizStats.total > 0 ? Math.round((quizStats.correct / quizStats.total) * 100) : 0

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">こんにちは! Добро пожаловать 👋</h1>
        <p className="page-subtitle">Продолжай свой путь к свободному японскому</p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 28 }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div className="level-ring" style={{ margin: '0 auto 12px', '--pct': (xpInLevel / 500) * 100 }}>
            <span>{level}</span>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Уровень</div>
          <ProgressBar value={xpInLevel} max={500} label="" showPercent={false} />
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <Flame size={36} style={{ color: '#f59e0b', margin: '0 auto 8px' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{streak}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Дней подряд 🔥</div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <Star size={36} style={{ color: '#f59e0b', margin: '0 auto 8px' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{xp}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Всего XP</div>
        </div>

        <div className="card" style={{ textAlign: 'center' }}>
          <Trophy size={36} style={{ color: '#8b5cf6', margin: '0 auto 8px' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{accuracy}%</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Точность тестов</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <Target size={22} style={{ color: 'var(--primary)' }} />
          <div>
            <div style={{ fontWeight: 600 }}>Ежедневная цель</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {dailyProgress >= dailyGoal ? '🎉 Цель достигнута!' : `${dailyGoal - dailyProgress} XP осталось`}
            </div>
          </div>
        </div>
        <ProgressBar value={dailyProgress} max={dailyGoal} label="" />
      </div>

      <div className="section">
        <h2 className="section-title"><Zap size={22} style={{ color: 'var(--primary)' }} /> Быстрые действия</h2>
        <div className="grid grid-2">
          {quickActions.map(a => (
            <Link key={a.to} to={a.to} className="card card-hover" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <a.icon size={24} style={{ color: 'var(--primary)' }} />
              </div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: 2 }}>{a.title}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{a.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="section">
        <h2 className="section-title"><TrendingUp size={22} style={{ color: 'var(--primary)' }} /> Прогресс</h2>
        <div className="grid grid-4">
          {stats.map(s => (
            <div key={s.label} className="card" style={{ textAlign: 'center' }}>
              <s.icon size={28} style={{ color: s.color, marginBottom: 8 }} />
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}