// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-11",
  "headline": "CPI符合预期但核心仍高，1月加息概率升到七成；AI融资担忧引爆3%暴跌，美元创21个月新高，油价反跌。",
  "summary": "NDX25980.12、SOXX128.74、SQQQ49.2；10Y4.9112%、30Y5.286%；WTI81.17、布油89.5；VIX26.22。",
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
          "source": "每日经济新闻",
          "sourceTime": "12-10"
        },
        {
          "key": "hike_prob",
          "name": "1月加息概率",
          "value": "71%-80%（加25bp）",
          "prev": "决议前约67%。",
          "time": "2026-12-11",
          "meaning": "期货反推的加息可能性。",
          "impact": "下次会议01-26/27；期货加约18bp。",
          "signal": "restrictive",
          "source": "财联社/钜亨",
          "sourceTime": "12-11"
        },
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
          "name": "美联储官员表态",
          "value": "沃什：通胀没恶化。",
          "prev": "12-09弱化前瞻指引。",
          "time": "2026-12-10",
          "meaning": "决定2027路径预期。",
          "impact": "Timiraos称单月CPI难改1月加息。",
          "signal": "neutral",
          "source": "钜亨/新浪",
          "sourceTime": "12-10"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.9112%（12-10尾盘）",
          "prev": "4.936%（12-09尾盘）",
          "time": "2026-12-10尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "跌4.01bp，CPI时冲高回落。",
          "signal": "supportive",
          "source": "新浪财经",
          "sourceTime": "12-11"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.286%（12-10尾盘）",
          "prev": "5.311%（12-09尾盘）",
          "time": "2026-12-10尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "跌3.84bp，与10Y同向。",
          "signal": "supportive",
          "source": "东方财富",
          "sourceTime": "12-11"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y4.9112%、2Y4.7523%（12-10尾盘）",
          "prev": "12-09为4.936%、4.775%。",
          "time": "2026-12-10尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约+15.5bp。",
          "signal": "neutral",
          "source": "新浪财经",
          "sourceTime": "12-11"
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
          "value": "89.5美元（今晨-0.22%）",
          "prev": "89.70（12-09结算）",
          "time": "2026-12-11今晨",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "12-10盘中约89.6小跌；库存连增5周。",
          "signal": "risk",
          "source": "本站行情/汇通",
          "sourceTime": "12-11"
        },
        {
          "name": "WTI原油",
          "value": "81.17美元（今晨-0.9%）",
          "prev": "82.01（12-09结算）",
          "time": "2026-12-11今晨",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "12-10盘中约81.4；油轮爆炸仍下跌。",
          "signal": "risk",
          "source": "本站行情/中新经纬",
          "sourceTime": "12-11"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3703.39（今晨-1.13%）",
          "prev": "3852.84（12-10早）",
          "time": "2026-12-11今晨",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "现货12-10跌近4%，银跌超8%。",
          "signal": "risk",
          "source": "本站行情/中新经纬",
          "sourceTime": "12-11"
        },
        {
          "name": "美元指数",
          "value": "105.67（今晨+0.97%）",
          "prev": "104.55（12-10早）",
          "time": "2026-12-11今晨",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "创2025年3月来最高位。",
          "signal": "risk",
          "source": "本站行情/财联社",
          "sourceTime": "12-11"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "50433（今晨）",
          "prev": "47328（12-10早）",
          "time": "2026-12-11今晨",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "12-10盘中曾跌破48000后反弹。",
          "signal": "neutral",
          "source": "本站行情/腾讯",
          "sourceTime": "12-11"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX26.22（+26.54%）｜HV20 40.55",
          "prev": "VIX21.7｜HV20分位99.6%",
          "time": "2026-12-11早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "VIX飙26%破26；实际波动处历史极高位。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-11"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "709.77（12-10收-3.97%）",
          "prev": "739.08（12-09收）",
          "time": "2026-12-10",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额342亿居首，存储链回吐。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-11"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX128.74（12-10收-5.02%），RSI45.3",
          "prev": "135.55（12-09收）",
          "time": "2026-12-10",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日132.94、10日137（12-10口径）。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-11"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息到4.00%-4.25%；1月概率七成；10Y4.9112%。"
    },
    {
      "group": "2. 商品",
      "text": "油轮爆炸油价反跌，今晨WTI81.17、布油89.5；美元105.67创新高。"
    },
    {
      "group": "3. AI的钱",
      "text": "NDX25980.12跌3.25%，{NDX_GAP}；SOXX128.74跌5.02%。"
    },
    {
      "group": "4. 中美",
      "text": "301最高20%仍是提案；01-10暂停到期，01-25听证。"
    }
  ]
};
