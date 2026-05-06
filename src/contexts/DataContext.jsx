import { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../services/api.js'

const DataContext = createContext()

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)

  const fetchAllData = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await api.get('/items')
      setData(response)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAllData()
  }, [])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery])

  const filteredData = data.filter(item =>
    (item.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.description || '').toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <DataContext.Provider value={{
      data: paginatedData,
      loading,
      error,
      searchQuery,
      setSearchQuery,
      currentPage,
      totalPages
    }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)