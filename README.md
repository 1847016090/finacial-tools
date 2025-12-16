# 中证2000ETF (563300) 数据获取和可视化工具

这是一个完整的项目，包含数据获取脚本和前端可视化界面。

## 项目结构

```
.
├── scripts/              # 数据获取脚本
│   ├── fetch_etf_data.js    # 主数据获取脚本
│   └── example_usage.js     # 使用示例
├── src/                  # 前端源代码
│   ├── components/          # React 组件
│   ├── App.jsx             # 主应用组件
│   └── main.jsx            # 入口文件
├── public/               # 静态资源
│   └── data.json          # ETF 历史数据
├── data.json             # 根目录数据文件（脚本输出）
├── package.json          # 项目依赖配置
├── vite.config.js        # Vite 配置
└── index.html            # HTML 入口文件
```

## 功能特性

### 数据获取
- 📥 **自动获取历史数据**: 从多个数据源获取 ETF 历史数据
- 💾 **数据保存**: 自动保存为 JSON 格式
- 🔄 **多数据源**: 支持东方财富、新浪财经、腾讯财经等

### 数据可视化
- 📊 **价格走势图**: 展示开盘、收盘、最高、最低价
- 📈 **成交量图表**: 展示成交量和成交额
- 📋 **统计信息**: 实时显示关键指标
- 🔍 **数据搜索**: 支持日期搜索和筛选
- 📱 **响应式设计**: 支持移动端和桌面端
- 🎨 **中国股市配色**: 红色代表涨，绿色代表跌

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 获取数据

```bash
npm run fetch
```

或者直接运行：

```bash
node scripts/fetch_etf_data.js
```

数据将保存到 `data.json` 和 `public/data.json`

### 3. 启动前端开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

### 4. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录

## 可用脚本

- `npm run dev` - 启动开发服务器
- `npm run build` - 构建生产版本
- `npm run preview` - 预览生产构建
- `npm run fetch` - 获取 ETF 数据

## 技术栈

### 后端/脚本
- Node.js
- Axios (HTTP 请求)
- Day.js (日期处理)
- XLSX (Excel 支持)

### 前端
- React 18
- Vite 4.5
- Recharts (图表库)
- CSS3

## 数据字段说明

获取的数据包含以下字段：
- **日期** - 交易日期
- **开盘** - 开盘价
- **收盘** - 收盘价
- **最高** - 最高价
- **最低** - 最低价
- **成交量** - 成交量
- **成交额** - 成交额
- **涨跌幅** - 涨跌幅（%）
- **涨跌额** - 涨跌额（元）
- **振幅** - 振幅（%）
- **换手率** - 换手率（%）

## 注意事项

1. 首次运行可能需要一些时间，因为需要获取所有历史数据
2. 确保网络连接正常，数据来自在线 API
3. 如果获取失败，脚本会自动尝试多个备用数据源
4. 数据仅供参考，投资需谨慎
5. 更新数据后，`public/data.json` 会自动更新

## 故障排除

### 如果遇到 crypto 相关错误

如果启动时遇到 `crypto.getRandomValues is not a function` 错误，请确保：

1. Node.js 版本 >= 16.0.0
2. 已正确安装所有依赖：`npm install`
3. 如果问题仍然存在，尝试删除 `node_modules` 和锁文件后重新安装：
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### 数据文件未加载

如果页面显示"无法加载数据文件"，请确保：
1. `public/data.json` 文件存在
2. 文件格式正确（有效的 JSON 格式）
3. 开发服务器已正确启动

## 更新日志

- 2024-12-16: 项目结构优化，将前端代码平铺到根目录
- 2024-12-16: 添加中国股市配色（红色涨，绿色跌）
- 2024-12-16: 初始版本，支持数据获取和可视化
