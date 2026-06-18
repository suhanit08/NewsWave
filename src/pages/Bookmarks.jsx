import BookmarkPanel from '../components/BookmarkPanel'

export default function Bookmarks() {
  return (
    <>
      <div
        style={{
          background: 'var(--bg-navbar)',
          borderBottom: '1px solid var(--border)',
          padding: '1rem 1.25rem',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <i
            className="ti ti-bookmark-filled"
            style={{ fontSize: '20px', color: 'var(--primary)' }}
          />
          <div>
            <h1
              style={{
                fontSize: '18px',
                fontWeight: '600',
                color: 'var(--text-primary)',
                lineHeight: '1.3',
              }}
            >
              Saved Articles
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Your reading list
            </p>
          </div>
        </div>
      </div>
      <BookmarkPanel />
    </>
  )
}