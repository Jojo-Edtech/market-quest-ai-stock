const sourceLinks = [
  {
    id: "schwab-account",
    title: "Schwab International Brokerage Account",
    org: "Charles Schwab International",
    type: "券商官方",
    url: "https://international.schwab.com/us-investing-brokerage-account"
  },
  {
    id: "schwab-pricing",
    title: "Schwab Fees & Commissions",
    org: "Charles Schwab International",
    type: "券商官方",
    url: "https://international.schwab.com/pricing"
  },
  {
    id: "schwab-tax",
    title: "U.S. Tax for Foreign Investors",
    org: "Charles Schwab International",
    type: "券商官方",
    url: "https://international.schwab.com/us-taxes"
  },
  {
    id: "schwab-protection",
    title: "How We Protect Your Securities",
    org: "Charles Schwab International",
    type: "账户保护",
    url: "https://international.schwab.com/account-protection"
  },
  {
    id: "investor-orders",
    title: "Types of Orders",
    org: "Investor.gov",
    type: "监管教育",
    url: "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders"
  },
  {
    id: "investor-leverage",
    title: "Leveraged Investing Strategies",
    org: "Investor.gov",
    type: "监管教育",
    url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/leveraged-investing-strategies-know-risks-using-these-advanced-investment-tools"
  },
  {
    id: "finra-stocks",
    title: "Stocks",
    org: "FINRA",
    type: "监管教育",
    url: "https://www.finra.org/investors/investing/investment-products/stocks"
  },
  {
    id: "finra-etf",
    title: "Exchange-Traded Funds and Products",
    org: "FINRA",
    type: "监管教育",
    url: "https://www.finra.org/investors/investing/investment-products/exchange-traded-funds-and-products"
  },
  {
    id: "finra-brokerage",
    title: "Brokerage Accounts",
    org: "FINRA",
    type: "监管教育",
    url: "https://www.finra.org/investors/investing/investment-accounts/brokerage-accounts"
  },
  {
    id: "irs-dividend",
    title: "Federal Income Tax Withholding on U.S. Source Income",
    org: "IRS",
    type: "税务官方",
    url: "https://www.irs.gov/individuals/international-taxpayers/federal-income-tax-withholding-and-reporting-on-other-kinds-of-us-source-income-paid-to-nonresident-aliens"
  },
  {
    id: "irs-estate",
    title: "Some Nonresidents With U.S. Assets Must File Estate Tax Returns",
    org: "IRS",
    type: "税务官方",
    url: "https://www.irs.gov/individuals/international-taxpayers/some-nonresidents-with-us-assets-must-file-estate-tax-returns"
  },
  {
    id: "nyse-hours",
    title: "Holidays & Trading Hours",
    org: "NYSE",
    type: "交易所",
    url: "https://www.nyse.com/trade/hours-calendars"
  },
  {
    id: "sipc",
    title: "What SIPC Protects",
    org: "SIPC",
    type: "账户保护",
    url: "https://www.sipc.org/for-investors/what-sipc-protects"
  },
  {
    id: "investopedia-simulator",
    title: "Stock Market Simulator",
    org: "Investopedia",
    type: "成熟模拟器",
    url: "https://www.investopedia.com/simulator/"
  },
  {
    id: "marketwatch-vse",
    title: "Virtual Stock Exchange",
    org: "MarketWatch",
    type: "成熟模拟器",
    url: "https://www.marketwatch.com/games"
  },
  {
    id: "stocktrak-platform",
    title: "Virtual Stock Market Simulations",
    org: "StockTrak",
    type: "金融教育游戏",
    url: "https://www.stocktrak.com/"
  },
  {
    id: "how-market-works",
    title: "Free Stock Market Game",
    org: "HowTheMarketWorks",
    type: "课堂模拟游戏",
    url: "https://www.howthemarketworks.com/"
  },
  {
    id: "stock-market-game",
    title: "The Stock Market Game",
    org: "SIFMA Foundation",
    type: "学生模拟项目",
    url: "https://www.stockmarketgame.org/"
  },
  {
    id: "vanguard-orders",
    title: "Stock & ETF Order Types",
    org: "Vanguard",
    type: "券商教育",
    url: "https://investor.vanguard.com/investor-resources-education/online-trading/stock-order-types"
  },
  {
    id: "fidelity-learn",
    title: "Learning Center",
    org: "Fidelity",
    type: "券商教育",
    url: "https://www.fidelity.com/learning-center/overview"
  }
];

const sourceById = Object.fromEntries(sourceLinks.map((source) => [source.id, source]));

const benchmarkPatterns = [
  {
    product: "Investopedia Simulator",
    pattern: "虚拟资金、组合追踪、下单流程和研究工具放在同一体验里。",
    adaptation: "本站新增 100K 练习金、虚拟市场、下单票据和组合日志，让用户先纸上练习。",
    sourceId: "investopedia-simulator"
  },
  {
    product: "MarketWatch VSE",
    pattern: "用比赛、排行榜和实时反应制造练习动机，同时强调虚拟资金。",
    adaptation: "本站用 XP、徽章、任务数和模拟交易次数做轻量排行榜感，不鼓励真金白银冲动。",
    sourceId: "marketwatch-vse"
  },
  {
    product: "StockTrak / HTMW",
    pattern: "课程、模拟交易、课堂竞赛和简短测验组合在一起，适合新手持续练。",
    adaptation: "本站保留任务地图、情景决策、闪卡和开户检查，形成学习闭环。",
    sourceId: "stocktrak-platform"
  },
  {
    product: "监管/券商教育中心",
    pattern: "成熟教育页把订单、ETF、风险、账户保护和税务拆成可查阅主题。",
    adaptation: "本站把 Investor.gov、FINRA、Vanguard、SIPC、IRS 等来源整理成中文卡片。",
    sourceId: "vanguard-orders"
  }
];

