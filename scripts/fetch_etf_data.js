#!/usr/bin/env node
/**
 * 获取中证2000ETF (563300) 历史数据脚本
 * 获取从发行以来的所有每日涨跌数据，包括开盘价、收盘价、最高价、最低价、涨跌幅等
 */

const axios = require("axios");
const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");
const dayjs = require("dayjs");

/**
 * 获取ETF历史数据
 * @param {string} etfCode - ETF代码，默认563300（中证2000ETF）
 * @returns {Promise<Array>} 包含历史数据的数组
 */
async function fetchETFData(etfCode = "563300") {
  console.log(`正在获取 ${etfCode} 的历史数据...`);

  try {
    let data = [];

    // 方法1: 使用新浪财经API
    console.log(`方法1: 尝试使用新浪财经API获取 ${etfCode}...`);
    try {
      data = await fetchFromSina(etfCode);
      if (data && data.length > 0) {
        console.log(`✓ 使用新浪财经API获取数据成功，共 ${data.length} 条记录`);
      }
    } catch (e1) {
      console.log(`新浪财经API失败: ${e1.message}`);
    }

    // 方法2: 如果方法1失败，尝试使用东方财富API
    if (!data || data.length === 0) {
      console.log("方法2: 尝试使用东方财富API...");
      try {
        data = await fetchFromEastMoney(etfCode);
        if (data && data.length > 0) {
          console.log(
            `✓ 使用东方财富API获取数据成功，共 ${data.length} 条记录`
          );
        }
      } catch (e2) {
        console.log(`东方财富API失败: ${e2.message}`);
      }
    }

    // 方法3: 如果前两种方法都失败，尝试使用腾讯财经API
    if (!data || data.length === 0) {
      console.log("方法3: 尝试使用腾讯财经API...");
      try {
        data = await fetchFromTencent(etfCode);
        if (data && data.length > 0) {
          console.log(
            `✓ 使用腾讯财经API获取数据成功，共 ${data.length} 条记录`
          );
        }
      } catch (e3) {
        console.log(`腾讯财经API失败: ${e3.message}`);
      }
    }

    if (!data || data.length === 0) {
      throw new Error("所有数据获取方法均失败");
    }

    // 数据清洗和格式化
    data = processData(data);

    console.log(`\n✓ 成功获取 ${data.length} 条历史数据记录`);
    if (data.length > 0) {
      console.log(
        `数据日期范围: ${data[0].日期} 至 ${data[data.length - 1].日期}`
      );
    }

    // 显示数据预览
    console.log("\n数据预览（前5条）:");
    console.table(data.slice(0, 5));
    console.log("\n数据预览（后5条）:");
    console.table(data.slice(-5));

    // 保存数据到当前目录下的 data.json
    const dataJsonPath = path.join(process.cwd(), "data.json");
    fs.writeFileSync(dataJsonPath, JSON.stringify(data, null, 2), "utf8");
    console.log(`\n数据已保存到: ${dataJsonPath}`);

    return data;
  } catch (error) {
    console.error(`获取数据时发生错误: ${error.message}`);
    console.log("\n所有数据获取方法均失败，请检查：");
    console.log("1. 网络连接是否正常");
    console.log("2. ETF代码是否正确（563300）");
    console.log("3. 依赖包是否已正确安装 (npm install)");
    console.log("4. 可以稍后重试，可能是数据源暂时不可用");
    return null;
  }
}

/**
 * 从新浪财经获取数据
 */
async function fetchFromSina(etfCode) {
  // 新浪财经API格式: sh563300 (上海) 或 sz563300 (深圳)
  // 563300是上海ETF，使用sh前缀
  const sinaCode = `sh${etfCode}`;
  const url = `https://stock.finance.sina.com.cn/usstock/api/json.php/US_MarketDataService.getKLineData`;

  // 新浪财经的ETF数据接口可能需要不同的URL
  // 尝试使用股票K线接口
  const stockUrl = `https://quotes.sina.cn/cn/api/jsonp_v2.php/var%20sh${etfCode}_k_${Date.now()}=/CN_MarketDataService.getKLineData`;

  try {
    // 方法1: 尝试直接获取K线数据
    const response = await axios.get(
      `https://stock.finance.sina.com.cn/usstock/api/json.php/US_MarketDataService.getKLineData`,
      {
        params: {
          symbol: sinaCode,
          scale: 240, // 日K线
          datalen: 1000, // 获取最近1000条数据
        },
        timeout: 10000,
      }
    );

    if (response.data && Array.isArray(response.data)) {
      return response.data.map((item) => ({
        日期: item.day || item.date,
        开盘: parseFloat(item.open) || 0,
        收盘: parseFloat(item.close) || 0,
        最高: parseFloat(item.high) || 0,
        最低: parseFloat(item.low) || 0,
        成交量: parseFloat(item.volume) || 0,
      }));
    }
  } catch (error) {
    // 如果失败，尝试使用东方财富接口
    throw error;
  }

  return [];
}

/**
 * 从东方财富获取数据
 */
