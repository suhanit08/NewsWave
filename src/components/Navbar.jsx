import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const {
    theme,
    toggleTheme,
    bookmarks,
    searchInput,
    setSearchInput,
    handleSearch,
    clearSearch,
    searchQuery,
  } = useApp()

  const [scrolled, setScrolled] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()

  // add shadow to navbar on scroll
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // focus input when mobile search opens
  useEffect(() => {
    if (mobileSearchOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [mobileSearchOpen])

  function onSubmit(e) {
    handleSearch(e)
    navigate('/')
    setMobileSearchOpen(false)
  }

  function onClear() {
    clearSearch()
    if (inputRef.current) inputRef.current.focus()
  }

  const isBookmarksPage = location.pathname === '/bookmarks'

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'var(--bg-navbar)',
        borderBottom: '1px solid var(--border)',
        boxShadow: scrolled ? 'var(--shadow-md)' : 'none',
        transition: 'var(--transition)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 1.25rem',
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        {/* brand */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexShrink: 0,
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              background: 'var(--primary)',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <i
              className="ti ti-news"
              style={{ color: '#fff', fontSize: '18px' }}
            />
          </div>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '20px',
              fontWeight: '700',
              color: 'var(--text-primary)',
              letterSpacing: '-0.3px',
            }}
          >
            News
            <span style={{ color: 'var(--primary)' }}>Wave</span>
          </span>
        </Link>

        {/* search bar — desktop */}
        <form
          onSubmit={onSubmit}
          style={{
            flex: 1,
            maxWidth: '480px',
            display: 'flex',
            alignItems: 'center',
            background: 'var(--bg-main)',
            border: '1px solid var(--border)',
            borderRadius: '99px',
            padding: '0 14px',
            gap: '8px',
            transition: 'var(--transition)',
          }}
          className="desktop-search"
        >
          <i
            className="ti ti-search"
            style={{ color: 'var(--text-muted)', fontSize: '16px', flexShrink: 0 }}
          />
          <input
            ref={inputRef}
            type="text"
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            placeholder="Search headlines, topics..."
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontSize: '14px',
              color: 'var(--text-primary)',
              padding: '9px 0',
              fontFamily: 'var(--font-sans)',
            }}
          />
          {searchInput && (
            <button
              type="button"
              onClick={onClear}
              style={{
                color: 'var(--text-muted)',
                fontSize: '16px',
                display: 'flex',
                alignItems: 'center',
                flexShrink: 0,
              }}
              aria-label="Clear search"
            >
              <i className="ti ti-x" />
            </button>
          )}
        </form>

        {/* right side actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginLeft: 'auto' }}>

          {/* mobile search toggle */}
          <button
            onClick={() => setMobileSearchOpen(p => !p)}
            className="mobile-only icon-action-btn"
            aria-label="Open search"
            style={iconBtnStyle}
          >
            <i className="ti ti-search" style={{ fontSize: '18px' }} />
          </button>

          {/* bookmarks link */}
          <Link
            to="/bookmarks"
            style={{
              ...iconBtnStyle,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 12px',
              borderRadius: '8px',
              background: isBookmarksPage ? 'var(--primary-light)' : 'transparent',
              color: isBookmarksPage ? 'var(--primary)' : 'var(--text-secondary)',
              border: '1px solid',
              borderColor: isBookmarksPage ? 'var(--primary)' : 'var(--border)',
              position: 'relative',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '500',
              transition: 'var(--transition)',
            }}
            aria-label="Bookmarks"
          >
            <i className="ti ti-bookmark" style={{ fontSize: '17px' }} />
            <span className="hide-mobile">Saved</span>
            {bookmarks.length > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-6px',
                  background: 'var(--primary)',
                  color: '#fff',
                  borderRadius: '99px',
                  fontSize: '10px',
                  fontWeight: '600',
                  minWidth: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px',
                }}
              >
                {bookmarks.length}
              </span>
            )}
          </Link>

          {/* theme toggle */}
          <button
            onClick={toggleTheme}
            style={{
              ...iconBtnStyle,
              border: '1px solid var(--border)',
              borderRadius: '8px',
              padding: '8px',
              color: 'var(--text-secondary)',
            }}
            aria-label="Toggle theme"
          >
            <i
              className={theme === 'light' ? 'ti ti-moon' : 'ti ti-sun'}
              style={{ fontSize: '18px' }}
            />
          </button>
        </div>
      </div>

      {/* mobile search bar — slides down */}
      {mobileSearchOpen && (
        <div
          style={{
            padding: '0 1.25rem 12px',
            borderTop: '1px solid var(--border)',
            background: 'var(--bg-navbar)',
          }}
          className="mobile-only"
        >
          <form
            onSubmit={onSubmit}
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--bg-main)',
              border: '1px solid var(--border)',
              borderRadius: '99px',
              padding: '0 14px',
              gap: '8px',
            }}
          >
            <i
              className="ti ti-search"
              style={{ color: 'var(--text-muted)', fontSize: '16px' }}
            />
            <input
              type="text"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              placeholder="Search headlines..."
              style={{
                flex: 1,
                border: 'none',
                background: 'transparent',
                outline: 'none',
                fontSize: '14px',
                color: 'var(--text-primary)',
                padding: '10px 0',
                fontFamily: 'var(--font-sans)',
              }}
            />
            {searchInput && (
              <button
                type="button"
                onClick={onClear}
                style={{ color: 'var(--text-muted)', fontSize: '16px' }}
              >
                <i className="ti ti-x" />
              </button>
            )}
          </form>
        </div>
      )}

      {/* active search banner */}
      {searchQuery && (
        <div
          style={{
            background: 'var(--primary-light)',
            borderTop: '1px solid var(--border)',
            padding: '8px 1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '13px',
            color: 'var(--primary)',
          }}
        >
          <span>
            <i className="ti ti-search" style={{ marginRight: '6px' }} />
            Results for <strong>"{searchQuery}"</strong>
          </span>
          <button
            onClick={clearSearch}
            style={{
              color: 'var(--primary)',
              fontSize: '13px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <i className="ti ti-x" style={{ fontSize: '14px' }} />
            Clear
          </button>
        </div>
      )}

      <style>{`
        .desktop-search { display: flex; }
        .mobile-only { display: none; }
        .hide-mobile { display: inline; }

        @media (max-width: 640px) {
          .desktop-search { display: none !important; }
          .mobile-only { display: flex !important; }
          .hide-mobile { display: none !important; }
        }
      `}</style>
    </header>
  )
}

const iconBtnStyle = {
  cursor: 'pointer',
  background: 'transparent',
  border: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'var(--transition)',
  fontFamily: 'var(--font-sans)',
}