const paperAssets = [
  {
    symbol: "CORE",
    name: "宽基ETF样本",
    type: "ETF",
    price: 128.4,
    move: 0.42,
    risk: "中",
    lesson: "分散单一公司风险，但仍会跟随市场波动。"
  },
  {
    symbol: "DIV",
    name: "高股息ETF样本",
    type: "ETF",
    price: 54.8,
    move: -0.18,
    risk: "中",
    lesson: "先看费用、持仓和税后股息，不只看表面股息率。"
  },
  {
    symbol: "TECH",
    name: "成长股样本",
    type: "股票",
    price: 213.6,
    move: 1.26,
    risk: "高",
    lesson: "单一公司波动更集中，需要控制仓位。"
  },
  {
    symbol: "VALUE",
    name: "成熟股样本",
    type: "股票",
    price: 86.2,
    move: -0.54,
    risk: "中",
    lesson: "估值、现金流和行业周期都要看，低波动不等于无风险。"
  },
  {
    symbol: "CASH",
    name: "现金停车位",
    type: "现金",
    price: 1,
    move: 0,
    risk: "低",
    lesson: "现金降低波动，也会带来机会成本。"
  }
];

const quests = [
  {
    id: "stock",
    area: "基础",
    xp: 18,
    title: "股票不是代码",
    summary: "股票代表公司所有权的一部分，不是保本存款。",
    task: "用一句话说清：你买的是公司权益，不是收益承诺。",
    unlock: "理解所有权后，才能讨论股价、股息和风险。",
    sourceId: "finra-stocks"
  },
  {
    id: "hours",
    area: "市场",
    xp: 16,
    title: "交易时钟",
    summary: "常规美股交易时段通常是 9:30-16:00 ET。",
    task: "记住时区差异：不要把美国东部时间和本地时间混在一起。",
    unlock: "盘前盘后更像低光环境，价差和波动都可能更难看清。",
    sourceId: "nyse-hours"
  },
  {
    id: "broker",
    area: "开户",
    xp: 20,
    title: "券商不是护身符",
    summary: "Schwab 是交易通道，不是收益保证。",
    task: "开户前先看资格、证件、费用、税务表格和账户保护。",
    unlock: "0佣金降低门槛，但不等于所有成本都是0。",
    sourceId: "schwab-account"
  },
  {
    id: "orders",
    area: "交易",
    xp: 22,
    title: "订单三兄弟",
    summary: "市价单、限价单、止损单的风险不同。",
    task: "完成订单实验室，比较不同订单在价差变化下的反馈。",
    unlock: "市价单重成交，限价单重价格，止损单触发后仍可能滑点。",
    sourceId: "investor-orders"
  },
  {
    id: "etf",
    area: "ETF",
    xp: 18,
    title: "一篮子资产",
    summary: "ETF 可以像股票一样交易，但底层通常是一篮子资产。",
    task: "解释 ETF、个股、指数的区别。",
    unlock: "ETF 可分散单一公司风险，但仍然会下跌，也有费用率。",
    sourceId: "finra-etf"
  },
  {
    id: "tax",
    area: "税务",
    xp: 20,
    title: "税务身份关",
    summary: "非美国投资者要理解 W-8BEN、股息预扣税和遗产税风险。",
    task: "在信息库搜索 W-8BEN，并读完税务相关条目。",
    unlock: "高股息要看税后结果，资产变大前要理解遗产税门槛。",
    sourceId: "schwab-tax"
  },
  {
    id: "protection",
    area: "保护",
    xp: 16,
    title: "SIPC 不保价格",
    summary: "账户保护不等于市场亏损保险。",
    task: "搜索 SIPC，确认它保护的不是股价下跌。",
    unlock: "券商失败风险和市场波动风险，是两类完全不同的问题。",
    sourceId: "sipc"
  },
  {
    id: "risk",
    area: "风险",
    xp: 24,
    title: "先活下来",
    summary: "保证金、期权和频繁短线不适合小白一开始碰。",
    task: "完成纸上组合沙盘，看看现金、ETF、个股比例如何改变风险提示。",
    unlock: "学习阶段的胜利不是赚快钱，而是避免一次错误把自己踢出牌桌。",
    sourceId: "investor-leverage"
  }
];

