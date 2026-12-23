// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-24",
  "headline": "核心PCE3.4%创三年新高但符合预期、1月加息概率85%；道指首破5万、NDX27865.04；油价跌3.5%终结五连涨，油轮仍爆炸。",
  "summary": "NDX27865.04、SOXX143.13、SQQQ38.64；10Y5.0277%、30Y5.4245%（12-23尾盘）；WTI81.29、布油90.65（结算），今晨布油88.22；VIX15.68；BTC48033.77。",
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
          "value": "85%（12-24）",
          "prev": "上期83.8%；3月加50bp 64.3%。",
          "time": "2026-12-24",
          "meaning": "期货反推的加息可能性。",
          "impact": "核心PCE公布后升1.2pct；今晚库克讲话。",
          "signal": "restrictive",
          "source": "中国基金报·CME",
          "sourceTime": "12-24"
        },
        {
          "key": "fed_tone",
          "name": "美联储官员表态",
          "value": "威廉姆斯偏鹰；库克今晚讲话",
          "prev": "CBO预计2027Q2利率4.5%。",
          "time": "2026-12-24",
          "meaning": "联储对通胀的鹰派程度。",
          "impact": "高盛看1月为末次，瑞银看1月+3月。",
          "signal": "restrictive",
          "source": "金十/财联社",
          "sourceTime": "12-24"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "5.0277%（12-23尾盘）",
          "prev": "5.018%（12-22尾盘）",
          "time": "2026-12-23尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "涨1.21bp、窄幅震荡5.0094%-5.0398%。",
          "signal": "restrictive",
          "source": "每日经济新闻",
          "sourceTime": "12-24"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.4245%（12-23尾盘）",
          "prev": "5.416%（12-22尾盘）",
          "time": "2026-12-23尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "涨0.96bp。",
          "signal": "restrictive",
          "source": "每日经济新闻",
          "sourceTime": "12-24"
        },
        {
          "name": "10Y与30Y美债",
          "value": "10Y5.0277%、30Y5.4245%",
          "prev": "12-22尾盘5.018%、5.416%",
          "time": "2026-12-23尾盘",
          "meaning": "长端与超长端的差距。",
          "impact": "30Y比10Y高约40bp。",
          "signal": "neutral",
          "source": "每日经济新闻",
          "sourceTime": "12-24"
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
          "name": "核心PCE（11月）",
          "value": "同比3.4%、环比0.2%",
          "prev": "10月3.3%、环比0.3%；符合预期。",
          "time": "2026-12-23公布",
          "meaning": "美联储最看重的通胀指标，目标2%。",
          "impact": "创2023年11月来新高；整体PCE同比3.8%。",
          "signal": "risk",
          "source": "金十/财联社",
          "sourceTime": "12-24"
        },
        {
          "name": "Q3 GDP终值",
          "value": "年化环比4.3%",
          "prev": "二季度2.2%；与第二次估值持平。",
          "time": "2026-12-23公布",
          "meaning": "美国经济季度增速终值。",
          "impact": "经济强韧，支撑继续加息。",
          "signal": "risk",
          "source": "中新经纬",
          "sourceTime": "12-24"
        },
        {
          "name": "密歇根消费者信心（12月终值）",
          "value": "56.4，10个月高点",
          "prev": "初值55.7、11月51.5。",
          "time": "2026-12-19公布",
          "meaning": "消费者对经济与自身财务的信心。",
          "impact": "1年通胀预期从3.7%降到3.5%。",
          "signal": "supportive",
          "source": "腾讯财经",
          "sourceTime": "12-19"
        }
      ]
    },
    {
      "name": "大宗与汇率",
      "items": [
        {
          "name": "布伦特原油",
          "value": "90.65（12-23结算-3.46%）",
          "prev": "93.90（12-22结算+3.63%）",
          "time": "2026-12-23结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "终结五连涨；今晨本站88.22。",
          "signal": "risk",
          "source": "财联社",
          "sourceTime": "12-24"
        },
        {
          "name": "WTI原油",
          "value": "81.29（12-23结算-3.62%）",
          "prev": "84.34（12-22结算+3.27%）",
          "time": "2026-12-23结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "EIA库存增82.8万桶、特朗普暂无动武计划。",
          "signal": "risk",
          "source": "财联社",
          "sourceTime": "12-24"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3641.96（12-24晨+0.65%）",
          "prev": "3620.89（12-23晨+0.38%）",
          "time": "2026-12-24",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "12-23现货金收涨0.78%报3625.79。",
          "signal": "neutral",
          "source": "本站行情/金十",
          "sourceTime": "12-24"
        },
        {
          "name": "美元指数",
          "value": "106.34（12-24晨+0.01%）",
          "prev": "106.10（12-23晨-0.03%）",
          "time": "2026-12-24",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "12-23收涨0.21%报106.33、逼近21个月高位。",
          "signal": "risk",
          "source": "本站行情/金十",
          "sourceTime": "12-24"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "48033.77（12-24）",
          "prev": "45047.52（12-23）",
          "time": "2026-12-24",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "12-23盘中涨破47000、涨超4%。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-24"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX15.68（-9.57%）｜HV20 29.33",
          "prev": "VIX17.34｜HV20分位99.2%",
          "time": "2026-12-24",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "反弹加油价回落，恐慌退潮；HV分位98.8%。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-24"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "771.03（12-23收-0.37%）",
          "prev": "773.92（12-22收-3.26%）",
          "time": "2026-12-23",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交180亿、芯片反弹中美光独跌。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-24"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX143.13（12-23收+1.79%），RSI47",
          "prev": "140.61（12-22收-4.68%）",
          "time": "2026-12-23",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "英伟达涨4.36%、博通涨2.75%；SOXX仍低于5日线。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-24"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息4.00%-4.25%；核心PCE3.4%、1月概率85%；10Y5.0277%、30Y5.4245%。"
    },
    {
      "group": "2. 科技",
      "text": "道指首破5万；英伟达涨4.36%、Anthropic涨10.92%；NDX27865.04、SOXX143.13。"
    },
    {
      "group": "3. 商品",
      "text": "结算WTI81.29、布油90.65跌3.46%，终结五连涨；今晨布油88.22。"
    },
    {
      "group": "4. 中美",
      "text": "特朗普称或否决芯片管制法案；外交部反对政治化；休战01-10到期。"
    }
  ]
};
