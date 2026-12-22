// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-23",
  "headline": "芯片股遇出口管制与降级双杀、费半跌4.57%、纳指四连涨断；10Y5.018%但加息概率83.8%没破90%；布油结算93.90五日涨约13%。",
  "summary": "NDX27528.26、SOXX140.61、SQQQ40.77；10Y5.018%、30Y5.416%（12-22尾盘）；WTI84.34、布油93.90（结算），今晨布油91.49；VIX17.34；BTC45047.52。",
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
          "value": "83.8%（12-22）",
          "prev": "上期83.8%持平；汇通另报85%。",
          "time": "2026-12-22",
          "meaning": "期货反推的加息可能性。",
          "impact": "3月加50bp 58.1%；今晚PCE。",
          "signal": "restrictive",
          "source": "腾讯·CME",
          "sourceTime": "12-22"
        },
        {
          "key": "fed_tone",
          "name": "美联储官员表态",
          "value": "威廉姆斯：需求旺、或需再加息",
          "prev": "CBO预测2027上半年加到4.5%。",
          "time": "2026-12-19",
          "meaning": "联储对通胀的鹰派程度。",
          "impact": "12月消费者信心大跌、超2/3预期利率升。",
          "signal": "restrictive",
          "source": "券商中国",
          "sourceTime": "12-22"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "5.018%（12-22尾盘）",
          "prev": "5.0135%（12-21尾盘）",
          "time": "2026-12-22尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "涨0.80bp、站稳5%关口。",
          "signal": "restrictive",
          "source": "每日经济新闻",
          "sourceTime": "12-23"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.416%（12-22尾盘）",
          "prev": "5.4053%（12-21尾盘）",
          "time": "2026-12-22尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "涨1.92bp。",
          "signal": "restrictive",
          "source": "每日经济新闻",
          "sourceTime": "12-23"
        },
        {
          "name": "10Y与30Y美债",
          "value": "10Y5.018%、30Y5.416%",
          "prev": "12-21尾盘5.0135%、5.4053%",
          "time": "2026-12-22尾盘",
          "meaning": "长端与超长端的差距。",
          "impact": "30Y比10Y高约40bp。",
          "signal": "neutral",
          "source": "每日经济新闻",
          "sourceTime": "12-23"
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
        {
          "name": "核心PCE（11月预期）",
          "value": "同比3.4%（预期）",
          "prev": "10月3.30%",
          "time": "2026-12-23晚公布",
          "meaning": "美联储最看重的通胀指标。",
          "impact": "与Q3 GDP终值同出，本周唯一大考。",
          "signal": "risk",
          "source": "金十数据",
          "sourceTime": "12-23"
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
          "value": "93.90（12-22结算+3.63%）",
          "prev": "90.61（12-21结算+0.66%）",
          "time": "2026-12-22结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "五日涨约13%，今晨本站91.49。",
          "signal": "risk",
          "source": "中国基金报",
          "sourceTime": "12-23"
        },
        {
          "name": "WTI原油",
          "value": "84.34（12-22结算+3.27%）",
          "prev": "81.94（12-21结算+0.85%）",
          "time": "2026-12-22结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "油轮连环触雷、胡塞称袭沙特。",
          "signal": "risk",
          "source": "中国基金报",
          "sourceTime": "12-23"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3620.89（12-23晨+0.38%）",
          "prev": "3589.1（12-22期货-0.78%）",
          "time": "2026-12-23",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "12-22现货金跌0.52%失守3600。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-23"
        },
        {
          "name": "美元指数",
          "value": "106.10（12-23晨-0.03%）",
          "prev": "106.109（12-22尾盘-0.04%）",
          "time": "2026-12-23",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "八周连涨后失利、仍站106。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-23"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "45047.52（12-23）",
          "prev": "46442.97（12-22）",
          "time": "2026-12-23",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "12-22盘中一度逼近5万美元。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-23"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX17.34（+2.06%）｜HV20 30.22",
          "prev": "VIX17.5｜HV20分位99.2%",
          "time": "2026-12-23",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "芯片重挫但恐慌没起来。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-23"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "773.92（12-22收-3.26%）",
          "prev": "800.0（12-21收-0.79%）",
          "time": "2026-12-22",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交224亿、存储链全线下挫。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-23"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX140.61（12-22收-4.68%），RSI49.6",
          "prev": "147.52（12-21收-0.82%）",
          "time": "2026-12-22",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "费半跌4.57%、30只仅1只涨。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-23"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息4.00%-4.25%；1月概率83.8%；10Y5.018%、30Y5.416%；今晚PCE。"
    },
    {
      "group": "2. 科技",
      "text": "管制法案+英伟达降AA-；费半跌4.57%；NDX27528.26、SOXX140.61。"
    },
    {
      "group": "3. 商品",
      "text": "结算WTI84.34、布油93.90涨3.63%；五日涨约13%；油轮再触雷。"
    },
    {
      "group": "4. 中美",
      "text": "两院过出口管制法案待签；中方警告坚决反制；休战01-10到期。"
    }
  ]
};
