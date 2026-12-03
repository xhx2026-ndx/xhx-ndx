// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-04",
  "headline": "道指终结七连涨、芯片涨4.35%；初请18.1万、加息概率91.5%；油轮遇袭但布油跌2.51%。",
  "summary": "12-03 NDX27610.99、SOXX147.30、SQQQ41.40；10Y5.0744%、30Y5.4151%；WTI84.36、布油92.94；今晚21:30非农。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "12月大概率加25bp至4%-4.25%。",
          "prev": "现3.75%-4.00%。",
          "time": "2026-12-03",
          "meaning": "银行隔夜利率，所有利率的地基。",
          "impact": "12-08/09开会。",
          "signal": "restrictive",
          "source": "金十数据",
          "sourceTime": "2026-12-04"
        },
        {
          "key": "hike_prob",
          "name": "12月加息概率",
          "value": "91.5%（加25bp）；加50bp8.5%",
          "prev": "12-02加25bp88.9%。",
          "time": "2026-12-03",
          "meaning": "期货反推的加息可能性。",
          "impact": "1月累计加50bp69.5%。",
          "signal": "neutral",
          "source": "基金报/新浪",
          "sourceTime": "2026-12-03"
        },
        {
          "name": "美联储官员最新表态",
          "value": "特朗普称沃什来电，强调现在该降息。",
          "prev": "沃勒主张核心CPI0.3%就加50bp。",
          "time": "2026-12-03",
          "meaning": "总统施压不等于利率决议。",
          "impact": "沃什未公开回应。",
          "signal": "restrictive",
          "source": "金十数据",
          "sourceTime": "2026-12-04"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "5.0744%（12-03尾盘+1.21bp）",
          "prev": "5.0683%（12-02尾盘）",
          "time": "2026-12-03尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "仍在5%上方。",
          "signal": "restrictive",
          "source": "新浪财经",
          "sourceTime": "2026-12-04"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.4151%（12-03尾盘+1.06bp）",
          "prev": "5.4161%（12-02尾盘）",
          "time": "2026-12-03尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "与10Y同向小升。",
          "signal": "restrictive",
          "source": "新浪财经",
          "sourceTime": "2026-12-04"
        },
        {
          "name": "2Y–10Y 美债利差",
          "value": "约+21.6bp（10Y5.0744%、2Y4.8581%）",
          "prev": "约+21bp（12-02）",
          "time": "2026-12-03尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "日升1.58bp。",
          "signal": "neutral",
          "source": "新浪财经",
          "sourceTime": "2026-12-04"
        }
      ]
    },
    {
      "name": "通胀与就业",
      "items": [
        {
          "name": "初请失业金（11-28当周）",
          "value": "18.1万（预期19.2万）",
          "prev": "19.1万（上修）",
          "time": "2026-12-03公布",
          "meaning": "每周申领失业救济人数，低=裁员少。",
          "impact": "年内最低，续请173万偏高。",
          "signal": "supportive",
          "source": "智通财经",
          "sourceTime": "2026-12-03"
        },
        {
          "key": "nfp",
          "name": "非农就业（11月）",
          "value": "今晚21:30公布，预期+9万",
          "prev": "10月+16.5万、失业4.1%",
          "time": "2026-12-04 21:30",
          "meaning": "最重要月度就业数据。",
          "impact": "失业率预期4.1%。",
          "signal": "neutral",
          "source": "金十数据",
          "sourceTime": "2026-12-04"
        },
        {
          "key": "adp",
          "name": "ADP就业（11月）",
          "value": "+7.6万（预期+8万）",
          "prev": "10月修正+6.7万",
          "time": "2026-12-02公布",
          "meaning": "私营部门就业，非农前瞻。",
          "impact": "未改变加息定价。",
          "signal": "neutral",
          "source": "基金报/新浪",
          "sourceTime": "2026-12-03"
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
          "sourceTime": "2026-11-25"
        }
      ]
    },
    {
      "name": "大宗与汇率",
      "items": [
        {
          "name": "布伦特原油",
          "value": "92.94美元（12-03结算-2.51%）",
          "prev": "95.33（12-02结算）",
          "time": "2026-12-03结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "今晨92.93，仍在95下方。",
          "signal": "risk",
          "source": "新华社",
          "sourceTime": "2026-12-04"
        },
        {
          "name": "WTI原油",
          "value": "84.36美元（12-03结算-3.02%）",
          "prev": "86.99（12-02结算）",
          "time": "2026-12-03结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "库存四连增压制。",
          "signal": "risk",
          "source": "新华社",
          "sourceTime": "2026-12-04"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3754.95（12-04早-0.42%）",
          "prev": "12-03期货涨2.35%至3765.9",
          "time": "2026-12-04早",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "昨夜现货一度涨2.12%。",
          "signal": "neutral",
          "source": "本站行情/每经",
          "sourceTime": "2026-12-04"
        },
        {
          "name": "美元指数",
          "value": "105.05（12-04早+0.02%）",
          "prev": "104.82（12-03早）",
          "time": "2026-12-04早",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "连涨六日，逼近105。",
          "signal": "restrictive",
          "source": "本站行情/汇通网",
          "sourceTime": "2026-12-04"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "58934.83（12-04早）",
          "prev": "昨夜低50855、收53976",
          "time": "2026-12-04早",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "从两年低位反弹。",
          "signal": "neutral",
          "source": "本站行情/每经",
          "sourceTime": "2026-12-04"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX18.45（12-04早）｜HV20 47.45",
          "prev": "18.37（12-03早）",
          "time": "2026-12-04早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "VIX仍在18附近。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "2026-12-04"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "761.10（12-03收+5.78%）",
          "prev": "719.51（12-02收）",
          "time": "2026-12-03",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额262亿，存储领涨。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "2026-12-04"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX147.30（12-03收+4.35%），RSI45.7",
          "prev": "141.16（12-02收）",
          "time": "2026-12-03",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日线141.06、10日线136.35。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "2026-12-04"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "初请18.1万、加息概率91.5%；10Y5.0744%、30Y5.4151%。"
    },
    {
      "group": "2. 商品",
      "text": "油轮遇袭但布油跌2.51%到92.94；EIA库存四连增。"
    },
    {
      "group": "3. AI的钱",
      "text": "芯片涨4.35%、道指终结七连涨：NDX27610.99，{NDX_GAP}。"
    },
    {
      "group": "4. 中美",
      "text": "美方称考虑把总关税提到45%；01-10一批豁免与暂停到期。"
    }
  ]
};
