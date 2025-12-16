import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import './Chart.css'

function VolumeChart({ data }) {
  if (!data || data.length === 0) {
    return null
  }

  // 准备图表数据
  const chartData = data.map((item) => ({
    日期: item.日期,
    成交量: item.成交量,
    成交额: item.成交额,
  }))

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const formatNumber = (num) => {
        if (num >= 100000000) {
          return (num / 100000000).toFixed(2) + '亿'
        }
        if (num >= 10000) {
          return (num / 10000).toFixed(2) + '万'
        }
        return num.toFixed(0)
      }

      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].payload.日期}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {formatNumber(entry.value)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="chart-container">
      <h3 className="chart-title">成交量与成交额</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="日期"
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={80}
            interval="preserveStartEnd"
          />
          <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar
            yAxisId="left"
            dataKey="成交量"
            fill="#8884d8"
            name="成交量"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            yAxisId="right"
            dataKey="成交额"
            fill="#82ca9d"
            name="成交额"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default VolumeChart

