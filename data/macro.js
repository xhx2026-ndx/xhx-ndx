// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-16",
  "headline": "核心PPI超预期把1月加息概率推到80.4%，威廉姆斯放鹰；英伟达创年内新低，道指纳指年内转跌；油轮触雷油价反跌近2%。",
  "summary": "NDX25728.48、SOXX128.4、SQQQ50.64；10Y4.8392%、30Y5.2384%；今晨布油83.29、WTI75.63、金3718.3；VIX25.39。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "4.00%-4.25%",
          "prev": "12-09加息25bp，前3.75%-4.00%。",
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
          "value": "80.4%（12-16）",
          "prev": "一周前约67%；另有82.7%口径。",
          "time": "2026-12-16",
          "meaning": "期货反推的加息可能性。",
          "impact": "下次会议01-26/27。",
          "signal": "restrictive",
          "source": "中国基金报",
          "sourceTime": "12-16"
        },
        {
          "key": "fed_tone",
          "name": "美联储官员表态",
          "value": "威廉姆斯：明年或再收紧",
          "prev": "穆萨莱姆称要'几次'加息。",
          "time": "2026-12-15",
          "meaning": "决定2027路径预期。",
          "impact": "称AI价格压力成持续驱动。",
          "signal": "restrictive",
          "source": "券商中国",
          "sourceTime": "12-16"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.8392%（12-15尾盘）",
          "prev": "4.8592%（12-14尾盘）",
          "time": "2026-12-15尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "跌0.4bp；2/10利差+14.8bp。",
          "signal": "supportive",
          "source": "东方财富",
          "sourceTime": "12-16"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.2384%（12-15尾盘）",
          "prev": "5.2415%（12-14尾盘）",
          "time": "2026-12-15尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "涨1.12bp。",
          "signal": "neutral",
          "source": "东方财富",
          "sourceTime": "12-16"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y4.8392%、2Y4.6894%",
          "prev": "12-14为4.8592%、4.7337%。",
          "time": "2026-12-15尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约+14.8bp，未倒挂。",
          "signal": "neutral",
          "source": "东方财富",
          "sourceTime": "12-16"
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
          "name": "11月PPI",
          "value": "核心环比+0.4%、同比+4.9%",
          "prev": "整体环比-0.1%、同比+5.7%。",
          "time": "2026-12-15公布",
          "meaning": "生产端物价，工业品出厂价。",
          "impact": "核心超预期（预期0.2%），电路板类涨31.2%。",
          "signal": "risk",
          "source": "东方财富",
          "sourceTime": "12-16"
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
          "value": "83.29（今晨-1.75%）",
          "prev": "83.17（12-15结算）",
          "time": "2026-12-16今晨",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "油轮触雷，价格反跌。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-16"
        },
        {
          "name": "WTI原油",
          "value": "75.63（今晨-0.08%）",
          "prev": "76.08（12-15结算）",
          "time": "2026-12-16今晨",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "12-15结算跌1.86%。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-16"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3718.3（今晨-0.53%）",
          "prev": "现货金12-15涨1.11%。",
          "time": "2026-12-16今晨",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "加息预期与美元走强压金价。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-16"
        },
        {
          "name": "美元指数",
          "value": "105.8（今晨-0.01%）",
          "prev": "105.92（12-15收盘）",
          "time": "2026-12-16今晨",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "仍在高位。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-16"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "45740（12-16今晨）",
          "prev": "47601（12-15今晨）",
          "time": "2026-12-16",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "继续走低，风险偏好没修复。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-16"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX25.39（+3.21%）｜HV20 41.4",
          "prev": "VIX23.74｜HV20分位98.8%",
          "time": "2026-12-16早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "恐慌回升，实际波动仍在极高位。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-16"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "743.26（12-15收+0.49%）",
          "prev": "739.65（12-14收）",
          "time": "2026-12-15",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额319亿居次，存储链分化。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-16"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX128.4（12-15收-0.59%），RSI49.8",
          "prev": "129.36（12-14收）",
          "time": "2026-12-15",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日131.16仍压着，10日134.47。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-16"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息到4.00%-4.25%；1月概率80.4%；10Y4.8392%。"
    },
    {
      "group": "2. 科技",
      "text": "道指纳指年内转跌，NDX25728.48、SOXX128.4；英伟达创年内新低。"
    },
    {
      "group": "3. 商品",
      "text": "油轮触雷油价反跌，今晨布油83.29、WTI75.63。"
    },
    {
      "group": "4. 中美",
      "text": "新301主方案：附件A最高10%、整体20%、备选40%，01-25听证。"
    }
  ]
};
