#!/usr/bin/env node
/**
 * 使用示例：如何获取和使用ETF数据
 */

const { fetchETFData } = require('./fetch_etf_data');

async function exampleBasicUsage() {
    console.log('='.repeat(60));
    console.log('示例1: 基本使用 - 获取563300数据并保存为Excel');
    console.log('='.repeat(60));
    
    const data = await fetchETFData('563300', 'excel');
    
    if (data && data.length > 0) {
        console.log(`\n获取到 ${data.length} 条数据`);
        console.log(`数据列: ${Object.keys(data[0]).join(', ')}`);
    }
}

async function exampleCsvExport() {
    console.log('\n' + '='.repeat(60));
    console.log('示例2: 导出为CSV格式');
    console.log('='.repeat(60));
    
    const data = await fetchETFData('563300', 'csv');
    
    if (data && data.length > 0) {
        console.log('数据已导出为CSV格式');
    }
}

async function exampleDataAnalysis() {
    console.log('\n' + '='.repeat(60));
    console.log('示例3: 数据分析');
    console.log('='.repeat(60));
    
    const data = await fetchETFData('563300', 'excel');
    
    if (data && data.length > 0) {
        const closes = data.map(d => d.收盘).filter(v => v > 0);
        const changes = data.map(d => d.涨跌幅).filter(v => v !== undefined && v !== null);
        
        if (closes.length > 0) {
            console.log(`\n收盘价统计:`);
            console.log(`  最高价: ${Math.max(...closes).toFixed(2)}`);
            console.log(`  最低价: ${Math.min(...closes).toFixed(2)}`);
            console.log(`  平均价: ${(closes.reduce((a, b) => a + b, 0) / closes.length).toFixed(2)}`);
            console.log(`  当前价: ${closes[closes.length - 1].toFixed(2)}`);
        }
        
        if (changes.length > 0) {
            console.log(`\n涨跌幅统计:`);
            console.log(`  最大涨幅: ${Math.max(...changes).toFixed(2)}%`);
            console.log(`  最大跌幅: ${Math.min(...changes).toFixed(2)}%`);
            console.log(`  平均涨跌幅: ${(changes.reduce((a, b) => a + b, 0) / changes.length).toFixed(2)}%`);
        }
    }
}

// 运行示例
async function runExamples() {
    await exampleBasicUsage();
    // await exampleCsvExport();  // 取消注释以运行
    // await exampleDataAnalysis();  // 取消注释以运行
}

if (require.main === module) {
    runExamples().catch(console.error);
}

