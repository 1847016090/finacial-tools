import { useState, useEffect } from 'react'
import './App.css'
import DataTable from './components/DataTable'
import PriceChart from './components/PriceChart'
import VolumeChart from './components/VolumeChart'
import Statistics from './components/Statistics'
import Header from './components/Header'

function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [dateRange, setDateRange] = useState({ start: '', end: '' })

  useEffect(() => {
    // 从public目录加载data.json
    fetch('/data.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error('无法加载数据文件')
        }
        return res.json()
      })
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  // 过滤数据
  const filteredData = data.filter((item) => {
    const date = item.日期
    const matchesSearch = !searchTerm || date.includes(searchTerm)
    const matchesStartDate = !dateRange.start || date >= dateRange.start
    const matchesEndDate = !dateRange.end || date <= dateRange.end
    return matchesSearch && matchesStartDate && matchesEndDate
  })

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>正在加载数据...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>加载数据失败</h2>
        <p>{error}</p>
        <p className="error-hint">
          请确保 data.json 文件位于 public 目录下
        </p>
      </div>
    )
  }

  return (
    <div className="app">
      <Header />
      <div className="container">
        <div className="controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="搜索日期 (例如: 2023-09)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="date-range">
            <input
              type="date"
              placeholder="开始日期"
              value={dateRange.start}
              onChange={(e) =>
                setDateRange({ ...dateRange, start: e.target.value })
              }
              className="date-input"
            />
            <span className="date-separator">至</span>
            <input
              type="date"
              placeholder="结束日期"
              value={dateRange.end}
              onChange={(e) =>
                setDateRange({ ...dateRange, end: e.target.value })
              }
              className="date-input"
            />
          </div>
        </div>

        <Statistics data={filteredData} />

        <div className="charts-container">
          <PriceChart data={filteredData} />
          <VolumeChart data={filteredData} />
        </div>

        <DataTable data={filteredData} />
      </div>
    </div>
  )
}

export default App

