// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-13",
  "headline": "四位美联储官员放鹰，1月加息概率82.7%；油价周跌7%后周末又传超级油轮触雷；美众议院过禁中国车法案。",
  "summary": "NDX26312.85、SOXX133.75、SQQQ47.46；10Y4.8831%、30Y5.2652%；WTI结算77.20、布油84.77；VIX23.24。",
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
          "source": "上海证券报",
          "sourceTime": "12-11"
        },
        {
          "key": "hike_prob",
          "name": "1月加息概率",
          "value": "82.7%（12-11）",
          "prev": "前一天75.8%；上期口径78.1%。",
          "time": "2026-12-12",
          "meaning": "期货反推的加息可能性。",
          "impact": "下次会议01-26/27。",
          "signal": "restrictive",
          "source": "新浪财经",
          "sourceTime": "12-12"
        },
        {
          "key": "fed_tone",
          "name": "美联储官员表态",
          "value": "库克：还要加两三次",
          "prev": "古尔斯比：或需更快。",
          "time": "2026-12-11",
          "meaning": "决定2027路径预期。",
          "impact": "交易员撤销2027超两次押注。",
          "signal": "restrictive",
          "source": "腾讯财经",
          "sourceTime": "12-12"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.8831%（12-11尾盘）",
          "prev": "4.9112%（12-10尾盘）",
          "time": "2026-12-11尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "跌2.81bp；本周累计跌12.85bp。",
          "signal": "supportive",
          "source": "东财财富号",
          "sourceTime": "12-12"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.2652%（12-11尾盘）",
          "prev": "5.286%（12-10尾盘）",
          "time": "2026-12-11尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "本周累计跌10.32bp。",
          "signal": "supportive",
          "source": "东财财富号",
          "sourceTime": "12-12"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y4.8831%、2Y4.7526%",
          "prev": "12-10为4.9112%、4.756%。",
          "time": "2026-12-11尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约+13bp，未倒挂。",
          "signal": "neutral",
          "source": "东财财富号",
          "sourceTime": "12-12"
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
        },
        {
          "name": "电子产品价格（古尔斯比）",
          "value": "一年前同比-4%，现在+15%",
          "prev": "计算机软件及配件涨25.4%。",
          "time": "2026-12-11",
          "meaning": "AI芯片需求传到消费电子。",
          "impact": "他说涨价推力已超油价冲击。",
          "signal": "risk",
          "source": "腾讯财经",
          "sourceTime": "12-12"
        }
      ]
    },
    {
      "name": "大宗与汇率",
      "items": [
        {
          "name": "布伦特原油",
          "value": "84.77美元（12-11结算-6.0%）",
          "prev": "89.70（12-09结算）",
          "time": "2026-12-11结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "今晨84.43；本周跌约7%。",
          "signal": "supportive",
          "source": "环球网",
          "sourceTime": "12-12"
        },
        {
          "name": "WTI原油",
          "value": "77.20美元（12-11结算-5.75%）",
          "prev": "82.01（12-09结算）",
          "time": "2026-12-11结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "今晨76.82；周末超级油轮触雷。",
          "signal": "supportive",
          "source": "新华社",
          "sourceTime": "12-12"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3754.47（今晨+0.23%）",
          "prev": "3703.39（12-11早）",
          "time": "2026-12-13今晨",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "现货12-11涨约1.16%。",
          "signal": "neutral",
          "source": "本站行情/中新经纬",
          "sourceTime": "12-13"
        },
        {
          "name": "美元指数",
          "value": "105.49（今晨-0.17%）",
          "prev": "105.677（12-11尾盘）",
          "time": "2026-12-13今晨",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "仍在高位，回落幅度很小。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-13"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "46963（12-13）",
          "prev": "50433（12-11早）",
          "time": "2026-12-13",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "周末仍在低位，风险偏好没修复。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-13"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX23.24（-11.37%）｜HV20 41.4",
          "prev": "VIX27.37｜HV20分位98%",
          "time": "2026-12-12早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "恐慌回落，但实际波动仍在历史极高位。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-12"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "756.75（12-11收+6.62%）",
          "prev": "709.77（12-10收）",
          "time": "2026-12-11",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额326亿居第二，存储链回涨。",
          "signal": "supportive",
          "source": "本站行情/东财",
          "sourceTime": "12-12"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX133.75（12-11收+3.89%），RSI55.8",
          "prev": "128.74（12-10收）",
          "time": "2026-12-11",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日132.17、10日136.97（12-11口径）。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-12"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息到4.00%-4.25%；1月概率82.7%；10Y4.8831%。"
    },
    {
      "group": "2. 商品",
      "text": "油价周跌约7%，WTI结算77.20、布油84.77；周末超级油轮又触雷。"
    },
    {
      "group": "3. 反弹",
      "text": "NDX26312.85涨1.28%，{NDX_GAP}；SOXX133.75涨3.89%。"
    },
    {
      "group": "4. 中美",
      "text": "众议院过禁中国车法案；301最高20%仍提案，01-10暂停到期。"
    }
  ]
};
