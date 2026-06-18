import { useApp } from '../context/AppContext'
import NewsCard from './NewsCard'
import { Link } from 'react-router-dom'

export default function BookmarkPanel() {
  const { bookmarks } = useApp()

  if (bookmarks.length === 0) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6rem 1rem',
          gap: '16px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <i
            className="ti ti-bookmark-off"
            style={{ fontSize: '36px', color: 'var(--text-muted)' }}
          />
        </div>
        <div>
          <h2
            style={{
              fontSize: '18px',
              fontWeight: '600',
              color: 'var(--text-primary)',
              marginBottom: '6px',
            }}
          >
            No saved articles yet
          </h2>
          <p
            style={{
              fontSize: '14px',
              color: 'var(--text-muted)',
              maxWidth: '280px',
              lineHeight: '1.6',
            }}
          >
            Tap the bookmark icon on any article to save it for later reading.
          </p>
        </div>
        <Link
          to="/"
          style={{
            marginTop: '4px',
            padding: '10px 24px',
            background: 'var(--primary)',
            color: '#fff',
            borderRadius: 'var(--radius-md)',
            fontSize: '14px',
            fontWeight: '500',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'var(--transition)',
          }}
        >
          <i className="ti ti-home" />
          Browse News
        </Link>
      </div>
    )
  }

  return (
    <main
      style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '1.5rem 1.25rem',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
        }}
      >
        <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          {bookmarks.length} saved {bookmarks.length === 1 ? 'article' : 'articles'}
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}
      >
        {bookmarks.map((article, index) => (
          <NewsCard
            key={article.url + index}
            article={article}
            index={index}
          />
        ))}
      </div>
    </main>
  )
}