const scenarios = [
  {
    id: "hot-stock",
    title: "朋友说某只股票今晚会涨",
    prompt: "你还没有读财报，也不知道公司业务，只看到群里很多人转发。",
    options: [
      {
        text: "先不买，记录理由，查公司业务、估值和风险。",
        quality: "best",
        feedback: "好选择。小白最先练的是延迟行动和建立证据，不是追热度。",
        xp: 18
      },
      {
        text: "用一半资金冲进去，错过就太可惜了。",
        quality: "risky",
        feedback: "风险过高。这是典型的听消息追涨，仓位也太大。",
        xp: 4
      },
      {
        text: "开盘前用市价单买入，越快越好。",
        quality: "risky",
        feedback: "盘前流动性和价差可能更差，市价单也不保证成交价格。",
        xp: 6
      }
    ]
  },
  {
    id: "first-order",
    title: "你准备下第一笔模拟买入",
    prompt: "标的当前参考价 100，盘前价差偏大，你只是想练习订单流程。",
    options: [
      {
        text: "用小额限价单练习，并写下为什么设置这个价格。",
        quality: "best",
        feedback: "好选择。训练目标是理解机制，不是追求立刻成交。",
        xp: 16
      },
      {
        text: "市价单全仓买入，先成交再说。",
        quality: "risky",
        feedback: "这会把价格控制交出去，也把仓位风险放大。",
        xp: 4
      },
      {
        text: "先切到订单实验室，比较市价单和限价单。",
        quality: "best",
        feedback: "好选择。先模拟，再行动，是小白最稳的节奏。",
        xp: 14
      }
    ]
  },
  {
    id: "dividend",
    title: "你看到一个高股息 ETF",
    prompt: "页面上写着股息率很高，但你是非美国投资者，还没理解预扣税。",
    options: [
      {
        text: "先查股息预扣税、费用率和持仓，再看税后收益。",
        quality: "best",
        feedback: "正确。跨境投资不能只看表面股息率。",
        xp: 18
      },
      {
        text: "股息率高就是稳定现金流，直接买。",
        quality: "risky",
        feedback: "高股息不等于低风险，也不等于税后收益更好。",
        xp: 5
      },
      {
        text: "只看过去一年收益率，不看费用和税务。",
        quality: "risky",
        feedback: "过去收益不是未来保证，费用和税务会影响真实体验。",
        xp: 5
      }
    ]
  },
  {
    id: "margin",
    title: "券商提示你可开通保证金",
    prompt: "你刚开户，还没有完整经历过一次市场下跌。",
    options: [
      {
        text: "先保持现金账户，暂不开通复杂权限。",
        quality: "best",
        feedback: "稳。保证金会放大亏损，新手先学基础资产和订单。",
        xp: 18
      },
      {
        text: "开通后马上借钱买更多，因为本金太少。",
        quality: "risky",
        feedback: "本金少不是使用杠杆的理由。借钱投资会放大错误。",
        xp: 3
      },
      {
        text: "先读保证金规则和强平风险，再决定是否需要。",
        quality: "best",
        feedback: "好选择。先理解规则，再决定是否使用工具。",
        xp: 14
      }
    ]
  }
];

const flashcards = [
  ["股票", "公司所有权的一部分，收益和本金都不保证。"],
  ["ETF", "一篮子资产，可以像股票一样在交易所买卖。"],
  ["指数", "衡量一组股票表现的参考标准，不等于具体产品。"],
  ["市价单", "追求立即成交，但不保证最终成交价格。"],
  ["限价单", "控制成交价格，但可能无法成交。"],
  ["价差", "买一价和卖一价之间的距离，越大越要小心。"],
  ["W-8BEN", "非美国个人常用的税务身份声明文件。"],
  ["SIPC", "处理券商失败时客户资产问题，不保护市场亏损。"],
  ["保证金", "向券商借钱投资，会放大收益和亏损。"],
  ["遗产税", "非美国投资者持有美国所在地资产时需要提前理解。"]
];

const libraryEntries = [
  {
    title: "Schwab 国际账户能交易什么",
    category: "开户",
    sourceId: "schwab-account",
    summary: "Schwab One International Account 面向许多国际投资者，可用于交易美国股票、期权、ETF 和债券等。",
    takeaway: "开户前先确认地区、证件、税务身份和出入金方式。",
    tags: ["Schwab", "国际账户", "开户"]
  },
  {
    title: "0佣金不等于全部免费",
    category: "开户",
    sourceId: "schwab-pricing",
    summary: "上市股票和 ETF 在线交易可为 US$0，但期权、OTC、ADR、人工服务和监管费用仍可能存在。",
    takeaway: "看费用表时要看例外项和产品类型。",
    tags: ["0佣金", "费用", "ADR"]
  },
  {
    title: "常规交易时段",
    category: "交易",
    sourceId: "nyse-hours",
    summary: "NYSE 核心交易时段为美国东部时间 9:30 到 16:00。",
    takeaway: "盘前盘后不是更高级，只是流动性和风险不同。",
    tags: ["交易时段", "盘前盘后", "NYSE"]
  },
  {
    title: "市价单与限价单",
    category: "交易",
    sourceId: "investor-orders",
    summary: "市价单通常保证执行但不保证价格；限价单控制价格但不保证成交。",
    takeaway: "新手应先理解买卖价差和订单有效期。",
    tags: ["市价单", "限价单", "订单"]
  },
  {
    title: "ETF 是集合投资工具",
    category: "ETF",
    sourceId: "finra-etf",
    summary: "ETF 与共同基金一样是集合投资工具，但 ETF 份额可像股票一样在交易日内买卖。",
    takeaway: "ETF 可分散风险，但不保本，也要看费用率。",
    tags: ["ETF", "费用率", "分散"]
  },
  {
    title: "股息可能被预扣税",
    category: "税务",
    sourceId: "irs-dividend",
    summary: "美国来源股息支付给非居民外国人时，通常可能按 30% 或较低协定税率预扣。",
    takeaway: "高股息要看税后结果，不只看股息率。",
    tags: ["股息", "预扣税", "W-8BEN"]
  },
  {
    title: "美国遗产税门槛",
    category: "税务",
    sourceId: "irs-estate",
    summary: "非居民非美国公民去世时，美国所在地资产超过 US$60,000 可能触发 Form 706-NA 申报要求。",
    takeaway: "资产变大前就要了解，不是以后再说的小事。",
    tags: ["遗产税", "US$60,000", "706-NA"]
  },
  {
    title: "保证金会放大亏损",
    category: "风险",
    sourceId: "finra-brokerage",
    summary: "保证金账户让投资者向券商借钱买证券，也带来显著风险，可能亏损超过已存入资金。",
    takeaway: "刚开始学美股时，不要把借钱投资当作普通按钮。",
    tags: ["保证金", "借钱投资", "风险"]
  },
  {
    title: "SIPC 不是市场亏损保险",
    category: "保护",
    sourceId: "sipc",
    summary: "SIPC 重点是券商财务失败时客户资产问题，不保护股票和 ETF 的价格下跌。",
    takeaway: "账户保护和市场风险是两回事。",
    tags: ["SIPC", "账户保护", "市场风险"]
  }
];

