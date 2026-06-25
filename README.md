# Market Quest 小白美股训练场

一个给美股新手的互动自学静态站点。它把成熟投资教育产品常见的学习机制组合在一起：任务地图、XP 徽章、情景决策、术语闪卡、虚拟账户、订单实验室、开户前检查和官方资料库。

## 设计参考

本项目参考的是成熟产品的学习结构，不复制品牌、界面或文案。

- Investopedia Simulator：虚拟资金、组合追踪、交易票据和研究工具。
- MarketWatch Virtual Stock Exchange：游戏化竞赛、排行榜和虚拟现金边界。
- StockTrak / HowTheMarketWorks：课程、模拟交易、课堂竞赛和简短测验结合。
- Investor.gov、FINRA、Vanguard、SIPC、IRS：订单、ETF、账户保护、税务和风险教育内容。

## 本地打开

这是纯静态网站，可以直接打开 `index.html`，也可以用本地服务器预览：

```bash
python3 -m http.server 4173
```

然后访问 `http://localhost:4173`。

## GitHub Pages 部署

这是纯静态站点，使用 GitHub Pages 的分支发布即可：

1. 把本项目推送到 GitHub 仓库的 `main` 分支。
2. 在 GitHub 仓库设置里启用 Pages，Source 选择 `Deploy from a branch`。
3. Branch 选择 `main`，目录选择 `/ (root)`。
4. 每次推送到 `main` 后会自动发布静态站点。

## 边界

本站只做教育和模拟训练，不提供个股推荐、收益承诺、税务意见或法律意见。真实开户、跨境汇款、税务身份、遗产税和交易规则请以官方最新页面和专业意见为准。
