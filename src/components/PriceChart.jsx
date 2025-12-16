import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import './Chart.css'

function PriceChart({ data }) {
  if (!data || data.length === 0) {
    return null
  }

  // 准备图表数据
  const chartData = data.map((item) => ({
    日期: item.日期,
    开盘: item.开盘,
    收盘: item.收盘,
    最高: item.最高,
    最低: item.最低,
  }))

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].payload.日期}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(3)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="chart-container">
      <h3 className="chart-title">价格走势图</h3>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="日期"
            tick={{ fontSize: 12 }}
            angle={-45}
            textAnchor="end"
            height={80}
            interval="preserveStartEnd"
          />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Line
            type="monotone"
            dataKey="开盘"
            stroke="#8884d8"
            strokeWidth={2}
            dot={false}
            name="开盘"
          />
          <Line
            type="monotone"
            dataKey="收盘"
            stroke="#82ca9d"
            strokeWidth={2}
            dot={false}
            name="收盘"
          />
          <Line
            type="monotone"
            dataKey="最高"
            stroke="#ffc658"
            strokeWidth={1}
            dot={false}
            name="最高"
            strokeDasharray="5 5"
          />
          <Line
            type="monotone"
            dataKey="最低"
            stroke="#ff7300"
            strokeWidth={1}
            dot={false}
            name="最低"
            strokeDasharray="5 5"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PriceChart