async function fetchFromEastMoney(etfCode) {
  // 东方财富API
  // 563300是上海ETF，需要转换为6位代码
  const url = `http://push2his.eastmoney.com/api/qt/stock/kline/get`;

  try {
    const response = await axios.get(url, {
      params: {
        secid: `1.${etfCode}`, // 1表示上海，2表示深圳
        fields1: "f1,f2,f3,f4,f5,f6",
        fields2: "f51,f52,f53,f54,f55,f56,f57,f58,f59,f60,f61",
        klt: 101, // 101=日K线
        fqt: 0, // 0=不复权
        beg: "20230901", // 563300成立于2023年9月
        end: dayjs().format("YYYYMMDD"),
        lmt: 10000, // 最多10000条
      },
      timeout: 15000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    if (response.data && response.data.data && response.data.data.klines) {
      const klines = response.data.data.klines;
      return klines.map((line) => {
        const fields = line.split(",");
        return {
          日期: fields[0],
          开盘: parseFloat(fields[1]) || 0,
          收盘: parseFloat(fields[2]) || 0,
          最高: parseFloat(fields[3]) || 0,
          最低: parseFloat(fields[4]) || 0,
          成交量: parseFloat(fields[5]) || 0,
          成交额: parseFloat(fields[6]) || 0,
          振幅: parseFloat(fields[7]) || 0,
          涨跌幅: parseFloat(fields[8]) || 0,
          涨跌额: parseFloat(fields[9]) || 0,
          换手率: parseFloat(fields[10]) || 0,
        };
      });
    }
  } catch (error) {
    throw error;
  }

  return [];
}

/**
 * 从腾讯财经获取数据
 */
async function fetchFromTencent(etfCode) {
  // 腾讯财经API
  const url = `http://web.ifzq.gtimg.cn/app/kline/kline`;

  try {
    const response = await axios.get(url, {
      params: {
        param: `sh${etfCode},day,,,1000,qfq`, // sh563300,日K线,前复权,最多1000条
        _var: `kline_day_qfq`,
        r: Math.random(),
      },
      timeout: 10000,
      headers: {
        Referer: "http://finance.qq.com/",
      },
    });

    // 腾讯返回的是JavaScript代码，需要解析
    const dataStr = response.data;
    const match = dataStr.match(/\[(.*?)\]/);
    if (match) {
      const data = JSON.parse(match[0]);
      return data.map((item) => ({
        日期: item[0],
        开盘: parseFloat(item[1]) || 0,
        收盘: parseFloat(item[2]) || 0,
        最高: parseFloat(item[3]) || 0,
        最低: parseFloat(item[4]) || 0,
        成交量: parseFloat(item[5]) || 0,
      }));
    }
  } catch (error) {
    throw error;
  }

  return [];
}

/**
 * 处理数据：计算涨跌幅、排序等
 */
function processData(data) {
  if (!data || data.length === 0) return [];

  // 按日期排序（从早到晚）
  data.sort((a, b) => {
    const dateA = dayjs(a.日期);
    const dateB = dayjs(b.日期);
    return dateA.isBefore(dateB) ? -1 : dateA.isAfter(dateB) ? 1 : 0;
  });

  // 计算涨跌幅和涨跌额（如果没有的话）
  for (let i = 0; i < data.length; i++) {
    const current = data[i];
    const prev = i > 0 ? data[i - 1] : null;

    if (!current.涨跌幅 && prev && prev.收盘 && current.收盘) {
      current.涨跌幅 = (((current.收盘 - prev.收盘) / prev.收盘) * 100).toFixed(
        2
      );
      current.涨跌额 = (current.收盘 - prev.收盘).toFixed(2);
    } else if (!current.涨跌幅) {
      current.涨跌幅 = "0.00";
      current.涨跌额 = "0.00";
    }

    // 确保数值格式
    if (typeof current.涨跌幅 === "string") {
      current.涨跌幅 = parseFloat(current.涨跌幅);
    }
    if (typeof current.涨跌额 === "string") {
      current.涨跌额 = parseFloat(current.涨跌额);
    }
  }

  return data;
}

/**
 * 保存数据到文件（已废弃，现在直接保存到data.json）
 * 保留此函数以保持向后兼容性
 */
async function saveData(data, etfCode, outputFormat) {
  // 此函数已不再使用，数据直接保存到data.json
  // 保留此函数以保持向后兼容性
}

/**
 * 主函数
 */
async function main() {
  console.log("=".repeat(60));
  console.log("中证2000ETF (563300) 历史数据获取工具");
  console.log("=".repeat(60));

  // 获取数据
  const data = await fetchETFData("563300");

  if (data && data.length > 0) {
    console.log("\n" + "=".repeat(60));
    console.log("数据统计信息:");
    console.log("=".repeat(60));
    console.log(`总记录数: ${data.length}`);
    console.log(`\n数据列: ${Object.keys(data[0]).join(", ")}`);

    // 显示基本统计信息
    if (data.length > 0 && data[0].收盘) {
      const closes = data.map((d) => d.收盘).filter((v) => v > 0);
      const changes = data
        .map((d) => d.涨跌幅)
        .filter((v) => v !== undefined && v !== null);

      if (closes.length > 0) {
        console.log(`\n收盘价统计:`);
        console.log(`  最高价: ${Math.max(...closes).toFixed(2)}`);
        console.log(`  最低价: ${Math.min(...closes).toFixed(2)}`);
        console.log(
          `  平均价: ${(
            closes.reduce((a, b) => a + b, 0) / closes.length
          ).toFixed(2)}`
        );
        console.log(`  当前价: ${closes[closes.length - 1].toFixed(2)}`);
      }

      if (changes.length > 0) {
        console.log(`\n涨跌幅统计:`);
        console.log(`  最大涨幅: ${Math.max(...changes).toFixed(2)}%`);
        console.log(`  最大跌幅: ${Math.min(...changes).toFixed(2)}%`);
        console.log(
          `  平均涨跌幅: ${(
            changes.reduce((a, b) => a + b, 0) / changes.length
          ).toFixed(2)}%`
        );
      }
    }
  } else {
    console.log("\n未能成功获取数据，请检查网络连接或代码");
  }
}

// 如果直接运行此文件，执行主函数
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { fetchETFData, processData, saveData };
