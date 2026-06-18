import { formatDistanceToNow, parseISO } from 'date-fns'

export function timeAgo(dateString) {
  try {
    const date = parseISO(dateString)
    return formatDistanceToNow(date, { addSuffix: true })
  } catch {
    return 'Recently'
  }
}

export function getCategoryColor(category) {
  const colors = {
    general:    { bg: '#f1f5f9', text: '#475569' },
    technology: { bg: '#eff6ff', text: '#2563eb' },
    business:   { bg: '#fefce8', text: '#ca8a04' },
    sports:     { bg: '#fef2f2', text: '#dc2626' },
    science:    { bg: '#f5f3ff', text: '#7c3aed' },
    health:     { bg: '#f0fdf4', text: '#16a34a' },
    entertainment: { bg: '#fff7ed', text: '#ea580c' },
  }
  return colors[category] || colors.general
}

export function getCategoryLabel(category) {
  const labels = {
    general: 'Top Stories',
    technology: 'Technology',
    business: 'Business',
    sports: 'Sports',
    science: 'Science',
    health: 'Health',
    entertainment: 'Entertainment',
  }
  return labels[category] || 'News'
}

export function getReadTime(text) {
  if (!text) return '2 min read'
  const words = text.split(' ').length
  const minutes = Math.ceil(words / 200)
  return `${minutes} min read`
}

export function truncateText(text, maxLength = 120) {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trimEnd() + '...'
}

export function getFallbackImage(category) {
  const images = {
    technology: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    business:   'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80',
    sports:     'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80',
    science:    'https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=800&q=80',
    health:     'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80',
    entertainment: 'https://images.unsplash.com/photo-1603739903239-8b6e64c3b185?w=800&q=80',
    general:    'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
  }
  return images[category] || images.general
}