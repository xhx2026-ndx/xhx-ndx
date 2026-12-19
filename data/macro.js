// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-20",
  "headline": "威廉姆斯放鹰点名AI，债市却创纪录押注10Y跌破4%；油价本周涨5%、布油重返90；连涨收官，周一Anthropic进NDX。",
  "summary": "NDX27826.76、SOXX148.74、SQQQ39.46；10Y4.9752%、30Y5.3683%（12-18尾盘）；布油88.33、WTI81.1、金3672.32（12-19快照）；VIX17.4。",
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
          "value": "87.3%（12-18）",
          "prev": "上期80.4%；3月加50bp 62.8%。",
          "time": "2026-12-18",
          "meaning": "期货反推的加息可能性。",
          "impact": "下次会议01-26/27。",
          "signal": "restrictive",
          "source": "中国基金报",
          "sourceTime": "12-18"
        },
        {
          "key": "fed_tone",
          "name": "美联储官员表态",
          "value": "威廉姆斯：AI推通胀、还需加息",
          "prev": "特朗普12-17称对沃什失望。",
          "time": "2026-12-19",
          "meaning": "白宫要降息、官员偏鹰。",
          "impact": "称通胀从供给转需求，任职至2028。",
          "signal": "restrictive",
          "source": "财联社",
          "sourceTime": "12-19"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.9752%（12-18尾盘）",
          "prev": "4.989%（12-17尾盘/新华财经）",
          "time": "2026-12-18尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "本周涨8.41bp。",
          "signal": "restrictive",
          "source": "新浪财经",
          "sourceTime": "12-19"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.3683%（12-18尾盘）",
          "prev": "5.373%（12-17尾盘/新华财经）",
          "time": "2026-12-18尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "本周涨9.49bp。",
          "signal": "restrictive",
          "source": "新浪财经",
          "sourceTime": "12-19"
        },
        {
          "name": "10Y与30Y美债",
          "value": "10Y4.9752%、30Y5.3683%",
          "prev": "12-17尾盘4.989%、5.373%",
          "time": "2026-12-18尾盘",
          "meaning": "长端与超长端的差距。",
          "impact": "30Y比10Y高约39bp。",
          "signal": "neutral",
          "source": "新浪财经",
          "sourceTime": "12-19"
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
          "name": "初请失业金（12-12当周）",
          "value": "18.1万（预期19.5万）",
          "prev": "追平1969年来最低。",
          "time": "2026-12-17公布",
          "meaning": "每周新申领失业金人数。",
          "impact": "多州系统遭攻击，可能被低估。",
          "signal": "supportive",
          "source": "新华财经",
          "sourceTime": "12-18"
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
        },
        {"name": "密歇根消费者信心（12月终值）", "value": "56.4，10个月高点", "prev": "初值55.7、11月51.5。", "time": "2026-12-19公布", "meaning": "消费者对经济与自身财务的信心。", "impact": "1年通胀预期从3.7%降到3.5%。", "signal": "supportive", "source": "腾讯财经", "sourceTime": "12-19"}
      ]
    },
    {
      "name": "大宗与汇率",
      "items": [
        {
          "name": "布伦特原油",
          "value": "88.33（12-19快照）",
          "prev": "90.02（12-18结算+0.4%）",
          "time": "2026-12-19",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "全周涨6.19%、重返90。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-19"
        },
        {
          "name": "WTI原油",
          "value": "81.1（12-19快照）",
          "prev": "81.25（12-18结算-0.32%）",
          "time": "2026-12-19",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "全周涨5.25%；EIA去库207万桶。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-19"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3672.32（12-19快照-1.67%）",
          "prev": "3675.10（12-18结算-1.59%）",
          "time": "2026-12-19",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "本周累跌1.83%。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-19"
        },
        {
          "name": "美元指数",
          "value": "106.44（12-19快照+0.35%）",
          "prev": "106.06（12-17尾盘）",
          "time": "2026-12-19",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "重新站上106。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-19"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "45741.63（12-20）",
          "prev": "44843（12-19）",
          "time": "2026-12-20",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "仍在4.5万附近徘徊。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-20"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX17.4（-14.58%）｜HV20 43.65",
          "prev": "VIX21.19｜HV20分位99.6%",
          "time": "2026-12-19早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "恐慌回到低位，实际波动仍高。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-19"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "806.37（12-18收-6.22%）",
          "prev": "859.81（12-17收）",
          "time": "2026-12-18",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "营收超预期，指引不及部分预期、成交557亿。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-19"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX148.74（12-18收-0.03%），RSI57.2",
          "prev": "148.78（12-17收）",
          "time": "2026-12-18",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "贴20日高149.05，站上5日线138.42。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-19"
        }
      ]
    }
  ],
  "conclusion": [
      {
        "group": "1. 利率",
        "text": "加息4.00%-4.25%；1月概率87.3%；威廉姆斯放鹰、债市押注10Y破4%。"
      },
      {
        "group": "2. 科技",
        "text": "Anthropic破2万亿、周一进NDX；NDX27826.76；美光跌6.22%。"
      },
      {
        "group": "3. 商品",
        "text": "油价本周涨5%、布油重返90；EIA去库207万桶；布油88.33。"
      },
      {
        "group": "4. 中美",
        "text": "商务部称休战将进一步延期、未给期限；01-10到期。"
      }
    ]
};
