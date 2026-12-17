// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-18",
  "headline": "英伟达涨近12%带纳指飙4%、三大指数创11月23日来最大单日涨幅；哈马克称2027还要加息数次，10Y回到4.977%，油价结算涨4%。",
  "summary": "NDX27406.29、SOXX148.78、SQQQ41.35；10Y4.977%、30Y5.363%；今晨布油87.55、WTI80.4、金3709.12；VIX20.37。",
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
          "value": "80.4%（12-17）",
          "prev": "另一口径80%(和讯)/82%(汇通)；3月加50bp 53.2%。",
          "time": "2026-12-17",
          "meaning": "期货反推的加息可能性。",
          "impact": "下次会议01-26/27。",
          "signal": "restrictive",
          "source": "中国基金报",
          "sourceTime": "12-17"
        },
        {
          "key": "fed_tone",
          "name": "美联储官员表态",
          "value": "哈马克：2027还要加息数次",
          "prev": "古尔斯比称AI需求推通胀超油价。",
          "time": "2026-12-17",
          "meaning": "决定2027路径预期。",
          "impact": "警告通胀心态扎根、主张小幅慢加。",
          "signal": "restrictive",
          "source": "汇通网",
          "sourceTime": "12-17"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.977%（12-17收盘）",
          "prev": "4.905%（12-16尾盘/东财）",
          "time": "2026-12-17收盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "涨1.68bp。",
          "signal": "restrictive",
          "source": "腾讯国际金融要情",
          "sourceTime": "12-18"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.363%（12-17收盘）",
          "prev": "5.311%（12-16尾盘/东财）",
          "time": "2026-12-17收盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "涨1.25bp。",
          "signal": "restrictive",
          "source": "腾讯国际金融要情",
          "sourceTime": "12-18"
        },
        {
          "name": "10Y与30Y美债",
          "value": "10Y4.977%、30Y5.363%",
          "prev": "12-16为4.905%、5.311%（东财）",
          "time": "2026-12-17收盘",
          "meaning": "长端与超长端的差距。",
          "impact": "30Y比10Y高约39bp。",
          "signal": "neutral",
          "source": "腾讯国际金融要情",
          "sourceTime": "12-18"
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
          "name": "初请失业金（12-17当周）",
          "value": "18.1万（预期19.5万）",
          "prev": "前值19.3万",
          "time": "2026-12-17公布",
          "meaning": "每周新申领失业金人数。",
          "impact": "低于预期，裁员仍处低位。",
          "signal": "supportive",
          "source": "每日经济新闻",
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
        }
      ]
    },
    {
      "name": "大宗与汇率",
      "items": [
        {
          "name": "布伦特原油",
          "value": "87.55（今晨+3.48%）",
          "prev": "89.66（12-17结算+4.04%）",
          "time": "2026-12-18今晨",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "油轮爆炸结算涨4%，今晨回落。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-18"
        },
        {
          "name": "WTI原油",
          "value": "80.4（今晨-0.63%）",
          "prev": "81.51（12-17结算+4.05%）",
          "time": "2026-12-18今晨",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "结算涨4%，今晨微跌。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-18"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3709.12（今晨-0.68%）",
          "prev": "3714.20（12-17结算+2.07%）",
          "time": "2026-12-18今晨",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "结算涨2%，今晨小回落。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-18"
        },
        {
          "name": "美元指数",
          "value": "106.04（今晨-0.03%）",
          "prev": "106.59（12-16尾盘）",
          "time": "2026-12-18今晨",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "周三曾触106.65，2025年3月来高。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-18"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "44038（12-18今晨）",
          "prev": "44306（12-17今晨）",
          "time": "2026-12-18",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "仍在4.4万附近徘徊。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-18"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX20.37（-14.27%）｜HV20 44.22",
          "prev": "VIX22.76｜HV20分位96.4%",
          "time": "2026-12-18早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "逼空下恐慌回落，实际波动仍高位。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-18"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "859.81（12-17收+7.24%）",
          "prev": "801.79（12-16收）",
          "time": "2026-12-17",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "盘后财报超预期反跌6%、成交424亿。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-18"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX148.78（12-17收+8.73%），RSI59.3",
          "prev": "136.84（12-16收）",
          "time": "2026-12-17",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "站上5日135.43、逼近20日高149.05。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-18"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息4.00%-4.25%；1月概率80.4%；10Y4.977%、30Y5.363%。"
    },
    {
      "group": "2. 科技",
      "text": "英伟达涨11.75%带纳指涨4.14%、费半两日涨8.6%；NDX27406.29。"
    },
    {
      "group": "3. 商品",
      "text": "当天4艘油轮爆炸，油价结算涨4%，今晨布油87.55。"
    },
    {
      "group": "4. 中美",
      "text": "商务部称将落实吉隆坡安排进一步延期；01-10到期。"
    }
  ]
};
