// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-08",
  "headline": "AI二次抛售：NDX跌1.64%、费半跌3.96%；加息25bp概率94.6%；3艘油轮触雷，油价反跌1.9%。",
  "summary": "12-07 NDX26454.18、SOXX131.86、SQQQ46.92；10Y5.0016%、30Y5.3652%；WTI81.59、布油89.89；12-10 03:00出FOMC决议。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "12月大概率加25bp至4%-4.25%。",
          "prev": "现3.75%-4.00%。",
          "time": "2026-12-07",
          "meaning": "银行隔夜利率，所有利率的地基。",
          "impact": "12-08/09开会，12-10 03:00出结果。",
          "signal": "restrictive",
          "source": "汇通网",
          "sourceTime": "12-07"
        },
        {
          "key": "hike_prob",
          "name": "12月加息概率",
          "value": "94.6%（加25bp），50bp5.4%",
          "prev": "上期25bp96.9%。",
          "time": "2026-12-07",
          "meaning": "期货反推的加息可能性。",
          "impact": "1月累计加50bp64.8%。",
          "signal": "restrictive",
          "source": "中国基金报",
          "sourceTime": "12-08"
        },
        {
          "name": "美联储官员表态",
          "value": "沃勒要1月续加信号，否则主张50bp；威廉姆斯反对激进。",
          "prev": "上期静默期无新表态。",
          "time": "2026-12-07",
          "meaning": "两人都是投票委员。",
          "impact": "分歧在点阵图，不在本次。",
          "signal": "neutral",
          "source": "新浪财经",
          "sourceTime": "12-07"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "5.0016%（12-07纽约尾盘）",
          "prev": "5.0097%（12-04尾盘）",
          "time": "2026-12-07尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "连2日回落，仍站5%。",
          "signal": "restrictive",
          "source": "东方财富",
          "sourceTime": "12-08"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.3652%（12-07纽约尾盘）",
          "prev": "5.3684%（12-04尾盘）",
          "time": "2026-12-07尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "与10Y同向回落。",
          "signal": "restrictive",
          "source": "东方财富",
          "sourceTime": "12-08"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y5.0016%、2Y4.7961%（12-07尾盘）",
          "prev": "12-04为5.0097%、4.7959%。",
          "time": "2026-12-07尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约20bp。",
          "signal": "neutral",
          "source": "东方财富",
          "sourceTime": "12-08"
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
          "value": "89.89美元（12-07结算-1.9%）",
          "prev": "91.63（12-04结算）",
          "time": "2026-12-07结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "今晨89.46；3艘油轮触雷未抬价。",
          "signal": "risk",
          "source": "新华财经",
          "sourceTime": "12-08"
        },
        {
          "name": "WTI原油",
          "value": "81.59美元（12-07结算-1.88%）",
          "prev": "83.15（12-04结算）",
          "time": "2026-12-07结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "今晨81.18；连续2日跌。",
          "signal": "risk",
          "source": "新华财经",
          "sourceTime": "12-08"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3819.15（12-08早+0.91%）",
          "prev": "3793.29（12-07早）",
          "time": "2026-12-08早",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "12-07现货尾盘3779.62跌0.41%。",
          "signal": "neutral",
          "source": "本站行情/大河财立方",
          "sourceTime": "12-08"
        },
        {
          "name": "美元指数",
          "value": "104.66（12-08早+0.01%）",
          "prev": "104.644（12-07汇市尾市）",
          "time": "2026-12-08早",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "12-07跌0.24%后走平。",
          "signal": "neutral",
          "source": "本站行情/中新经纬",
          "sourceTime": "12-08"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "46428.74（12-08早）",
          "prev": "12-07早同值",
          "time": "2026-12-08早",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "仍在5万下方。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-08"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX23.25（12-08早+7.34%）｜HV20 42.26",
          "prev": "21.66（12-04收）",
          "time": "2026-12-08早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "VIX在20上方继续升。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-08"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "678.12（12-07收-6.73%）",
          "prev": "727.08（12-04收）",
          "time": "2026-12-07",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额206亿，存储跟跌。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-08"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX131.86（12-07收-4.17%），RSI43.7",
          "prev": "137.60（12-04收）",
          "time": "2026-12-07",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日141.77、10日136.31（12-04口径）。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-08"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息25bp94.6%、50bp5.4%；10Y5.0016%、30Y5.3652%。"
    },
    {
      "group": "2. 商品",
      "text": "3艘油轮触雷，WTI结算81.59跌1.88%；布油89.89跌1.9%。"
    },
    {
      "group": "3. AI的钱",
      "text": "AI二次抛售：NDX26454.18，{NDX_GAP}；VIX23.25。"
    },
    {
      "group": "4. 中美",
      "text": "301仍是提案，最快2027-02生效；美东01-09暂停到期。"
    }
  ]
};