const checklist = [
  ["我知道股票、ETF、指数的区别", "能说清楚自己买的是公司、篮子还是参照物。"],
  ["我理解市价单、限价单和止损单", "知道成交速度、价格控制和触发机制的取舍。"],
  ["我看过券商官方费用页面", "知道 0佣金 不等于全部免费。"],
  ["我知道 W-8BEN 是什么", "理解它是税务身份文件。"],
  ["我知道股息可能被预扣税", "不会只看表面股息率。"],
  ["我知道 SIPC 不保护市场下跌", "能区分券商失败风险和市场风险。"],
  ["我有应急现金", "不会把短期要用的钱投入高波动资产。"],
  ["我不准备一开始碰保证金或期权", "先把基础资产和订单规则学清楚。"]
];

const badges = [
  { id: "starter", title: "入门旅人", rule: () => state.completedQuests.size >= 1 },
  { id: "order", title: "订单见习生", rule: () => state.completedQuests.has("orders") },
  { id: "risk", title: "风险雷达", rule: () => state.completedQuests.has("risk") || state.bestScenarios >= 2 },
  { id: "tax", title: "税务提醒器", rule: () => state.completedQuests.has("tax") },
  { id: "flash", title: "术语快手", rule: () => state.knownFlash.size >= 5 },
  { id: "paper", title: "纸上操盘手", rule: () => state.executedTrades >= 1 },
  { id: "ready", title: "开户冷静派", rule: () => state.checks.size >= 6 }
];

const storageKey = "market_quest_v1";
let state = loadState();

function loadState() {
  const fallback = {
    xp: 0,
    completedQuests: [],
    scenarioAnswers: {},
    knownFlash: [],
    checks: [],
    flashIndex: 0,
    flashOpen: false,
    scenarioIndex: 0,
    orderType: "market",
    tradeSide: "buy",
    tradeSymbol: "CORE",
    tradeQty: 5,
    virtualCash: 100000,
    positions: {},
    tradeLog: [],
    executedTrades: 0,
    libraryFilter: "全部",
    bestScenarios: 0
  };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey)) || fallback;
    return {
      ...fallback,
      ...stored,
      completedQuests: new Set(stored.completedQuests || []),
      knownFlash: new Set(stored.knownFlash || []),
      checks: new Set(stored.checks || []),
      positions: stored.positions || {},
      tradeLog: stored.tradeLog || []
    };
  } catch {
    return {
      ...fallback,
      completedQuests: new Set(),
      knownFlash: new Set(),
      checks: new Set(),
      positions: {},
      tradeLog: []
    };
  }
}

function saveState() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      ...state,
      completedQuests: Array.from(state.completedQuests),
      knownFlash: Array.from(state.knownFlash),
      checks: Array.from(state.checks)
    })
  );
}

function addXp(amount, reason) {
  state.xp += amount;
  saveState();
  renderPlayer();
  showToast(`+${amount} XP · ${reason}`);
}

function levelFromXp(xp) {
  return Math.floor(xp / 100) + 1;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 1700);
}

function sourceLink(sourceId) {
  const source = sourceById[sourceId];
  if (!source) return "";
  return `<a class="source-link" href="${source.url}" target="_blank" rel="noreferrer">${source.org}：${source.title}</a>`;
}

