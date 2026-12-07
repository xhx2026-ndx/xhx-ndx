// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-07",
  "headline": "AI抛售：费半跌6.4%、NDX跌2.59%；非农-6000人但加息96.9%；油轮爆炸油价反跌。",
  "summary": "12-04 NDX26895.39、SOXX137.60、SQQQ44.74；10Y5.010%、30Y5.367%；WTI83.15、布油91.63；12-08/09 FOMC。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "12月大概率加25bp至4%-4.25%。",
          "prev": "现3.75%-4.00%。",
          "time": "2026-12-04",
          "meaning": "银行隔夜利率，所有利率的地基。",
          "impact": "12-08/09开会。",
          "signal": "restrictive",
          "source": "大河财立方",
          "sourceTime": "12-05"
        },
        {
          "key": "hike_prob",
          "name": "12月加息概率",
          "value": "96.9%（加25bp），50bp押注归零",
          "prev": "12-04为91.5%加25bp。",
          "time": "2026-12-04",
          "meaning": "期货反推的加息可能性。",
          "impact": "2027加息押注三次降两次。",
          "signal": "restrictive",
          "source": "中新经纬·新浪",
          "sourceTime": "12-05"
        },
        {
          "name": "美联储官员表态",
          "value": "静默期无新表态；哈塞特称看不出加息动力。",
          "prev": "特朗普称沃什来电、强调该降息。",
          "time": "2026-12-05",
          "meaning": "哈塞特是白宫顾问，不是联储票委。",
          "impact": "政策看12-08/09决议。",
          "signal": "neutral",
          "source": "华尔街见闻",
          "sourceTime": "12-05"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "5.010%（12-04纽约尾盘）",
          "prev": "5.0744%（12-03尾盘）",
          "time": "2026-12-04尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "仍在5%上方。",
          "signal": "restrictive",
          "source": "大河财立方",
          "sourceTime": "12-05"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.367%（12-04纽约尾盘）",
          "prev": "5.4151%（12-03尾盘）",
          "time": "2026-12-04尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "与10Y同向回落。",
          "signal": "restrictive",
          "source": "大河财立方",
          "sourceTime": "12-05"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y5.010%、2Y4.794%（12-04尾盘）",
          "prev": "12-03为5.0744%、4.8581%。",
          "time": "2026-12-04尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约22bp。",
          "signal": "neutral",
          "source": "大河财立方",
          "sourceTime": "12-05"
        }
      ]
    },
    {
      "name": "通胀与就业",
      "items": [
        {
          "key": "nfp",
          "name": "非农就业（11月）",
          "value": "-6000人（预期+9万）",
          "prev": "9-10月合计下修7.8万",
          "time": "2026-12-04公布",
          "meaning": "最重要月度就业数据。",
          "impact": "失业率4.0%、时薪同比3.0%。",
          "signal": "supportive",
          "source": "中新经纬·网易",
          "sourceTime": "12-05"
        },
        {
          "name": "失业率（11月）",
          "value": "4.0%",
          "prev": "4.1%（10月）",
          "time": "2026-12-04公布",
          "meaning": "找得到工作的人占比。",
          "impact": "劳动参与率降至61.8%。",
          "signal": "neutral",
          "source": "网易财经",
          "sourceTime": "12-05"
        },
        {
          "key": "adp",
          "name": "ADP就业（11月）",
          "value": "+7.6万（预期+8万）",
          "prev": "10月修正+6.7万",
          "time": "2026-12-02公布",
          "meaning": "私营部门就业，非农前瞻。",
          "impact": "非农已出，仅作对比。",
          "signal": "neutral",
          "source": "基金报/新浪",
          "sourceTime": "12-03"
        },
        {
          "key": "pce",
          "name": "核心 PCE（10月）",
          "value": "同比3.3%（预期3.2%）、环比0.3%",
          "prev": "9月同比3.1%",
          "time": "2026-11-25公布",
          "meaning": "美联储最看重的通胀指标，目标2%。",
          "impact": "仍远高于2%。",
          "signal": "risk",
          "source": "中新经纬/BEA",
          "sourceTime": "11-25"
        }
      ]
    },
    {
      "name": "大宗与汇率",
      "items": [
        {
          "name": "布伦特原油",
          "value": "91.63美元（12-04结算-1.41%）",
          "prev": "92.94（12-03结算）",
          "time": "2026-12-04结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "今晨93.05，仍在95下方。",
          "signal": "risk",
          "source": "新浪财经",
          "sourceTime": "12-05"
        },
        {
          "name": "WTI原油",
          "value": "83.15美元（12-04结算-1.43%）",
          "prev": "84.36（12-03结算）",
          "time": "2026-12-04结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "今晨84.36；库存增329万桶。",
          "signal": "risk",
          "source": "新浪财经",
          "sourceTime": "12-05"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3793.29（12-07早+0.26%）",
          "prev": "12-04结算3756.40",
          "time": "2026-12-07早",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "12-04现货尾盘约3784。",
          "signal": "neutral",
          "source": "本站行情/华尔街见闻",
          "sourceTime": "12-07"
        },
        {
          "name": "美元指数",
          "value": "104.94（12-07早-0.01%）",
          "prev": "104.95（12-04尾盘）",
          "time": "2026-12-07早",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "结束六连涨后横盘。",
          "signal": "neutral",
          "source": "本站行情/大河财立方",
          "sourceTime": "12-07"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "46428.74（12-07早）",
          "prev": "12-05早约47991",
          "time": "2026-12-07早",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "后量子加密恐慌压制，已破5万。",
          "signal": "risk",
          "source": "本站行情/华尔街见闻",
          "sourceTime": "12-07"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX21.66（12-04收）｜HV20 42.14",
          "prev": "18.45（12-03早）",
          "time": "2026-12-04收",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "VIX回到20上方。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-07"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "727.08（12-04收-4.47%）",
          "prev": "761.10（12-03收）",
          "time": "2026-12-04",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额264亿，存储跟跌。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-07"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX137.60（12-04收-6.59%），RSI43.7",
          "prev": "147.30（12-03收）",
          "time": "2026-12-04",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日线141.77、10日线136.31。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-07"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "非农-6000人但加息96.9%；10Y5.010%、30Y5.367%。"
    },
    {
      "group": "2. 商品",
      "text": "5艘油轮爆炸，WTI结算83.15跌1.43%；库存增329万桶。"
    },
    {
      "group": "3. AI的钱",
      "text": "AI抛售、费半跌6.4%：NDX26895.39，{NDX_GAP}。"
    },
    {
      "group": "4. 中美",
      "text": "301仍是提案；机器人等管制12-29施行，01-10暂停到期。"
    }
  ]
};
