// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-01",
  "headline": "11月油价五个月来首次月跌，海峡仍关；12月加息定价99.9%，NDX距28800买点差6.4%。",
  "summary": "NDX27065.43涨1.27%、SOXX137.91涨2.86%、SQQQ44.23跌3.34%；10Y4.956%、30Y5.336%；CME加25bp99.9%；布油今晨90.61。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "12月大概率加25bp至4%-4.25%。",
          "prev": "现3.75%-4.00%。",
          "time": "2026-11-30",
          "meaning": "银行隔夜利率，所有利率的地基。",
          "impact": "11-28起静默至12-08/09。",
          "signal": "restrictive",
          "source": "新华财经/CME",
          "sourceTime": "2026-11-30"
        },
        {
          "key": "hike_prob",
          "name": "12月加息概率",
          "value": "99.9%（加25bp）；不加0.1%",
          "prev": "11-28加25bp98.9%。",
          "time": "2026-11-30（CME）",
          "meaning": "期货反推的加息可能性，采样点不同会差几个点。",
          "impact": "看12-04非农与点阵图。",
          "signal": "neutral",
          "source": "新浪财经/汇通网",
          "sourceTime": "2026-11-30"
        },
        {
          "name": "美联储官员最新表态",
          "value": "静默期无讲话；沃勒提50bp、库克称紧缩不够。",
          "prev": "威廉姆斯主张循序渐进。",
          "time": "2026-11-30",
          "meaning": "官员分歧说明幅度还没定。",
          "impact": "贝森特警告过度紧缩。",
          "signal": "restrictive",
          "source": "汇通网/证券时报",
          "sourceTime": "2026-11-30"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.956%（11-30收+2.4bp）",
          "prev": "4.931%（11-27收）",
          "time": "2026-11-30收盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "离5%只差4.4bp。",
          "signal": "restrictive",
          "source": "每经/东财",
          "sourceTime": "2026-12-01"
        },
        {
          "name": "30年期美债收益率",
          "value": "5.336%（11-30收+1.25bp）",
          "prev": "5.323%（11-27收）",
          "time": "2026-11-30收盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "仍在5.3%上方，压估值。",
          "signal": "restrictive",
          "source": "每日经济新闻",
          "sourceTime": "2026-12-01"
        },
        {
          "name": "2Y–10Y 美债利差",
          "value": "约+19.8bp（10Y4.956%、2Y4.758%）",
          "prev": "约+22.5bp（11-27）",
          "time": "2026-11-30收盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "短端升更快，利差收窄。",
          "signal": "neutral",
          "source": "每日经济新闻",
          "sourceTime": "2026-12-01"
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
          "key": "pmi_fl",
          "name": "初请失业金（11-21当周）",
          "value": "18.9万人（预期20万）",
          "prev": "20.3万人",
          "time": "2026-11-25公布",
          "meaning": "每周首次申领救济人数，低=不裁人。",
          "impact": "劳动力市场仍紧。",
          "signal": "supportive",
          "source": "金十数据",
          "sourceTime": "2026-11-25"
        }
      ]
    },
    {
      "name": "大宗与汇率",
      "items": [
        {
          "name": "布伦特原油",
          "value": "90.61美元（12-01早-0.26%）",
          "prev": "1月合约95.66、2月90.44（11-30结算）",
          "time": "2026-12-01早",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "11月跌近19%，五个月来首跌。",
          "signal": "neutral",
          "source": "腾讯行情/路透",
          "sourceTime": "2026-12-01"
        },
        {
          "key": "spr",
          "name": "WTI原油",
          "value": "82.38美元（12-01早-0.03%）",
          "prev": "82.40美元（11-30结算-0.82%）",
          "time": "2026-12-01早",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "11月累跌约21%。",
          "signal": "risk",
          "source": "腾讯行情/路透",
          "sourceTime": "2026-12-01"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3653.98（12-01早-0.32%）",
          "prev": "3654.15（11-27收）",
          "time": "2026-12-01早",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "上周涨3.38%后横盘。",
          "signal": "neutral",
          "source": "腾讯行情/新华财经",
          "sourceTime": "2026-12-01"
        },
        {
          "name": "美元指数",
          "value": "104.41（12-01早-0.02%）",
          "prev": "104.380（11-30纽约尾盘）",
          "time": "2026-12-01早",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "11月累涨2.45%。",
          "signal": "restrictive",
          "source": "腾讯行情/每经",
          "sourceTime": "2026-12-01"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "60013（12-01早）",
          "prev": "59373（11-30早）",
          "time": "2026-12-01早",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "回到6万上方。",
          "signal": "neutral",
          "source": "腾讯行情",
          "sourceTime": "2026-12-01"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX21.95（12-01早-7.81%）｜HV20 47.25",
          "prev": "VIX23.81（11-28早）",
          "time": "2026-12-01早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "仍高于长期中位17.6。",
          "signal": "risk",
          "source": "新浪财经/腾讯行情",
          "sourceTime": "2026-12-01"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "690.46（11-30收+6.73%）",
          "prev": "646.95（11-27收）",
          "time": "2026-11-30",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "存储链领涨，11月仍跌21.96%。",
          "signal": "risk",
          "source": "腾讯行情/每经",
          "sourceTime": "2026-12-01"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX137.91（11-30收+2.86%），RSI44.6",
          "prev": "134.07（11-27收）",
          "time": "2026-11-30",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "站回5日线133.76，11月费半跌11.7%。",
          "signal": "neutral",
          "source": "腾讯行情/每经",
          "sourceTime": "2026-12-01"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "10Y4.956%、30Y5.336%全升；加25bp定价99.9%。"
    },
    {
      "group": "2. 商品",
      "text": "三船触雷但11月油价跌近19%；OPEC+评估推到3月。"
    },
    {
      "group": "3. AI的钱",
      "text": "NDX27065.43单日涨1.27%、SOXX137.91；买点未到。"
    },
    {
      "group": "4. 中美",
      "text": "301拟加税20%仍是提案；300亿降税获豁免未落地。"
    }
  ]
};
