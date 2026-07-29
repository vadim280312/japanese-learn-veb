import { useApp } from '../context/AppContext'
import { Settings, Moon, Sun, Target, Trash2, AlertTriangle } from 'lucide-react'

export default function SettingsPage() {
  const { darkMode, toggleDarkMode, dailyGoal, setDailyGoal, streak, xp, level, completedLessons, kanjiLearned, grammarLearned, quizStats } = useApp()

  const handleReset = () => {
    if (confirm('Вы уверены? Весь прогресс будет удалён безвозвратно!')) {
      localStorage.removeItem('nihongo_state')
      window.location.reload()
    }
  }

  const accuracy = quizStats.total > 0 ? Math.round((quizStats.correct / quizStats.total) * 100) : 0

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Настройки</h1>
        <p className="page-subtitle">Настрой приложение под себя</p>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3 style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Settings size={20} /> Внешний вид
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontWeight: 500 }}>Тёмная тема</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Переключить цветовую схему</div>
            </div>
            <button className="btn btn-secondary" onClick={toggleDarkMode} style={{ gap: 6 }}>
              {darkMode ? <><Sun size={16} /> Светлая</> : <><Moon size={16} /> Тёмная</>}
            </button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Target size={20} /> Ежедневная цель
          </h3>
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontWeight: 500 }}>XP в день</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{dailyGoal} XP</span>
            </div>
            <input
              type="range"
              min={10}
              max={200}
              step={10}
              value={dailyGoal}
              onChange={e => setDailyGoal(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              <span>10</span>
              <span>200</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 20 }}>📊 Статистика</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div style={{ textAlign: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{level}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Уровень</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{xp}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Всего XP</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{streak}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Стрик</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{accuracy}%</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Точность</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{completedLessons.length}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Уроков</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{kanjiLearned.length}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Кандзи</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{grammarLearned.length}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Грамматики</div>
            </div>
            <div style={{ textAlign: 'center', padding: 12, background: 'var(--surface-2)', borderRadius: 10 }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{quizStats.total}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Ответов</div>
            </div>
          </div>
        </div>

        <div className="card" style={{ borderColor: '#ef4444' }}>
          <h3 style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8, color: '#ef4444' }}>
            <AlertTriangle size={20} /> Опасная зона
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16, fontSize: '0.9rem' }}>
            Сброс прогресса удалит все данные: XP, уровень, пройденные уроки, карточки и настройки. Это действие необратимо.
          </p>
          <button className="btn btn-sm" style={{ background: '#ef4444', color: 'white' }} onClick={handleReset}>
            <Trash2 size={14} /> Сбросить весь прогресс
          </button>
        </div>
      </div>
    </div>
  )
}