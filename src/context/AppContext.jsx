import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('nw-theme') || 'light'
  })

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nw-bookmarks')) || []
    } catch {
      return []
    }
  })

  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('general')
  const [searchInput, setSearchInput] = useState('')

  // apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('nw-theme', theme)
  }, [theme])

  // save bookmarks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('nw-bookmarks', JSON.stringify(bookmarks))
  }, [bookmarks])

  function toggleTheme() {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  }

  function toggleBookmark(article) {
    setBookmarks(prev => {
      const exists = prev.find(b => b.url === article.url)
      if (exists) {
        return prev.filter(b => b.url !== article.url)
      }
      return [article, ...prev]
    })
  }

  function isBookmarked(url) {
    return bookmarks.some(b => b.url === url)
  }

  function handleSearch(e) {
    e.preventDefault()
    setSearchQuery(searchInput.trim())
    setActiveCategory('general')
  }

  function clearSearch() {
    setSearchQuery('')
    setSearchInput('')
  }

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        searchQuery,
        setSearchQuery,
        searchInput,
        setSearchInput,
        handleSearch,
        clearSearch,
        activeCategory,
        setActiveCategory,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used inside AppProvider')
  }
  return context
}