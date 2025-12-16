import { useState, useMemo } from 'react'
import './DataTable.css'

function DataTable({ data }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 50

  // 排序功能
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key]
      const bValue = b[sortConfig.key]

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1
      }
      return 0
    })
  }, [data, sortConfig])

  // 分页
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return sortedData.slice(startIndex, startIndex + itemsPerPage)
  }, [sortedData, currentPage])

  const totalPages = Math.ceil(sortedData.length / itemsPerPage)

  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
    setCurrentPage(1)
  }

  const formatNumber = (num, decimals = 2) => {
    if (num === null || num === undefined) return '-'
    return parseFloat(num).toFixed(decimals)
  }

  const formatLargeNumber = (num) => {
    if (num === null || num === undefined) return '-'
    if (num >= 100000000) {
      return (num / 100000000).toFixed(2) + '亿'
    }
    if (num >= 10000) {
      return (num / 10000).toFixed(2) + '万'
    }
    return num.toFixed(0)
  }

  const getChangeClass = (value) => {
    if (value === null || value === undefined) return ''
    return value >= 0 ? 'positive' : 'negative'
  }

  if (!data || data.length === 0) {
    return <div className="no-data">暂无数据</div>
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <h3>数据明细</h3>
        <div className="table-info">
          共 {sortedData.length} 条记录，第 {currentPage} / {totalPages} 页
        </div>
      </div>
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('日期')} className="sortable">
                日期
                {sortConfig.key === '日期' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('开盘')} className="sortable">
                开盘
                {sortConfig.key === '开盘' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('收盘')} className="sortable">
                收盘
                {sortConfig.key === '收盘' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('最高')} className="sortable">
                最高
                {sortConfig.key === '最高' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('最低')} className="sortable">
                最低
                {sortConfig.key === '最低' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('涨跌幅')} className="sortable">
                涨跌幅
                {sortConfig.key === '涨跌幅' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('涨跌额')} className="sortable">
                涨跌额
                {sortConfig.key === '涨跌额' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('成交量')} className="sortable">
                成交量
                {sortConfig.key === '成交量' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th onClick={() => handleSort('成交额')} className="sortable">
                成交额
                {sortConfig.key === '成交额' && (
                  <span className="sort-indicator">
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, index) => (
              <tr key={index}>
                <td>{row.日期}</td>
                <td>{formatNumber(row.开盘)}</td>
                <td>{formatNumber(row.收盘)}</td>
                <td>{formatNumber(row.最高)}</td>
                <td>{formatNumber(row.最低)}</td>
                <td className={getChangeClass(row.涨跌幅)}>
                  {formatNumber(row.涨跌幅)}%
                </td>
                <td className={getChangeClass(row.涨跌额)}>
                  {formatNumber(row.涨跌额)}
                </td>
                <td>{formatLargeNumber(row.成交量)}</td>
                <td>{formatLargeNumber(row.成交额)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="page-btn"
          >
            上一页
          </button>
          <span className="page-info">
            {currentPage} / {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="page-btn"
          >
            下一页
          </button>
        </div>
      )}
    </div>
  )
}

export default DataTable

