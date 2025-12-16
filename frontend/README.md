# ETF数据可视化前端

这是一个用于展示中证2000ETF (563300) 历史数据的前端应用。

## 功能特性

- 📊 **数据可视化**: 价格走势图、成交量图表
- 📈 **统计信息**: 实时显示关键指标
- 🔍 **数据搜索**: 支持日期搜索和筛选
- 📋 **数据表格**: 可排序、分页的数据表格
- 📱 **响应式设计**: 支持移动端和桌面端

## 安装依赖

```bash
cd frontend
npm install
# 或
pnpm install
# 或
yarn install
```

## 开发

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

## 构建

```bash
npm run build
```

构建产物将输出到 `dist` 目录

## 数据文件

确保 `data.json` 文件位于 `public` 目录下，或者运行数据获取脚本后复制到 `public` 目录。

```bash
# 从项目根目录复制数据文件
cp ../data.json public/data.json
```

## 技术栈

- React 18
- Vite 4.5
- Recharts (图表库)
- CSS3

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
1. `data.json` 文件位于 `public` 目录下
2. 文件格式正确（有效的 JSON 格式）
3. 开发服务器已正确启动

