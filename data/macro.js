// 宏观画像数据：人工核校，每条带 source + time。
window.MACRO_DATA = {
  "asOf": "2026-12-10",
  "headline": "美联储加息25bp到4.00%-4.25%，点阵图指向2027再加两次；股指V型收复；芯片领涨但大盘平盘；油价反跌。",
  "summary": "NDX26852.44、SOXX135.55、SQQQ44.85；10Y4.936%、30Y5.311%；WTI82.01、布油89.70；今晚21:30出CPI。",
  "groups": [
    {
      "name": "货币政策",
      "items": [
        {
          "key": "fed_rate",
          "name": "联邦基金利率",
          "value": "加息25bp到4.00%-4.25%",
          "prev": "原3.75%-4.00%。",
          "time": "2026-12-10",
          "meaning": "银行隔夜利率，所有利率的地基。",
          "impact": "12比0全票；年内累计加50bp。",
          "signal": "restrictive",
          "source": "每日经济新闻",
          "sourceTime": "12-10"
        },
        {
          "key": "hike_prob",
          "name": "1月加息概率",
          "value": "约三分之二（加25bp）",
          "prev": "上期12月加25bp为95%。",
          "time": "2026-12-10",
          "meaning": "期货反推的加息可能性。",
          "impact": "下次会议01-27。",
          "signal": "restrictive",
          "source": "东财/ABC",
          "sourceTime": "12-10"
        },
        {
          "name": "美联储官员表态",
          "value": "沃什：通胀太高但没恶化。",
          "prev": "上期弱化前瞻指引。",
          "time": "2026-12-10",
          "meaning": "决定2027路径预期。",
          "impact": "称不特别关注股市涨跌。",
          "signal": "neutral",
          "source": "财联社",
          "sourceTime": "12-10"
        },
        {
          "key": "ust10",
          "name": "10年期美债收益率",
          "value": "4.936%（12-09尾盘）",
          "prev": "5.0096%（12-08尾盘）",
          "time": "2026-12-09尾盘",
          "meaning": "全球资产定价基准，上行压成长股。",
          "impact": "跌7.1bp，失守5%。",
          "signal": "supportive",
          "source": "UDN财经",
          "sourceTime": "12-10"
        },
        {
          "key": "ust30",
          "name": "30年期美债收益率",
          "value": "5.311%（12-09尾盘）",
          "prev": "5.3758%（12-08尾盘）",
          "time": "2026-12-09尾盘",
          "meaning": "超长期融资成本，反映通胀与供给。",
          "impact": "跌5.6bp，与10Y同向。",
          "signal": "supportive",
          "source": "UDN财经",
          "sourceTime": "12-10"
        },
        {
          "name": "10Y与2Y美债",
          "value": "10Y4.936%、2Y4.775%（12-09尾盘）",
          "prev": "12-08为5.0096%、4.8256%。",
          "time": "2026-12-09尾盘",
          "meaning": "长端减短端，倒挂被视为衰退预警。",
          "impact": "利差约16.1bp。",
          "signal": "neutral",
          "source": "UDN财经",
          "sourceTime": "12-10"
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
          "value": "89.70美元（12-09结算-1.16%）",
          "prev": "90.75（12-08结算）",
          "time": "2026-12-09结算",
          "meaning": "全球油价基准，受通航与供需影响。",
          "impact": "今晨89.98；库存增加压过地缘。",
          "signal": "risk",
          "source": "新华社",
          "sourceTime": "12-10"
        },
        {
          "name": "WTI原油",
          "value": "82.01美元（12-09结算-0.34%）",
          "prev": "82.29（12-08结算）",
          "time": "2026-12-09结算",
          "meaning": "美国原油基准，与布油同向。",
          "impact": "今晨82.27；油轮触雷仍下跌。",
          "signal": "risk",
          "source": "新华社",
          "sourceTime": "12-10"
        },
        {
          "name": "COMEX 黄金（期货）",
          "value": "3852.84（12-10早+1.34%）",
          "prev": "3778.25（12-09早）",
          "time": "2026-12-10早",
          "meaning": "避险资产，实际利率与美元走强会压它。",
          "impact": "现货收涨1.98%到3833。",
          "signal": "supportive",
          "source": "本站行情/金十",
          "sourceTime": "12-10"
        },
        {
          "name": "美元指数",
          "value": "104.55（12-10早）",
          "prev": "104.74（12-09早）",
          "time": "2026-12-10早",
          "meaning": "美元对六种货币的加权价，强美元压风险资产。",
          "impact": "决议后冲高回落。",
          "signal": "neutral",
          "source": "本站行情",
          "sourceTime": "12-10"
        },
        {
          "name": "比特币 BTC（风险偏好温度计）",
          "value": "47328.08（12-10早）",
          "prev": "47428.06（12-09早）",
          "time": "2026-12-10早",
          "meaning": "24小时交易的风险偏好温度计。",
          "impact": "盘中破5万后回吐。",
          "signal": "neutral",
          "source": "本站行情/金十",
          "sourceTime": "12-10"
        },
        {
          "name": "VIX 与已实现波动率的落差",
          "value": "VIX20.72（12-10早-5.13%）｜HV20 40.47",
          "prev": "21.84（12-09早）",
          "time": "2026-12-10早",
          "meaning": "VIX是隐含波动，HV20是过去20天实际波动。",
          "impact": "VIX回到21下方；HV20为12-08口径。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-10"
        },
        {
          "name": "美光科技（AI 硬件温度计）",
          "value": "739.08（12-09收+11.11%）",
          "prev": "665.15（12-08收）",
          "time": "2026-12-09",
          "meaning": "美光是AI硬件景气的温度计。",
          "impact": "成交额361亿，存储链领涨。",
          "signal": "supportive",
          "source": "本站行情",
          "sourceTime": "12-10"
        },
        {
          "name": "费城半导体指数与 AI 硬件链",
          "value": "SOXX135.55（12-09收+3.51%），RSI46.7",
          "prev": "130.95（12-08收）",
          "time": "2026-12-09",
          "meaning": "费半是芯片股温度计；SOXX跟踪同类资产。",
          "impact": "5日136.65、10日136.92（12-09口径）。",
          "signal": "risk",
          "source": "本站行情",
          "sourceTime": "12-10"
        }
      ]
    }
  ],
  "conclusion": [
    {
      "group": "1. 利率",
      "text": "加息25bp到4.00%-4.25%；2027中值4.6%；10Y4.936%。"
    },
    {
      "group": "2. 商品",
      "text": "油轮触雷但WTI结算82.01跌0.34%；布油89.70跌1.16%。"
    },
    {
      "group": "3. AI的钱",
      "text": "SOXX涨3.51%、NDX26852.44，{NDX_GAP}；VIX20.72。"
    },
    {
      "group": "4. 中美",
      "text": "301最高20%仍是提案；01-09暂停到期，01-25听证。"
    }
  ]
};
