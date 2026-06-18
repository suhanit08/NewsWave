import { useState, useEffect, useCallback } from 'react'
import { fetchNews } from '../services/newsApi'

export function useNews({ category, query, channel }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [totalResults, setTotalResults] = useState(0)
  const [isMock, setIsMock] = useState(false)

  const loadNews = useCallback(async (pageNum = 1, reset = true) => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchNews({ category, query, page: pageNum, channel })
      setArticles(prev => reset ? data.articles : [...prev, ...data.articles])
      setTotalResults(data.totalResults)
      setIsMock(data.isMock)
      setHasMore(data.articles.length === 12)
    } catch {
      setError('Failed to load news. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [category, query, channel])

  useEffect(() => {
    setPage(1)
    loadNews(1, true)
  }, [loadNews])

  function loadMore() {
    const next = page + 1
    setPage(next)
    loadNews(next, false)
  }

  function refresh() {
    setPage(1)
    loadNews(1, true)
  }

  return { articles, loading, error, hasMore, totalResults, isMock, loadMore, refresh }
}