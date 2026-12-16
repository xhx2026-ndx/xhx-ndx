// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-17",
  "headline": "苹果85亿美元芯片大单点燃费半6%暴涨，三大指数反弹终结连跌；美债收益率转升6bp，油价随地缘涨3%。",
  "summary": "NDX26252.68、SOXX136.84、SQQQ47.66；10Y4.8950%、30Y5.2982%；今晨布油86.52、WTI78.26、金3690.58；VIX23.76。",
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
          "prev": "另一口径81.5%；3月加50bp约50%。",
          "time": "2026-12-16",
          "meaning": "期货反推的加息可能性。",
          "impact": "下次会议01-26/27。",
          "signal": "restrictive",
          "source": "证券时报",
          "sourceTime": "12-16"
        },
        {
          "key": "fed_tone",
          "name": "美联储官员表态",
          "value": "威廉姆斯：明年或再收紧",
          "prev": "穆萨莱姆称要‘几次’加息。",
          "time": "2026-12-15",
          "meaning": "决定2027路径预期。",
          "impact": "称AI价格压力成持续驱动、回2%要等2029。",
          "signal": "restrictive",
          "source": "券商中国",
          "sourceTime": "12-16"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.8950%（12-16尾盘）",
          "prev": "4.8392%（12-15尾盘）",
          "time": "2026-12-16尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "涨6.17bp；2/10利差+18bp。",
          "signal": "restrictive",
          "source": "东方财富",
          "sourceTime": "12-17"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.2982%（12-16尾盘）",
          "prev": "5.2384%（12-15尾盘）",
          "time": "2026-12-16尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "涨6.49bp。",
          "signal": "restrictive",
          "source": "东方财富",
          "sourceTime": "12-17"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y4.8950%、2Y4.7127%",
          "prev": "12-15为4.8392%、4.6894%。",
          "time": "2026-12-16尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约+18bp，未倒挂。",
          "signal": "neutral",
          "source": "东方财富",
          "sourceTime": "12-17"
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
          "value": "86.52（今晨+4.03%）",
          "prev": "86.18（12-16结算+3.62%）",
          "time": "2026-12-17今晨",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "4艘油轮爆炸，地缘溢价回来。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-17"
        },
        {
          "name": "WTI原油",
          "value": "78.26（今晨+0.41%）",
          "prev": "78.34（12-16结算+2.97%）",
          "time": "2026-12-17今晨",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "12-16结算涨2.97%。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-17"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3690.58（今晨+1.42%）",
          "prev": "现货金12-16盘中跌超2%。",
          "time": "2026-12-17今晨",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "油价涨带动，避险需求回升。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-17"
        },
        {
          "name": "美元指数",
          "value": "106.56（今晨-0.03%）",
          "prev": "106.65（12-16尾盘+0.85%）。",
          "time": "2026-12-17今晨",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "已创2025年3月来高位。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-17"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "44306（12-17今晨）",
          "prev": "45740（12-16今晨）",
          "time": "2026-12-17",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "跌破4.4万，近24小时超10万人爆仓。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-17"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX23.76（-6.42%）｜HV20 41.33",
          "prev": "VIX25.39｜HV20分位98.0%",
          "time": "2026-12-17早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "恐慌回落，实际波动仍在极高位。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-17"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "801.79（12-16收+7.87%）",
          "prev": "743.26（12-15收）",
          "time": "2026-12-16",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "苹果85亿大单，成交341亿居次。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-17"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX136.84（12-16收+6.57%），RSI56.0",
          "prev": "128.4（12-15收）",
          "time": "2026-12-16",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "站上5日131.42、10日134.04，费半涨5.99%。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-17"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息4.00%-4.25%；1月概率80.4%；10Y4.8950%升6bp。"
    },
    {
      "group": "2. 科技",
      "text": "苹果85亿大单点燃费半6%暴涨，NDX26252.68、SOXX136.84。"
    },
    {
      "group": "3. 商品",
      "text": "4艘油轮爆炸，油价结算涨3%，今晨布油86.52。"
    },
    {
      "group": "4. 中美",
      "text": "元首同意芯片合作、愿出口更多芯片；关税休战或01-10前延长。"
    }
  ]
};