function money(value) {
  return `$${Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

function getPaperAsset(symbol) {
  return paperAssets.find((asset) => asset.symbol === symbol) || paperAssets[0];
}

function renderPlayer() {
  const level = levelFromXp(state.xp);
  const progress = state.xp % 100;
  document.getElementById("playerLevel").textContent = `Lv.${level}`;
  document.getElementById("xpProgress").style.width = `${progress}%`;
  document.getElementById("xpCopy").textContent = `${progress} / 100 XP · 累计 ${state.xp} XP`;
  document.getElementById("completedQuestCount").textContent = state.completedQuests.size;
  document.getElementById("scenarioWinCount").textContent = state.bestScenarios;
  document.getElementById("knownFlashCount").textContent = state.knownFlash.size;
  document.getElementById("paperTradeCount").textContent = state.executedTrades;
  renderBadges();
  renderReadiness();
}

function renderBenchmarks() {
  const root = document.getElementById("benchmarkGrid");
  root.innerHTML = benchmarkPatterns
    .map(
      (item) => `
        <article class="pattern-card">
          <span class="pill">${item.product}</span>
          <h3>${item.pattern}</h3>
          <p>${item.adaptation}</p>
          ${sourceLink(item.sourceId)}
        </article>
      `
    )
    .join("");
}

function renderBadges() {
  const root = document.getElementById("badgeWall");
  root.innerHTML = badges
    .map((badge) => {
      const earned = badge.rule();
      return `
        <div class="badge ${earned ? "is-earned" : ""}">
          <strong>${badge.title}</strong>
          <span>${earned ? "已获得" : "未解锁"}</span>
        </div>
      `;
    })
    .join("");
}

function renderQuests() {
  const root = document.getElementById("questGrid");
  root.innerHTML = quests
    .map((quest) => {
      const complete = state.completedQuests.has(quest.id);
      return `
        <article class="quest-card ${complete ? "is-complete" : ""}" id="quest-${quest.id}">
          <div class="quest-top">
            <span class="pill">${quest.area}</span>
            <span class="pill ${complete ? "green" : "gold"}">${complete ? "已完成" : `${quest.xp} XP`}</span>
          </div>
          <div>
            <h3>${quest.title}</h3>
            <p>${quest.summary}</p>
          </div>
          <div class="feedback-box">
            <strong>通关动作</strong>
            <span>${quest.task}</span>
          </div>
          <p>${quest.unlock}</p>
          ${sourceLink(quest.sourceId)}
          <button class="primary-button quest-action" type="button" data-complete-quest="${quest.id}">
            ${complete ? "再看一次" : "完成任务"}
          </button>
        </article>
      `;
    })
    .join("");
}

function renderScenario() {
  const index = state.scenarioIndex % scenarios.length;
  const scenario = scenarios[index];
  const selected = state.scenarioAnswers[scenario.id];
  document.getElementById("scenarioCard").innerHTML = `
    <span class="pill">${index + 1} / ${scenarios.length}</span>
    <h3>${scenario.title}</h3>
    <p>${scenario.prompt}</p>
    <div class="scenario-options">
      ${scenario.options
        .map((option, optionIndex) => {
          const picked = selected === optionIndex;
          const klass = selected === undefined ? "" : option.quality === "best" ? "is-best" : picked ? "is-risky" : "";
          return `
            <button class="scenario-option ${klass}" type="button" data-scenario="${scenario.id}" data-option="${optionIndex}">
              ${option.text}
            </button>
          `;
        })
        .join("")}
    </div>
    ${
      selected === undefined
        ? ""
        : `<div class="feedback-box"><strong>${scenario.options[selected].quality === "best" ? "稳健判断" : "风险提醒"}</strong><span>${scenario.options[selected].feedback}</span></div>`
    }
  `;
}

function nextScenario() {
  state.scenarioIndex = (state.scenarioIndex + 1) % scenarios.length;
  saveState();
  renderScenario();
  document.getElementById("coachTitle").textContent = "新场景已加载";
  document.getElementById("coachCopy").textContent = "先判断风险，再想动作。";
}

function renderFlashcard() {
  const card = flashcards[state.flashIndex % flashcards.length];
  const known = state.knownFlash.has(card[0]);
  const root = document.getElementById("flashCard");
  root.classList.toggle("is-known", known);
  root.innerHTML = `
    <div>
      <span class="pill">${state.flashIndex + 1} / ${flashcards.length}</span>
      <h3>${card[0]}</h3>
      <p>${state.flashOpen ? card[1] : "点击或按按钮翻开解释"}</p>
      ${known ? `<div class="pill green">已掌握</div>` : ""}
    </div>
  `;
}

function moveFlash(direction) {
  state.flashIndex = (state.flashIndex + direction + flashcards.length) % flashcards.length;
  state.flashOpen = false;
  saveState();
  renderFlashcard();
}

function renderLibrary() {
  const root = document.getElementById("libraryGrid");
  const filters = ["全部", "开户", "交易", "ETF", "税务", "风险", "保护"];
  const query = document.getElementById("globalSearch")?.value.trim().toLowerCase() || "";
  const active = state.libraryFilter || "全部";
  document.getElementById("libraryFilterBar").innerHTML = filters
    .map(
      (filter) => `
        <button class="filter-chip ${active === filter ? "is-active" : ""}" type="button" data-library-filter="${filter}">
          ${filter}
        </button>
      `
    )
    .join("");

  const visible = libraryEntries.filter((entry) => {
    const source = sourceById[entry.sourceId];
    const filterMatch = active === "全部" || entry.category === active;
    const haystack = [entry.title, entry.summary, entry.takeaway, entry.tags.join(" "), source?.org || ""]
      .join(" ")
      .toLowerCase();
    return filterMatch && (!query || haystack.includes(query));
  });

  root.innerHTML = visible
    .map((entry) => {
      const source = sourceById[entry.sourceId];
      return `
        <article class="library-card">
          <div class="library-meta">
            <span class="pill">${entry.category}</span>
            <span class="tag">${source?.type || "来源"}</span>
          </div>
          <h3>${entry.title}</h3>
          <p>${entry.summary}</p>
          <div class="takeaway">
            <strong>小白要点</strong>
            <span>${entry.takeaway}</span>
          </div>
          <div class="terms-strip">
            ${entry.tags.map((tag) => `<span class="term-chip">${tag}</span>`).join("")}
          </div>
          ${sourceLink(entry.sourceId)}
        </article>
      `;
    })
    .join("");

  renderTerms(query);
}

function renderTerms(query = "") {
  const root = document.getElementById("termsStrip");
  const visible = flashcards.filter(([term, copy]) => {
    const haystack = `${term} ${copy}`.toLowerCase();
    return !query || haystack.includes(query);
  });
  root.innerHTML = visible.map(([term, copy]) => `<span class="term-chip">${term}：${copy}</span>`).join("");
}

function renderChecklist() {
  const root = document.getElementById("checkList");
  root.innerHTML = checklist
    .map(
      ([title, copy], index) => `
        <label class="check-item">
          <input type="checkbox" data-check="${index}" ${state.checks.has(index) ? "checked" : ""} />
          <span>
            <strong>${title}</strong>
            <span>${copy}</span>
          </span>
        </label>
      `
    )
    .join("");
  renderReadiness();
}

function renderReadiness() {
  const total = checklist.length;
  const checked = state.checks.size;
  const questScore = Math.min(40, state.completedQuests.size * 5);
  const checkScore = Math.round((checked / total) * 45);
  const scenarioScore = Math.min(15, state.bestScenarios * 5);
  const percent = Math.min(100, questScore + checkScore + scenarioScore);
  document.getElementById("readyScore").textContent = `${percent}%`;
  if (percent >= 85) {
    document.getElementById("readyTitle").textContent = "基础意识很稳";
    document.getElementById("readyCopy").textContent = "你已经覆盖大部分基础问题。真实开户前仍要核对官方文件和税务身份。";
  } else if (percent >= 55) {
    document.getElementById("readyTitle").textContent = "快成型了";
    document.getElementById("readyCopy").textContent = "继续补订单、税务和风险保护，会更接近可行动状态。";
  } else {
    document.getElementById("readyTitle").textContent = "先完成训练";
    document.getElementById("readyCopy").textContent = "完成任务、情景题和检查项后，再考虑开户动作。";
  }
}

function positionQuantity(symbol) {
  return Number(state.positions[symbol] || 0);
}

function portfolioMarketValue() {
  return paperAssets.reduce((sum, asset) => sum + positionQuantity(asset.symbol) * asset.price, 0);
}

function renderPaperTrading() {
  document.getElementById("marketTable").innerHTML = paperAssets
    .map((asset) => {
      const moveClass = asset.move >= 0 ? "green" : "gold";
      const movePrefix = asset.move > 0 ? "+" : "";
      return `
        <div class="market-row">
          <div>
            <strong>${asset.symbol}</strong>
            <small>${asset.type} · 风险${asset.risk}</small>
          </div>
          <div>
            <strong>${asset.name}</strong>
            <small>${asset.lesson}</small>
          </div>
          <div class="market-price">
            ${money(asset.price)}
            <span class="${moveClass}">${movePrefix}${asset.move}%</span>
          </div>
        </div>
      `;
    })
    .join("");

  const symbolSelect = document.getElementById("tradeSymbol");
  symbolSelect.innerHTML = paperAssets
    .map((asset) => `<option value="${asset.symbol}">${asset.symbol} · ${asset.name}</option>`)
    .join("");
  symbolSelect.value = state.tradeSymbol;
  document.getElementById("tradeQty").value = state.tradeQty;
  document.querySelectorAll("[data-side]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.side === state.tradeSide);
  });

  renderTradePreview();
  renderPaperPortfolio();
}

function renderTradePreview() {
  const asset = getPaperAsset(state.tradeSymbol);
  const qty = Math.max(1, Number(state.tradeQty || 1));
  const gross = asset.price * qty;
  const available = positionQuantity(asset.symbol);
  const sideCopy = state.tradeSide === "buy" ? "买入" : "卖出";
  const affordability =
    state.tradeSide === "buy"
      ? gross <= state.virtualCash
        ? "现金足够。"
        : "现金不足，先减少数量或选择更低价格的模拟标的。"
      : qty <= available
        ? "持仓足够。"
        : `当前只持有 ${available} 份，不能卖出更多。`;
  document.getElementById("tradePreview").innerHTML = `
    <strong>${sideCopy} ${qty} 份 ${asset.symbol}</strong>
    <p>模拟成交金额 ${money(gross)}。${affordability} ${asset.lesson}</p>
  `;
}

function renderPaperPortfolio() {
  const marketValue = portfolioMarketValue();
  const totalValue = state.virtualCash + marketValue;
  document.getElementById("portfolioSummary").innerHTML = `
    <span>现金<strong>${money(state.virtualCash)}</strong></span>
    <span>持仓市值<strong>${money(marketValue)}</strong></span>
    <span>总资产<strong>${money(totalValue)}</strong></span>
  `;

  const rows = paperAssets
    .filter((asset) => positionQuantity(asset.symbol) > 0)
    .map((asset) => {
      const qty = positionQuantity(asset.symbol);
      return `
        <div class="portfolio-row">
          <div>
            <strong>${asset.symbol}</strong>
            <small>${qty} 份</small>
          </div>
          <div>
            <strong>${asset.name}</strong>
            <small>${asset.type} · 风险${asset.risk}</small>
          </div>
          <div class="portfolio-value">${money(qty * asset.price)}</div>
        </div>
      `;
    });

  document.getElementById("portfolioTable").innerHTML =
    rows.length > 0
      ? rows.join("")
      : `<div class="portfolio-row"><div><strong>空仓</strong><small>先做一笔纸上交易</small></div><div><strong>练习目标</strong><small>观察现金和仓位如何变化</small></div><div class="portfolio-value">${money(0)}</div></div>`;

  document.getElementById("tradeLog").innerHTML =
    state.tradeLog.length > 0
      ? state.tradeLog
          .slice(0, 6)
          .map(
            (item) => `
              <div class="log-row">
                <strong>${item.side === "buy" ? "买入" : "卖出"} ${item.symbol}</strong>
                <small>${item.qty} 份 · ${money(item.value)} · ${item.note}</small>
              </div>
            `
          )
          .join("")
      : `<div class="log-row"><strong>暂无日志</strong><small>执行后会留下复盘记录。</small></div>`;
}

function executePaperTrade() {
  const asset = getPaperAsset(state.tradeSymbol);
  const qty = Math.max(1, Number(state.tradeQty || 1));
  const value = asset.price * qty;
  const held = positionQuantity(asset.symbol);
  if (state.tradeSide === "buy" && value > state.virtualCash) {
    showToast("现金不足，先减少数量");
    return;
  }
  if (state.tradeSide === "sell" && qty > held) {
    showToast("持仓不足，不能卖出更多");
    return;
  }

  if (state.tradeSide === "buy") {
    state.virtualCash = Number((state.virtualCash - value).toFixed(2));
    state.positions[asset.symbol] = held + qty;
  } else {
    state.virtualCash = Number((state.virtualCash + value).toFixed(2));
    const nextQty = held - qty;
    if (nextQty > 0) state.positions[asset.symbol] = nextQty;
    else delete state.positions[asset.symbol];
  }
  state.executedTrades += 1;
  state.tradeLog.unshift({
    side: state.tradeSide,
    symbol: asset.symbol,
    qty,
    value,
    note: asset.risk === "高" ? "高风险仓位要写理由" : "记录交易前假设"
  });
  state.tradeLog = state.tradeLog.slice(0, 10);
  saveState();
  if (state.executedTrades === 1) addXp(14, "完成第一笔纸上交易");
  renderPaperTrading();
  renderPlayer();
  showToast("纸上交易已记录");
}

function renderOrderLab() {
  document.querySelectorAll("[data-order]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.order === state.orderType);
  });
  const current = Number(document.getElementById("currentPrice").value || 100);
  const target = Number(document.getElementById("targetPrice").value || 98);
  const spread = Number(document.getElementById("spreadLevel").value || 2);
  const spreadCost = (current * spread * 0.0018).toFixed(2);
  let title = "价格控制较弱";
  let copy = `市价单重在成交。当前价差感为 ${spread}/5，模拟滑点提示约 $${spreadCost}。盘前盘后或流动性差时要更小心。`;
  if (state.orderType === "limit") {
    title = target >= current ? "可能较快成交" : "可能等待成交";
    copy =
      target >= current
        ? "买入限价高于或接近参考价，可能较快成交，但仍要看实时卖盘。"
        : "买入限价低于参考价，可以控制最高价格，但可能一直不成交。";
  }
  if (state.orderType === "stop") {
    title = "触发不是保护罩";
    copy = "止损单触发后可能变成市价单。价格跳空或流动性差时，最终成交价仍可能偏离预期。";
  }
  document.getElementById("orderResult").innerHTML = `<strong>${title}</strong><p>${copy}</p>`;
}

function renderPortfolioLab() {
  const cash = Number(document.getElementById("cashAlloc").value);
  const etf = Number(document.getElementById("etfAlloc").value);
  const stock = Number(document.getElementById("stockAlloc").value);
  const total = cash + etf + stock;
  const risk = Math.max(0, Math.min(100, Math.round(stock * 0.8 + etf * 0.35 - cash * 0.08)));
  const rows = [
    ["现金", cash, "var(--green)"],
    ["宽基ETF", etf, "var(--blue)"],
    ["单一个股", stock, "var(--coral)"]
  ];
  document.getElementById("allocationBars").innerHTML = rows
    .map(
      ([label, value, color]) => `
        <div class="allocation-row">
          <span>${label}</span>
          <div class="bar"><span style="width:${Math.min(100, value)}%; background:${color}"></span></div>
          <span>${value}%</span>
        </div>
      `
    )
    .join("");
  const balanceCopy = total === 100 ? "比例合计刚好 100%。" : `当前合计 ${total}%，请先把比例调到 100%。`;
  const riskCopy =
    risk >= 70
      ? "风险感偏高：单一个股或高波动资产占比太高。"
      : risk >= 40
        ? "风险感中等：适合继续检查资金用途和持有期限。"
        : "风险感较低：现金和分散资产占比较高，但仍不代表保本。";
  document.getElementById("portfolioResult").innerHTML = `<strong>风险感 ${risk}/100</strong><p>${balanceCopy} ${riskCopy}</p>`;
}

function renderSources() {
  document.getElementById("sourceGrid").innerHTML = sourceLinks
    .map(
      (source) => `
        <a href="${source.url}" target="_blank" rel="noreferrer">
          <span>${source.org}</span>
          <strong>${source.title}</strong>
          <small>${source.type}</small>
        </a>
      `
    )
    .join("");
}

function bindEvents() {
  document.getElementById("questGrid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-complete-quest]");
    if (!button) return;
    const id = button.dataset.completeQuest;
    const quest = quests.find((item) => item.id === id);
    if (!quest) return;
    if (!state.completedQuests.has(id)) {
      state.completedQuests.add(id);
      addXp(quest.xp, quest.title);
    }
    saveState();
    renderQuests();
    renderPlayer();
  });

  document.getElementById("scenarioCard").addEventListener("click", (event) => {
    const button = event.target.closest("[data-scenario]");
    if (!button) return;
    const scenario = scenarios.find((item) => item.id === button.dataset.scenario);
    const optionIndex = Number(button.dataset.option);
    if (!scenario) return;
    const firstAnswer = state.scenarioAnswers[scenario.id] === undefined;
    state.scenarioAnswers[scenario.id] = optionIndex;
    const option = scenario.options[optionIndex];
    if (firstAnswer) {
      if (option.quality === "best") state.bestScenarios += 1;
      addXp(option.xp, option.quality === "best" ? "稳健决策" : "风险复盘");
    }
    document.getElementById("coachTitle").textContent = option.quality === "best" ? "判断不错" : "这里要慢一点";
    document.getElementById("coachCopy").textContent = option.feedback;
    saveState();
    renderScenario();
    renderPlayer();
  });

  document.getElementById("nextScenario").addEventListener("click", nextScenario);

  document.getElementById("flashCard").addEventListener("click", () => {
    state.flashOpen = !state.flashOpen;
    saveState();
    renderFlashcard();
  });
  document.getElementById("flipFlash").addEventListener("click", () => {
    state.flashOpen = !state.flashOpen;
    saveState();
    renderFlashcard();
  });
  document.getElementById("prevFlash").addEventListener("click", () => moveFlash(-1));
  document.getElementById("nextFlash").addEventListener("click", () => moveFlash(1));
  document.getElementById("knowFlash").addEventListener("click", () => {
    const term = flashcards[state.flashIndex][0];
    if (!state.knownFlash.has(term)) {
      state.knownFlash.add(term);
      addXp(8, `掌握 ${term}`);
    }
    state.flashOpen = true;
    saveState();
    renderFlashcard();
    renderPlayer();
  });

  document.getElementById("orderType").addEventListener("click", (event) => {
    const button = event.target.closest("[data-order]");
    if (!button) return;
    state.orderType = button.dataset.order;
    saveState();
    renderOrderLab();
  });
  ["currentPrice", "targetPrice", "spreadLevel"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderOrderLab);
  });
  ["cashAlloc", "etfAlloc", "stockAlloc"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderPortfolioLab);
  });

  document.getElementById("tradeSide").addEventListener("click", (event) => {
    const button = event.target.closest("[data-side]");
    if (!button) return;
    state.tradeSide = button.dataset.side;
    saveState();
    renderPaperTrading();
  });
  document.getElementById("tradeSymbol").addEventListener("change", (event) => {
    state.tradeSymbol = event.target.value;
    saveState();
    renderTradePreview();
  });
  document.getElementById("tradeQty").addEventListener("input", (event) => {
    state.tradeQty = Math.max(1, Number(event.target.value || 1));
    saveState();
    renderTradePreview();
  });
  document.getElementById("executeTrade").addEventListener("click", executePaperTrade);

  document.getElementById("globalSearch").addEventListener("input", renderLibrary);
  document.getElementById("libraryFilterBar").addEventListener("click", (event) => {
    const button = event.target.closest("[data-library-filter]");
    if (!button) return;
    state.libraryFilter = button.dataset.libraryFilter;
    saveState();
    renderLibrary();
  });

  document.getElementById("checkList").addEventListener("change", (event) => {
    const input = event.target.closest("[data-check]");
    if (!input) return;
    const index = Number(input.dataset.check);
    const wasChecked = state.checks.has(index);
    if (input.checked) state.checks.add(index);
    else state.checks.delete(index);
    if (input.checked && !wasChecked) addXp(5, "完成检查项");
    saveState();
    renderReadiness();
    renderBadges();
  });

  document.getElementById("resetGame").addEventListener("click", () => {
    localStorage.removeItem(storageKey);
    state = loadState();
    renderAll();
    showToast("游戏进度已重置");
  });
}

function renderAll() {
  renderPlayer();
  renderBenchmarks();
  renderQuests();
  renderScenario();
  renderFlashcard();
  renderLibrary();
  renderChecklist();
  renderPaperTrading();
  renderOrderLab();
  renderPortfolioLab();
  renderSources();
}

renderAll();
bindEvents();
