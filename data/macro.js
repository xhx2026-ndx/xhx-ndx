// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-09",
  "headline": "科技股反弹：NDX涨0.9%、微软涨近4%，存储链仍分化；加息25bp约95%；油轮触雷油价反涨近1%。",
  "summary": "12-08 NDX26691.38、SOXX130.95、SQQQ45.7；10Y5.0096%、30Y5.3758%；WTI82.29、布油90.75；12-10 03:00出FOMC决议。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "12月大概率加25bp至4%-4.25%。",
          "prev": "现3.75%-4.00%。",
          "time": "2026-12-08",
          "meaning": "银行隔夜利率，所有利率的地基。",
          "impact": "12-08/09开会，12-10 03:00出结果。",
          "signal": "restrictive",
          "source": "汇通网",
          "sourceTime": "12-08"
        },
        {
          "key": "hike_prob",
          "name": "12月加息概率",
          "value": "95.2%（加25bp），50bp4.8%",
          "prev": "上期25bp94.6%。",
          "time": "2026-12-09",
          "meaning": "期货反推的加息可能性。",
          "impact": "1月累计加50bp64.8%。",
          "signal": "restrictive",
          "source": "腾讯/FX168",
          "sourceTime": "12-09"
        },
        {
          "name": "美联储官员表态",
          "value": "沃什弱化前瞻指引；威廉姆斯称通胀回2%仍有大量工作。",
          "prev": "上期沃勒要1月续加信号。",
          "time": "2026-12-08",
          "meaning": "影响2027路径预期。",
          "impact": "分歧在点阵图，不在本次。",
          "signal": "neutral",
          "source": "汇通网",
          "sourceTime": "12-08"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "5.0096%（12-08纽约尾盘）",
          "prev": "5.0016%（12-07尾盘）",
          "time": "2026-12-08尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "从连2日回落转升。",
          "signal": "restrictive",
          "source": "东方财富",
          "sourceTime": "12-09"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.3758%（12-08纽约尾盘）",
          "prev": "5.3652%（12-07尾盘）",
          "time": "2026-12-08尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "与10Y同向回升。",
          "signal": "restrictive",
          "source": "东方财富",
          "sourceTime": "12-09"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y5.0096%、2Y4.8256%（12-08尾盘）",
          "prev": "12-07为5.0016%、4.7961%。",
          "time": "2026-12-08尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约18.6bp。",
          "signal": "neutral",
          "source": "东方财富",
          "sourceTime": "12-09"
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
          "value": "90.75美元（12-08结算+0.96%）",
          "prev": "89.89（12-07结算）",
          "time": "2026-12-08结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "今晨90.78；3艘油轮触雷反涨。",
          "signal": "risk",
          "source": "新华社",
          "sourceTime": "12-09"
        },
        {
          "name": "WTI原油",
          "value": "82.29美元（12-08结算+0.86%）",
          "prev": "81.59（12-07结算）",
          "time": "2026-12-08结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "今晨82.16；触雷后止跌。",
          "signal": "risk",
          "source": "新华社",
          "sourceTime": "12-09"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3778.25（12-09早-0.5%）",
          "prev": "3819.15（12-08早）",
          "time": "2026-12-09早",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "现货尾盘3759.29跌0.55%。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-09"
        },
        {
          "name": "美元指数",
          "value": "104.74（12-09早）",
          "prev": "104.66（12-08早）",
          "time": "2026-12-09早",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "12-08纽约尾盘涨0.09%。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-09"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "47428.06（12-09早）",
          "prev": "46428.74（12-08早）",
          "time": "2026-12-09早",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "仍在5万下方。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-09"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX21.84（12-09早-6.06%）｜HV20 42.26",
          "prev": "23.25（12-08早）",
          "time": "2026-12-09早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "VIX回落到22下方。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-09"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "665.15（12-08收-1.91%）",
          "prev": "678.12（12-07收）",
          "time": "2026-12-08",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额168亿，存储跟跌。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-09"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX130.95（12-08收-0.69%），RSI44.8",
          "prev": "131.86（12-07收）",
          "time": "2026-12-08",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日140.56、10日137.16（12-07口径）。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-09"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息25bp约95%、50bp4.8%；10Y5.0096%、30Y5.3758%。"
    },
    {
      "group": "2. 商品",
      "text": "三艘油轮触雷，WTI结算82.29涨0.86%；布油90.75涨0.96%。"
    },
    {
      "group": "3. AI的钱",
      "text": "科技股反弹：NDX26691.38，{NDX_GAP}；VIX21.84。"
    },
    {
      "group": "4. 中美",
      "text": "301三档方案明确，最高20%仍是提案；美东01-09暂停到期。"
    }
  ]
};
