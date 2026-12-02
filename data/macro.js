// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-03",
  "headline": "道指七连涨、芯片回吐；48小时5艘油轮触雷但油价只涨0.6%；ADP7.6万，加息概率近89%。",
  "summary": "12-02道指51257.32涨0.63%、纳指24689.01跌0.45%；NDX27367.56、SOXX141.16、SQQQ42.55；10Y5.0683%、30Y5.4161%；CME加25bp88.9%；布油结算95.33。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "12月大概率加25bp至4%-4.25%。",
          "prev": "现3.75%-4.00%。",
          "time": "2026-12-02",
          "meaning": "银行隔夜利率，所有利率的地基。",
          "impact": "12-08/09开会。",
          "signal": "restrictive",
          "source": "CME/基金报",
          "sourceTime": "2026-12-02"
        },
        {
          "key": "hike_prob",
          "name": "12月加息概率",
          "value": "88.9%（加25bp）；加50bp11.1%",
          "prev": "11-30加25bp99.9%。",
          "time": "2026-12-02（CME）",
          "meaning": "期货反推的加息可能性。",
          "impact": "1月累计加50bp64.7%。",
          "signal": "neutral",
          "source": "基金报/每经",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "美联储官员最新表态",
          "value": "威廉姆斯：通胀回2%仍有大量工作。",
          "prev": "沃勒称核心CPI0.3%就该加50bp。",
          "time": "2026-12-02",
          "meaning": "官员分歧说明幅度还没定。",
          "impact": "他预测2026末通胀3.5%。",
          "signal": "restrictive",
          "source": "汇通网",
          "sourceTime": "2026-12-02"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "5.0683%（12-02收+0.4bp）",
          "prev": "5.062%（12-01收）",
          "time": "2026-12-02收盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "连续2天站上5%。",
          "signal": "restrictive",
          "source": "东财/每经",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "30年期美债收益率",
          "value": "5.4161%（12-02收+0.21bp）",
          "prev": "5.412%（12-01收）",
          "time": "2026-12-02收盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "仍在5.4%附近。",
          "signal": "restrictive",
          "source": "东财/每经",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "2Y–10Y 美债利差",
          "value": "约+21bp（10Y5.0683%、2Y4.8579%）",
          "prev": "约+21.5bp（12-01）",
          "time": "2026-12-02收盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "基本持平。",
          "signal": "neutral",
          "source": "东财",
          "sourceTime": "2026-12-03"
        }
      ]
    },
    {
      "name": "通胀与就业",
      "items": [
        {
          "key": "adp",
          "name": "ADP就业（11月）",
          "value": "+7.6万（预期+8万）",
          "prev": "低于市场预期。",
          "time": "2026-12-02公布",
          "meaning": "私营部门就业，非农的前瞻。",
          "impact": "数据后10Y一度跌到5.046%。",
          "signal": "neutral",
          "source": "新浪财经/金十",
          "sourceTime": "2026-12-03"
        },
        {
          "key": "nfp",
          "name": "非农就业（10月，已公布）",
          "value": "+16.5万人，失业率4.1%",
          "prev": "9月+2.9万",
          "time": "2026-11-06公布",
          "meaning": "最重要月度就业数据。",
          "impact": "11月预期+8.6万，12-04公布。",
          "signal": "supportive",
          "source": "证券时报/中证网",
          "sourceTime": "2026-12-02"
        },
        {
          "key": "pce",
          "name": "核心 PCE（10月）",
          "value": "同比3.3%（预期3.2%）、环比0.3%",
          "prev": "9月同比3.1%",
          "time": "2026-11-25公布",
          "meaning": "美联储最看重的通胀指标，目标2%。",
          "impact": "2023-11以来最高。",
          "signal": "risk",
          "source": "中新经纬/BEA",
          "sourceTime": "2026-11-25"
        },
        {
          "name": "JOLTS职位空缺（10月）",
          "value": "773.9万（预期746万）",
          "prev": "752.5万（9月上修）",
          "time": "2026-12-01公布",
          "meaning": "招聘意愿温度计，高=不缺人。",
          "impact": "两年半新高，加固加息。",
          "signal": "restrictive",
          "source": "新华财经",
          "sourceTime": "2026-12-02"
        }
      ]
    },
    {
      "name": "大宗与汇率",
      "items": [
        {
          "name": "布伦特原油",
          "value": "95.33美元（12-02结算+0.57%）",
          "prev": "94.79美元（12-01结算+4.81%）",
          "time": "2026-12-02结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "今晨快照95.88。",
          "signal": "risk",
          "source": "中新经纬/本站",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "WTI原油",
          "value": "86.99美元（12-02结算+0.67%）",
          "prev": "86.41美元（12-01结算+4.87%）",
          "time": "2026-12-02结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "今晨87.42。",
          "signal": "risk",
          "source": "中新经纬/本站",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3678.87（12-03早-0.02%）",
          "prev": "3653.84（12-02早）",
          "time": "2026-12-03早",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "ADP后一度逼近3680。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "美元指数",
          "value": "104.82（12-03早-0.02%）",
          "prev": "104.78（12-02早）",
          "time": "2026-12-03早",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "20个月新高附近。",
          "signal": "restrictive",
          "source": "本站行情/汇通网",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "59696（12-03早）",
          "prev": "59696（12-02早）",
          "time": "2026-12-03早",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "仍在6万下方。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX18.37（12-03早）｜HV20 47.45",
          "prev": "19.66（12-02早）",
          "time": "2026-12-03早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "VIX回到18附近。",
          "signal": "neutral",
          "source": "新浪财经/本站行情",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "719.51（12-02收-1.65%）",
          "prev": "731.58（12-01收+5.96%）",
          "time": "2026-12-02",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额239亿，存储链回吐。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX141.16（12-02收-2.55%），RSI41.4",
          "prev": "144.86（12-01收）",
          "time": "2026-12-02",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日线137.20、10日线135.80。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "2026-12-03"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "10Y5.0683%连续2天破5%、30Y5.4161%；加25bp概率88.9%。"
    },
    {
      "group": "2. 商品",
      "text": "48小时5艘油轮触雷，布油只涨0.57%到95.33；EIA库存大增。"
    },
    {
      "group": "3. AI的钱",
      "text": "道指七连涨、芯片回吐：NDX27367.56跌0.57%、SOXX141.16跌2.55%。"
    },
    {
      "group": "4. 中美",
      "text": "301加税仍是提案；机器人出口管制12-29施行。"
    }
  ]
};
