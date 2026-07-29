import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import {
  Home, BookOpen, Layers, PenTool, BookMarked, Search, HelpCircle, Settings, Menu, X, Flame, Star
} from 'lucide-react'

const links = [
  { to: '/', icon: Home, label: 'Главная' },
  { to: '/lessons', icon: BookOpen, label: 'Уроки' },
  { to: '/flashcards', icon: Layers, label: 'Карточки' },
  { to: '/kanji', icon: PenTool, label: 'Кандзи' },
  { to: '/grammar', icon: BookMarked, label: 'Грамматика' },
  { to: '/dictionary', icon: Search, label: 'Словарь' },
  { to: '/quiz', icon: HelpCircle, label: 'Тесты' },
  { to: '/settings', icon: Settings, label: 'Настройки' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { xp, level, streak, dailyProgress, dailyGoal } = useApp()

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          <div className="logo-icon">日本</div>
          <span>Nihongo Master</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.8rem', color: 'var(--text-secondary)' }} className="hide-mobile">
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Flame size={16} style={{ color: '#f59e0b' }} />
              {streak}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star size={16} style={{ color: '#f59e0b' }} />
              Lv.{level}
            </span>
            <div style={{ width: 80 }}>
              <div className="progress-bar" style={{ height: 6 }}>
                <div className="progress-fill" style={{ width: `${Math.min(100, (dailyProgress / dailyGoal) * 100)}%` }} />
              </div>
            </div>
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div className={`nav-links ${mobileOpen ? 'open' : ''}`}>
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`nav-link ${pathname === l.to ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <l.icon size={18} />
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}