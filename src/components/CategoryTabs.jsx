import { useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'

const CATEGORIES = [
  { key: 'general',       label: 'Top Stories',    icon: 'ti-home' },
  { key: 'technology',    label: 'Technology',     icon: 'ti-cpu' },
  { key: 'business',      label: 'Business',       icon: 'ti-trending-up' },
  { key: 'sports',        label: 'Sports',         icon: 'ti-ball-football' },
  { key: 'science',       label: 'Science',        icon: 'ti-flask' },
  { key: 'health',        label: 'Health',         icon: 'ti-heart-rate-monitor' },
  { key: 'entertainment', label: 'Entertainment',  icon: 'ti-device-tv' },
]

export default function CategoryTabs() {
  const { activeCategory, setActiveCategory, clearSearch } = useApp()
  const tabsRef = useRef(null)
  const activeRef = useRef(null)

  // scroll active tab into view smoothly
  useEffect(() => {
    if (activeRef.current && tabsRef.current) {
      const container = tabsRef.current
      const tab = activeRef.current
      const scrollLeft =
        tab.offsetLeft - container.offsetWidth / 2 + tab.offsetWidth / 2
      container.scrollTo({ left: scrollLeft, behavior: 'smooth' })
    }
  }, [activeCategory])

  function handleSelect(key) {
    setActiveCategory(key)
    clearSearch()
  }

  return (
    <div
      style={{
        background: 'var(--bg-navbar)',
        borderBottom: '1px solid var(--border)',
        position: 'sticky',
        top: '64px',
        zIndex: 90,
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1.25rem',
        }}
      >
        <div
          ref={tabsRef}
          style={{
            display: 'flex',
            gap: '4px',
            overflowX: 'auto',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            padding: '8px 0',
          }}
        >
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat.key
            return (
              <button
                key={cat.key}
                ref={isActive ? activeRef : null}
                onClick={() => handleSelect(cat.key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 14px',
                  borderRadius: '99px',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--primary)' : 'transparent',
                  background: isActive ? 'var(--primary)' : 'transparent',
                  color: isActive ? '#fff' : 'var(--text-secondary)',
                  fontSize: '13px',
                  fontWeight: isActive ? '600' : '400',
                  fontFamily: 'var(--font-sans)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  transition: 'var(--transition)',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'var(--bg-main)'
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--text-primary)'
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.borderColor = 'transparent'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                  }
                }}
                aria-pressed={isActive}
                aria-label={`Filter by ${cat.label}`}
              >
                <i
                  className={`ti ${cat.icon}`}
                  style={{ fontSize: '15px' }}
                />
                {cat.label}
              </button>
            )
          })}
        </div>
      </div>

      <style>{`
        div::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  )
}