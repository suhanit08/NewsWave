import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNews } from '../hooks/useNews'
import { CHANNELS } from '../services/newsApi'
import NewsCard from './NewsCard'
import { getNews } from "../services/newsApi";

function SkeletonCard({ tall }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--border)',
      overflow: 'hidden',
    }}>
      <div className="skeleton" style={{ height: tall ? '260px' : '190px' }} />
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div className="skeleton" style={{ height: '12px', width: '90px' }} />
          <div className="skeleton" style={{ height: '12px', width: '60px' }} />
        </div>
        <div className="skeleton" style={{ height: '17px', width: '100%' }} />
        <div className="skeleton" style={{ height: '17px', width: '75%' }} />
        <div className="skeleton" style={{ height: '13px', width: '100%' }} />
        <div className="skeleton" style={{ height: '13px', width: '60%' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px', borderTop: '1px solid var(--border)' }}>
          <div className="skeleton" style={{ height: '11px', width: '55px' }} />
          <div style={{ display: 'flex', gap: '4px' }}>
            {[0,1,2].map(i => <div key={i} className="skeleton" style={{ height: '28px', width: '28px', borderRadius: '6px' }} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

function EmptyState({ searchQuery }) {
  return (
    <div style={{
      gridColumn: '1 / -1',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '5rem 1rem', gap: '12px', textAlign: 'center',
    }}>
      <div style={{
        width: '72px', height: '72px',
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <i className="ti ti-news-off" style={{ fontSize: '32px', color: 'var(--text-muted)' }} />
      </div>
      <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>
        {searchQuery ? `No results for "${searchQuery}"` : 'No articles found'}
      </h3>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '300px', lineHeight: '1.6' }}>
        {searchQuery ? 'Try different keywords or browse a category.' : 'Check back soon for the latest stories.'}
      </p>
    </div>
  )
}

function ErrorState({ onRetry }) {
  return (
    <div style={{
      gridColumn: '1 / -1',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '5rem 1rem', gap: '12px', textAlign: 'center',
    }}>
      <div style={{
        width: '72px', height: '72px', background: '#fef2f2',
        border: '1px solid #fecaca', borderRadius: 'var(--radius-lg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <i className="ti ti-wifi-off" style={{ fontSize: '32px', color: '#dc2626' }} />
      </div>
      <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)' }}>
        Failed to load news
      </h3>
      <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
        Check your connection and try again.
      </p>
      <button onClick={onRetry} style={{
        marginTop: '4px', padding: '9px 20px',
        background: 'var(--primary)', color: '#fff',
        borderRadius: 'var(--radius-md)', fontSize: '14px',
        fontWeight: '500', border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '6px',
      }}>
        <i className="ti ti-refresh" /> Try Again
      </button>
    </div>
  )
}

export default function NewsGrid() {
  const { activeCategory, searchQuery, activeChannel, setActiveChannel, clearSearch, setActiveCategory } = useApp()
  const { articles, loading, error, hasMore, isMock, loadMore, refresh } = useNews({
    category: activeCategory,
    query: searchQuery,
    channel: activeChannel,
  })

  function selectChannel(id) {
    setActiveChannel(id)
    clearSearch()
    setActiveCategory('general')
  }

  const hero = articles[0]
  const rest = articles.slice(1)

  return (
    <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.25rem 2.5rem' }}>

      {/* channel filter strip */}
      <div style={{
        display: 'flex', gap: '8px', overflowX: 'auto',
        padding: '1rem 0', scrollbarWidth: 'none',
        borderBottom: '1px solid var(--border)', marginBottom: '1.5rem',
      }}>
        {CHANNELS.map(ch => {
          const active = activeChannel === ch.id
          return (
            <button key={ch.id} onClick={() => selectChannel(ch.id)} style={{
              padding: '5px 14px', borderRadius: '99px', flexShrink: 0,
              border: '1px solid', whiteSpace: 'nowrap', cursor: 'pointer',
              fontSize: '12px', fontWeight: active ? '600' : '400',
              fontFamily: 'var(--font-sans)', transition: 'var(--transition)',
              borderColor: active ? 'var(--primary)' : 'var(--border)',
              background: active ? 'var(--primary)' : 'var(--bg-card)',
              color: active ? '#fff' : 'var(--text-secondary)',
            }}>
              {ch.label}
            </button>
          )
        })}
        <style>{`div::-webkit-scrollbar{display:none}`}</style>
      </div>

      {/* mock banner */}
      {isMock && !loading && (
        <div style={{
          background: 'var(--primary-light)', border: '1px solid var(--primary)',
          borderRadius: 'var(--radius-md)', padding: '10px 16px',
          marginBottom: '1.25rem', display: 'flex', alignItems: 'center',
          gap: '8px', fontSize: '13px', color: 'var(--primary)',
        }}>
          <i className="ti ti-info-circle" style={{ fontSize: '16px', flexShrink: 0 }} />
          <span>Showing sample articles — add your NewsAPI key in <code style={{ fontWeight: '600' }}>.env</code> to load live news.</span>
        </div>
      )}

      {/* top bar */}
      {!loading && !error && articles.length > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', marginBottom: '1.25rem',
        }}>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            {searchQuery
              ? `${articles.length} results for "${searchQuery}"`
              : `${articles.length} stories`}
          </p>
          <button onClick={refresh} style={{
            display: 'flex', alignItems: 'center', gap: '5px',
            fontSize: '13px', color: 'var(--text-secondary)',
            background: 'transparent', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)', padding: '5px 10px',
            cursor: 'pointer', transition: 'var(--transition)',
            fontFamily: 'var(--font-sans)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}
          >
            <i className="ti ti-refresh" style={{ fontSize: '14px' }} /> Refresh
          </button>
        </div>
      )}

      {error ? (
        <div style={{ display: 'grid' }}><ErrorState onRetry={refresh} /></div>
      ) : loading && articles.length === 0 ? (
        <>
          <div style={{ marginBottom: '1.25rem' }}>
            <SkeletonCard tall />
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}>
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        </>
      ) : articles.length === 0 ? (
        <div style={{ display: 'grid' }}><EmptyState searchQuery={searchQuery} /></div>
      ) : (
        <>
          {/* hero card — first article full width */}
          {hero && (
            <div style={{ marginBottom: '1.5rem' }}>
              <NewsCard article={hero} index={0} featured />
            </div>
          )}

          {/* rest of articles grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}>
            {rest.map((article, i) => (
              <NewsCard key={article.url + i} article={article} index={i + 1} />
            ))}
            {loading && rest.length > 0 &&
              Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={`more-${i}`} />)
            }
          </div>
        </>
      )}

      {/* load more */}
      {!loading && !error && hasMore && articles.length > 0 && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2.5rem' }}>
          <button onClick={loadMore} style={{
            padding: '11px 32px', background: 'var(--bg-card)',
            color: 'var(--text-primary)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)', fontSize: '14px',
            fontWeight: '500', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px',
            transition: 'var(--transition)', fontFamily: 'var(--font-sans)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'var(--primary)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--border)' }}
          >
            <i className="ti ti-dots" /> Load More Articles
          </button>
        </div>
      )}
    </main>
  )
}