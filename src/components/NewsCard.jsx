import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { timeAgo, getCategoryColor, getCategoryLabel, getReadTime } from '../utils/helpers'

export default function NewsCard({ article, index, featured }) {
  const { toggleBookmark, isBookmarked } = useApp()
  const [summaryOpen, setSummaryOpen] = useState(false)
  const [summary, setSummary] = useState('')
  const [summaryLoading, setSummaryLoading] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const idx = index || 0
  const isFeatured = featured || false
  const saved = isBookmarked(article.url)
  const category = article.category || 'general'
  const catColor = getCategoryColor(category)
  const catLabel = getCategoryLabel(category)
  const readTime = getReadTime(article.description)

  const fallbacks = {
    technology: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    business: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    sports: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
    science: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80',
    health: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80',
    entertainment: 'https://images.unsplash.com/photo-1603739903239-8b6e64c3b185?w=800&q=80',
    general: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
  }

  const imgSrc = imgError || !article.urlToImage
    ? (fallbacks[category] || fallbacks.general)
    : article.urlToImage

  function handleBookmark(e) {
    e.preventDefault()
    e.stopPropagation()
    toggleBookmark(article)
  }

  function handleShare(e) {
    e.preventDefault()
    e.stopPropagation()
    if (navigator.share) {
      navigator.share({ title: article.title, url: article.url })
    } else {
      navigator.clipboard.writeText(article.url)
      alert('Link copied to clipboard!')
    }
  }

  async function handleSummary(e) {
    e.preventDefault()
    e.stopPropagation()
    if (summaryOpen) {
      setSummaryOpen(false)
      return
    }
    if (summary) {
      setSummaryOpen(true)
      return
    }
    setSummaryOpen(true)
    setSummaryLoading(true)
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: 'Write a 2-sentence summary of this news article. Be factual and concise. No preamble.\nTitle: ' + article.title + '\nDescription: ' + (article.description || '') + '\nSource: ' + (article.source ? article.source.name : ''),
          }],
        }),
      })
      const data = await res.json()
      const text = data.content && data.content.find(function(b) { return b.type === 'text' })
      setSummary(text ? text.text : 'Summary unavailable.')
    } catch(err) {
      setSummary('Could not load summary. Please try again.')
    }
    setSummaryLoading(false)
  }

  const cardStyle = {
    animationDelay: (idx * 0.06) + 's',
    animationFillMode: 'both',
    background: 'var(--bg-card)',
    borderRadius: '16px',
    border: '1px solid var(--border)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: isFeatured ? 'row' : 'column',
    height: isFeatured ? '300px' : '100%',
    transition: 'all 0.25s ease',
    cursor: 'pointer',
  }

  const imgWrapStyle = {
    position: 'relative',
    overflow: 'hidden',
    flexShrink: 0,
    height: isFeatured ? '100%' : '200px',
    width: isFeatured ? '48%' : '100%',
    background: '#e2e8f0',
  }

  return (
    <article className="fade-in" style={cardStyle}
      onMouseEnter={function(e) {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.12)'
        e.currentTarget.style.borderColor = 'var(--border-hover)'
      }}
      onMouseLeave={function(e) {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'var(--border)'
      }}
    >
      <a href={article.url} target="_blank" rel="noopener noreferrer" style={imgWrapStyle}>
        {!imgLoaded && (
          <div className="skeleton" style={{ position: 'absolute', inset: 0 }} />
        )}
        <img
          src={imgSrc}
          alt={article.title}
          onError={function() { setImgError(true) }}
          onLoad={function() { setImgLoaded(true) }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: imgLoaded ? 1 : 0,
            transition: 'opacity 0.4s ease, transform 0.4s ease',
            display: 'block',
          }}
          onMouseEnter={function(e) { e.currentTarget.style.transform = 'scale(1.05)' }}
          onMouseLeave={function(e) { e.currentTarget.style.transform = 'scale(1)' }}
        />

        <span style={{
          position: 'absolute', top: '12px', left: '12px',
          background: catColor.bg, color: catColor.text,
          fontSize: '11px', fontWeight: '700',
          padding: '4px 12px', borderRadius: '99px',
          letterSpacing: '0.4px', backdropFilter: 'blur(8px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        }}>
          {catLabel}
        </span>

        {isFeatured && (
          <span style={{
            position: 'absolute', top: '12px', right: '12px',
            background: 'var(--primary)', color: '#fff',
            fontSize: '10px', fontWeight: '700',
            padding: '4px 12px', borderRadius: '99px',
            textTransform: 'uppercase', letterSpacing: '0.8px',
          }}>
            Top Story
          </span>
        )}

        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 50%)',
          pointerEvents: 'none',
        }} />
      </a>

      <div style={{
        padding: isFeatured ? '24px 28px' : '16px',
        display: 'flex', flexDirection: 'column', gap: '10px',
        flex: 1, overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <span style={{
            fontSize: '11px', fontWeight: '700',
            color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.6px',
          }}>
            {article.source ? article.source.name : 'Unknown'}
          </span>
          <span style={{
            fontSize: '11px', color: 'var(--text-muted)',
            display: 'flex', alignItems: 'center', gap: '3px', flexShrink: 0,
          }}>
            <i className="ti ti-clock" style={{ fontSize: '12px' }} />
            {timeAgo(article.publishedAt)}
          </span>
        </div>

        <a href={article.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          <h2
            style={{
              fontSize: isFeatured ? '22px' : '15px',
              fontWeight: isFeatured ? '700' : '600',
              color: 'var(--text-primary)',
              lineHeight: '1.45',
              fontFamily: isFeatured ? 'var(--font-display)' : 'var(--font-sans)',
              transition: 'color 0.15s',
              display: '-webkit-box',
              WebkitLineClamp: isFeatured ? 3 : 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
            onMouseEnter={function(e) { e.currentTarget.style.color = 'var(--primary)' }}
            onMouseLeave={function(e) { e.currentTarget.style.color = 'var(--text-primary)' }}
          >
            {article.title}
          </h2>
        </a>

        {article.description && (
          <p style={{
            fontSize: isFeatured ? '14px' : '13px',
            color: 'var(--text-secondary)', lineHeight: '1.65',
            display: '-webkit-box',
            WebkitLineClamp: isFeatured ? 3 : 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
            margin: 0,
          }}>
            {article.description}
          </p>
        )}

        {isFeatured && article.author && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            fontSize: '12px', color: 'var(--text-muted)',
          }}>
            <div style={{
              width: '24px', height: '24px', borderRadius: '50%',
              background: 'var(--primary-light)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <i className="ti ti-user" style={{ fontSize: '13px', color: 'var(--primary)' }} />
            </div>
            {article.author}
          </div>
        )}

        {summaryOpen && (
          <div style={{
            background: 'var(--bg-main)', borderRadius: '10px',
            border: '1px solid var(--border)', borderLeft: '3px solid var(--primary)',
            padding: '12px 14px', fontSize: '13px',
            color: 'var(--text-secondary)', lineHeight: '1.65',
          }}>
            {summaryLoading ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div className="skeleton" style={{ height: '13px', width: '100%', borderRadius: '4px' }} />
                <div className="skeleton" style={{ height: '13px', width: '88%', borderRadius: '4px' }} />
                <div className="skeleton" style={{ height: '13px', width: '65%', borderRadius: '4px' }} />
              </div>
            ) : (
              <div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  marginBottom: '8px', fontSize: '10px', fontWeight: '700',
                  color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.6px',
                }}>
                  <i className="ti ti-sparkles" style={{ fontSize: '12px' }} />
                  AI Summary
                </div>
                {summary}
              </div>
            )}
          </div>
        )}

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid var(--border)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{
              fontSize: '11px', color: 'var(--text-muted)',
              display: 'flex', alignItems: 'center', gap: '3px',
            }}>
              <i className="ti ti-book" style={{ fontSize: '12px' }} />
              {readTime}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            <button onClick={handleSummary} title="AI Summary" style={{
              width: '32px', height: '32px', borderRadius: '8px', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: summaryOpen ? 'var(--primary)' : 'var(--text-muted)',
              background: summaryOpen ? 'var(--primary-light)' : 'transparent',
              transition: 'all 0.2s',
            }}>
              <i className="ti ti-sparkles" style={{ fontSize: '16px' }} />
            </button>

            <button onClick={handleShare} title="Share" style={{
              width: '32px', height: '32px', borderRadius: '8px', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-muted)', background: 'transparent', transition: 'all 0.2s',
            }}>
              <i className="ti ti-share" style={{ fontSize: '16px' }} />
            </button>

            <button onClick={handleBookmark} title={saved ? 'Remove' : 'Save'} style={{
              width: '32px', height: '32px', borderRadius: '8px', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: saved ? 'var(--primary)' : 'var(--text-muted)',
              background: saved ? 'var(--primary-light)' : 'transparent',
              transition: 'all 0.2s',
            }}>
              <i className={saved ? 'ti ti-bookmark-filled' : 'ti ti-bookmark'} style={{ fontSize: '16px' }} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
