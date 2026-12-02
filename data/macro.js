// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-02",
  "headline": "油价单日涨近5%、10Y破5%；NDX27523.77涨1.69%，{NDX_GAP}。",
  "summary": "12-01道指+0.22%、标普+0.81%、纳指+1.31%；NDX27523.77、SOXX144.86、SQQQ41.87；10Y5.06%、30Y5.41%；CME加25bp88.9%；12-02早布油96.27。",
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
          "meaning": "期货反推的加息可能性，采样点不同会差几个点。",
          "impact": "1月累计加50bp64.7%。",
          "signal": "neutral",
          "source": "基金报/财联社",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "美联储官员最新表态",
          "value": "威廉姆斯：通胀回2%仍有大量工作。",
          "prev": "沃勒提50bp、库克称紧缩不够。",
          "time": "2026-12-02",
          "meaning": "官员分歧说明幅度还没定。",
          "impact": "他预测2026年末通胀3.5%。",
          "signal": "restrictive",
          "source": "汇通网",
          "sourceTime": "2026-12-02"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "5.06%（12-01收+10.9bp）",
          "prev": "4.956%（11-30收）",
          "time": "2026-12-01收盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "已站上5%，压估值。",
          "signal": "restrictive",
          "source": "新华财经",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "30年期美债收益率",
          "value": "5.41%（12-01收+7.9bp）",
          "prev": "5.336%（11-30收）",
          "time": "2026-12-01收盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "仍在5.4%附近。",
          "signal": "restrictive",
          "source": "新华财经",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "2Y–10Y 美债利差",
          "value": "约+21.5bp（10Y5.06%、2Y4.85%）",
          "prev": "约+19.8bp（11-30）",
          "time": "2026-12-01收盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "长端升得更快。",
          "signal": "neutral",
          "source": "新华财经/新浪财经",
          "sourceTime": "2026-12-02"
        }
      ]
    },
    {
      "name": "通胀与就业",
      "items": [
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
          "name": "整体 PCE 与 GDP",
          "value": "PCE同比3.8%；Q3 GDP上修至4.3%",
          "prev": "9月PCE3.6%、GDP初值3.4%",
          "time": "2026-11-25公布",
          "meaning": "增长强、通胀高，加息理由更硬。",
          "impact": "衰退叙事被削弱。",
          "signal": "risk",
          "source": "新华财经/BEA",
          "sourceTime": "2026-11-30"
        },
        {
          "key": "nfp",
          "name": "非农就业（10月，已公布）",
          "value": "+16.5万人，失业率4.1%",
          "prev": "9月+2.9万",
          "time": "2026-11-06公布",
          "meaning": "最重要月度就业数据。",
          "impact": "11月预期+9万，12-04公布。",
          "signal": "supportive",
          "source": "证券时报/LSEG",
          "sourceTime": "2026-11-30"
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
          "value": "96.27美元（12-02早+1.56%）",
          "prev": "94.79美元（12-01结算+4.81%）",
          "time": "2026-12-02早",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "协议窗口关，地缘溢价回补。",
          "signal": "risk",
          "source": "本站行情/新华财经",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "WTI原油",
          "value": "87.69美元（12-02早+1.48%）",
          "prev": "86.41美元（12-01结算+4.87%）",
          "time": "2026-12-02早",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "单日涨近5%后继续升。",
          "signal": "risk",
          "source": "本站行情/新华财经",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3653.84（12-02早+0.72%）",
          "prev": "3653.98（12-01早）",
          "time": "2026-12-02早",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "横盘，避险未继续升温。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "美元指数",
          "value": "104.78（12-02早+0.04%）",
          "prev": "104.719（12-01尾盘）",
          "time": "2026-12-02早",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "仍在21个月高位附近。",
          "signal": "restrictive",
          "source": "本站行情/汇通网",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "59696（12-02早）",
          "prev": "60013（12-01早）",
          "time": "2026-12-02早",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "跌回6万下方。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX19.66（12-02早）｜HV20 47.51",
          "prev": "19.86（上一读数）",
          "time": "2026-12-02早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "仍高于长期中位17.6。",
          "signal": "risk",
          "source": "新浪财经/本站行情",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "731.58（12-01收+5.96%）",
          "prev": "690.46（11-30收）",
          "time": "2026-12-01",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "存储链领涨，成交额265亿。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "2026-12-02"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX144.86（12-01收+5.04%），RSI49.0",
          "prev": "137.91（11-30收）",
          "time": "2026-12-01",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "站上5日线134.69、10日线135.83。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "2026-12-02"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "10Y5.06%破5%、30Y5.41%；加25bp概率88.9%。"
    },
    {
      "group": "2. 商品",
      "text": "美伊协议窗口关，油价单日涨近5%；OPEC+评估推到3月。"
    },
    {
      "group": "3. AI的钱",
      "text": "NDX27523.77涨1.69%、SOXX144.86涨5.04%；买点未到。"
    },
    {
      "group": "4. 中美",
      "text": "301加税仍是提案；中方12-01起续征美国聚苯硫醚反倾销税。"
    }
  ]
};
