// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-15",
  "headline": "AI融资担忧发酵，三大指数尾盘跌超1%、英伟达创年内新低；1月加息概率82.7%，10Y反跌；6艘油轮触雷油价没动。",
  "summary": "NDX25951.63、SOXX129.36、SQQQ49.38；10Y4.8592%、30Y5.2415%；今晨布油84.51、WTI77.28、金3681.2；VIX24.6。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "加息25bp到4.00%-4.25%",
          "prev": "12-09加息，前3.75%-4.00%。",
          "time": "2026-12-09",
          "meaning": "银行隔夜利率，所有利率的地基。",
          "impact": "12比0全票；年内累计加50bp。",
          "signal": "restrictive",
          "source": "上海证券报",
          "sourceTime": "12-11"
        },
        {
          "key": "hike_prob",
          "name": "1月加息概率",
          "value": "82.7%（12-15）",
          "prev": "12-12也是82.7%。",
          "time": "2026-12-15",
          "meaning": "期货反推的加息可能性。",
          "impact": "下次会议01-26/27。",
          "signal": "restrictive",
          "source": "财联社",
          "sourceTime": "12-15"
        },
        {
          "key": "fed_tone",
          "name": "美联储官员表态",
          "value": "点阵图：2027加两次",
          "prev": "中值4.6%，9月为4.1%。",
          "time": "2026-12-09",
          "meaning": "决定2027路径预期。",
          "impact": "18人中17人预计2027加息。",
          "signal": "restrictive",
          "source": "国盛证券",
          "sourceTime": "12-14"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.8592%（12-14尾盘）",
          "prev": "4.8831%（12-11尾盘）",
          "time": "2026-12-14尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "跌3.39bp；2/10利差+12.5bp。",
          "signal": "supportive",
          "source": "东方财富",
          "sourceTime": "12-15"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.2415%（12-14尾盘）",
          "prev": "5.2652%（12-11尾盘）",
          "time": "2026-12-14尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "跌3.19bp。",
          "signal": "supportive",
          "source": "东方财富",
          "sourceTime": "12-15"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y4.8592%、2Y4.7337%",
          "prev": "12-11为4.8831%、4.7526%。",
          "time": "2026-12-14尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约+12.5bp，未倒挂。",
          "signal": "neutral",
          "source": "东方财富",
          "sourceTime": "12-15"
        }
      ]
    },
    {
      "name": "通胀与就业",
      "items": [
        {
          "key": "cpi",
          "name": "11月CPI",
          "value": "环比-0.1%、同比3.7%",
          "prev": "核心同比前值2.6%。",
          "time": "2026-12-10公布",
          "meaning": "物价同比涨幅，美联储盯的通胀指标。",
          "impact": "核心环比0.2%、同比2.9%，四项符合预期。",
          "signal": "neutral",
          "source": "腾讯·FX168",
          "sourceTime": "12-11"
        },
        {
          "key": "ppi",
          "name": "11月PPI（预期）",
          "value": "今晚公布，环比预期+0.2%",
          "prev": "另有环比-0.1%口径。",
          "time": "2026-12-15公布",
          "meaning": "生产端物价，CPI后的下一个通胀验证。",
          "impact": "超预期会推高1月加息押注。",
          "signal": "neutral",
          "source": "钜亨·FactSet",
          "sourceTime": "12-14"
        },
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
          "value": "84.51（今晨-0.31%）",
          "prev": "84.78（12-14结算）",
          "time": "2026-12-15今晨",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "6艘油轮触雷，价格没反应。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-15"
        },
        {
          "name": "WTI原油",
          "value": "77.28（今晨-0.3%）",
          "prev": "77.52（12-14结算）",
          "time": "2026-12-15今晨",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "上周跌超7%后横盘。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-15"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3681.2（今晨-0.23%）",
          "prev": "现货金12-14跌1.81%。",
          "time": "2026-12-15今晨",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "实际利率与美元走强压金价。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-15"
        },
        {
          "name": "美元指数",
          "value": "105.93（今晨+0.01%）",
          "prev": "105.919（12-14收盘）",
          "time": "2026-12-15今晨",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "连涨七周后仍在高位。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-15"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "47601（12-15今晨）",
          "prev": "47625（12-14今晨）",
          "time": "2026-12-15",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "仍在低位，风险偏好没修复。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-15"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX24.6（+5.85%）｜HV20 41.4",
          "prev": "VIX22.55｜HV20分位98%",
          "time": "2026-12-15早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "恐慌回升，实际波动仍在极高位。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-15"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "739.65（12-14收-2.26%）",
          "prev": "756.75（12-11收）",
          "time": "2026-12-14",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额324亿居首，存储链分化。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-15"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX129.36（12-14收-3.28%），RSI42.9",
          "prev": "133.75（12-11收）",
          "time": "2026-12-14",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日131.67已跌破，10日136.11。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-15"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息到4.00%-4.25%；1月概率82.7%；10Y4.8592%。"
    },
    {
      "group": "2. 科技",
      "text": "三大指数跌超1%，NDX25951.63、SOXX129.36；英伟达创年内新低。"
    },
    {
      "group": "3. 商品",
      "text": "6艘油轮触雷油价没动，今晨布油84.51、WTI77.28。"
    },
    {
      "group": "4. 中美",
      "text": "美对量子半导体4类物项加管制；中方称将采取必要措施。"
    }
  ]
};
