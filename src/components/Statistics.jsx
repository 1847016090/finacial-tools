import './Statistics.css'

function Statistics({ data }) {
  if (!data || data.length === 0) {
    return null
  }

  const closes = data.map((d) => d.收盘).filter((v) => v > 0)
  const changes = data
    .map((d) => d.涨跌幅)
    .filter((v) => v !== undefined && v !== null)
  const volumes = data.map((d) => d.成交量).filter((v) => v > 0)

  const stats = {
    totalDays: data.length,
    currentPrice: closes[closes.length - 1] || 0,
    highestPrice: Math.max(...closes),
    lowestPrice: Math.min(...closes),
    avgPrice: closes.reduce((a, b) => a + b, 0) / closes.length,
    maxGain: Math.max(...changes),
    maxLoss: Math.min(...changes),
    avgChange: changes.reduce((a, b) => a + b, 0) / changes.length,
    totalVolume: volumes.reduce((a, b) => a + b, 0),
    avgVolume: volumes.reduce((a, b) => a + b, 0) / volumes.length,
    dateRange: {
      start: data[0]?.日期 || '',
      end: data[data.length - 1]?.日期 || '',
    },
  }

  const formatNumber = (num, decimals = 2) => {
    return num.toFixed(decimals)
  }

  const formatLargeNumber = (num) => {
    if (num >= 100000000) {
      return (num / 100000000).toFixed(2) + '亿'
    }
    if (num >= 10000) {
      return (num / 10000).toFixed(2) + '万'
    }
    return num.toFixed(0)
  }

  return (
    <div className="statistics">
      <div className="stat-card">
        <div className="stat-label">当前价格</div>
        <div className="stat-value primary">{formatNumber(stats.currentPrice)}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">最高价</div>
        <div className="stat-value">{formatNumber(stats.highestPrice)}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">最低价</div>
        <div className="stat-value">{formatNumber(stats.lowestPrice)}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">平均价</div>
        <div className="stat-value">{formatNumber(stats.avgPrice)}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">最大涨幅</div>
        <div className="stat-value positive">
          {formatNumber(stats.maxGain)}%
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-label">最大跌幅</div>
        <div className="stat-value negative">
          {formatNumber(stats.maxLoss)}%
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-label">平均涨跌幅</div>
        <div
          className={`stat-value ${
            stats.avgChange >= 0 ? 'positive' : 'negative'
          }`}
        >
          {formatNumber(stats.avgChange)}%
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-label">总成交量</div>
        <div className="stat-value">{formatLargeNumber(stats.totalVolume)}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">平均成交量</div>
        <div className="stat-value">
          {formatLargeNumber(stats.avgVolume)}
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-label">数据天数</div>
        <div className="stat-value">{stats.totalDays}</div>
      </div>
      <div className="stat-card full-width">
        <div className="stat-label">日期范围</div>
        <div className="stat-value">
          {stats.dateRange.start} 至 {stats.dateRange.end}
        </div>
      </div>
    </div>
  )
}

export default Statistics

