// 世界局势事件：人工核校，每条带来源与时间。
window.WORLD_EVENTS = {
  "asOf": "2026-12-23",
  "note": "芯片股遇出口管制与降级双杀、费半跌4.57%；10Y5.018%但加息概率83.8%没破90%；布油结算93.90五日涨约13%。",
  "items": [
    {
      "id": "fed",
      "title": "10Y站稳5%，今晚核心PCE是唯一大考",
      "type": "macro",
      "region": "美国 · 货币政策",
      "date": "更新 12-23",
      "updated": "2026-12-23",
      "summary": "12-22尾盘10年期美债收益率涨0.80bp报5.018%、30年期涨1.92bp报5.416%；CME 1月加息25bp概率83.8%持平，汇通另报85%。",
      "why": "债市站稳5%，但期货没破90%，验证点仍只兑现一半。",
      "watch": "1 今晚核心PCE（预期同比3.4%）；2 概率破不破90%；3 Q3 GDP终值。",
      "reverse": "12月消费者信心超预期大跌，超2/3受访者预计利率继续走高。",
      "verify": "PCE≥3.4%且概率破90%算鹰派兑现；PCE回落且概率破80%算转鸽。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 5,
      "chain": [
        {
          "step": "10Y站稳5%",
          "text": "5.018%、涨0.80bp。"
        },
        {
          "step": "概率没破90%",
          "text": "83.8%与上期持平。"
        }
      ],
      "assets": [
        {
          "name": "10年期美债",
          "dir": "up",
          "note": "5.018%"
        },
        {
          "name": "1月加息概率",
          "dir": "flat",
          "note": "83.8%"
        },
        {
          "name": "VIX",
          "dir": "up",
          "note": "17.34"
        }
      ],
      "sources": [
        {
          "name": "每日经济新闻·美债（12-23）",
          "url": "https://www.nbd.com.cn/articles/2026-12-23/4684990.html",
          "time": "2026-12-23"
        },
        {
          "name": "腾讯·CME 83.8%（12-22）",
          "url": "https://news.qq.com/rain/a/20261222A096VS00",
          "time": "2026-12-22"
        },
        {
          "name": "金十数据·PCE预期（12-23）",
          "url": "https://xnews.jin10.com/details/238179",
          "time": "2026-12-23"
        }
      ]
    },
    {
      "id": "ainarrative",
      "title": "芯片股遭双杀，费半跌4.57%、英伟达降AA-",
      "type": "macro",
      "region": "全球 · 半导体/AI",
      "date": "更新 12-23",
      "updated": "2026-12-23",
      "summary": "美国会12-21通过出口管制法案，标普12-22将英伟达评级由AA降至AA-、展望负面；费半跌4.57%、30只仅1只涨，Anthropic跌7.17%。",
      "why": "政策与信用双压，前期反弹的芯片链再度遇冷。",
      "watch": "1 特朗普签不签；2 SOXX守不守137.03；3 中方反制。",
      "reverse": "道指只跌0.04%，亚马逊涨1.19%、Meta涨1.32%，不是系统性恐慌。",
      "verify": "法案签署且中方反制落地算兑现；否决或豁免算反驳。",
      "lat": 37.39,
      "lon": -122.08,
      "level": 5,
      "chain": [
        {
          "step": "出口管制过会",
          "text": "12-21国会通过待签字。"
        },
        {
          "step": "英伟达降级",
          "text": "AA→AA-、展望负面。"
        }
      ],
      "assets": [
        {
          "name": "纳斯达克100",
          "dir": "down",
          "note": "27528.26（-1.33%）"
        },
        {
          "name": "SOXX",
          "dir": "down",
          "note": "140.61（-4.68%）"
        },
        {
          "name": "SQQQ",
          "dir": "up",
          "note": "40.77（+3.93%）"
        }
      ],
      "sources": [
        {
          "name": "财联社·芯片重挫（12-23）",
          "url": "https://finance.eastmoney.com/a/202612233961656583.html",
          "time": "2026-12-23"
        },
        {
          "name": "财联社·英伟达降级（12-23）",
          "url": "https://www.cls.cn/detail/2569535",
          "time": "2026-12-23"
        },
        {
          "name": "中新经纬·收盘（12-23）",
          "url": "https://finance.eastmoney.com/a/202612233961660470.html",
          "time": "2026-12-23"
        }
      ]
    },
    {
      "id": "oil",
      "title": "布油结算93.90涨3.63%，五日累涨约13%",
      "type": "conflict",
      "region": "中东/全球 · 原油",
      "date": "更新 12-23",
      "updated": "2026-12-23",
      "summary": "12-22结算WTI84.34涨3.27%、布伦特93.90涨3.63%，创近三周新高；今晨本站布油91.49、WTI84.27。",
      "why": "袭击推升地缘溢价，油价跟通胀预期一起抬头。",
      "watch": "1 布油守不守94；2 海峡通行量；3 EIA库存。",
      "reverse": "波斯湾石油出口仍相对稳定，假期流动性清淡放大涨幅。",
      "verify": "布油站94且通行量续降算坐实；回落85下方算过剩主导。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 5,
      "chain": [
        {
          "step": "油轮连环遇袭",
          "text": "12-22四艘、23凌晨两艘。"
        },
        {
          "step": "结算创三周高",
          "text": "布油93.90、WTI84.34。"
        }
      ],
      "assets": [
        {
          "name": "WTI原油",
          "dir": "up",
          "note": "84.34（12-22结算）"
        },
        {
          "name": "布伦特原油",
          "dir": "up",
          "note": "93.90（12-22结算）"
        }
      ],
      "sources": [
        {
          "name": "中国基金报·结算（12-23）",
          "url": "https://www.chnfund.com/article/c31938e4-6f0e-7561-1f5d-3a25b17f0bd9",
          "time": "2026-12-23"
        },
        {
          "name": "华尔街见闻早餐（12-23）",
          "url": "https://news.qq.com/rain/a/20261223A04P3E00",
          "time": "2026-12-23"
        },
        {
          "name": "环球市场播报·原油（12-23）",
          "url": "https://so.html5.qq.com/page/real/search_news?docid=70000021_1576b2aebaf05952",
          "time": "2026-12-23"
        }
      ]
    },
    {
      "id": "hormuz",
      "title": "伊朗称又两艘油轮触雷，美军在阿曼湾打击商船",
      "type": "conflict",
      "region": "中东 · 霍尔木兹海峡",
      "date": "更新 12-23",
      "updated": "2026-12-23",
      "summary": "伊朗军队海军12-23凌晨称两艘油轮在海峡以东禁航区触雷起火；美军12-22称打击多次试图突破封锁的巴拿马旗商船Ken G，使其丧失动力。",
      "why": "双方都在加码，风险范围扩到阿曼湾和红海。",
      "watch": "1 胡塞对沙特袭击后续；2 通行量；3 特朗普会晤以总理后表态。",
      "reverse": "波斯湾出口仍相对稳定，尚未出现真正断供。",
      "verify": "海峡重开且出口稳定算缓和；再大规模触雷或能源设施被击算兑现。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 4,
      "chain": [
        {
          "step": "两艘油轮触雷",
          "text": "12-23凌晨、海峡以东。"
        },
        {
          "step": "美军打击商船",
          "text": "Ken G号丧失动力。"
        }
      ],
      "assets": [
        {
          "name": "海峡通行量",
          "dir": "down",
          "note": "低于常态"
        },
        {
          "name": "布伦特原油",
          "dir": "up",
          "note": "地缘溢价扩大"
        }
      ],
      "sources": [
        {
          "name": "央视网·两艘触雷（12-23）",
          "url": "https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&item_id=15791886256982175706&channelId=1119",
          "time": "2026-12-23"
        },
        {
          "name": "中国证券报·中东冲突（12-23）",
          "url": "https://finance.eastmoney.com/a/202612233961655320.html",
          "time": "2026-12-23"
        },
        {
          "name": "光明网·四艘爆炸（12-22）",
          "url": "https://m.gmw.cn/2026-12/22/content_1304597289.htm",
          "time": "2026-12-22"
        }
      ]
    },
    {
      "id": "xitrump",
      "title": "美会通过出口管制法案，中方警告坚决反制",
      "type": "talk",
      "region": "北美/亚太 · 经贸",
      "date": "更新 12-23",
      "updated": "2026-12-23",
      "summary": "美东12-21国会通过《2026年出口管制现代化法案》（含MATCH法案），送交特朗普签署；商务部12-22称如美方一意孤行必将反制，中半协同日发声明支持。",
      "why": "管制从参院通过升级到两院通过，但还没成法。",
      "watch": "1 特朗普签不签；2 中方反制清单；3 01-10休战到期。",
      "reverse": "特朗普称正研究、未明确签署，欧盟与荷兰公开反对MATCH条款。",
      "verify": "签署且中方反制落地算兑现；否决或谈成豁免算反驳。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 4,
      "chain": [
        {
          "step": "两院通过法案",
          "text": "12-21送交特朗普。"
        },
        {
          "step": "中方警告反制",
          "text": "商务部、中半协表态。"
        }
      ],
      "assets": [
        {
          "name": "对华芯片出口",
          "dir": "down",
          "note": "法案待签字"
        },
        {
          "name": "关税休战",
          "dir": "flat",
          "note": "01-10到期"
        }
      ],
      "sources": [
        {
          "name": "商务部·答记者问（12-22）",
          "url": "https://www.mofcom.gov.cn/xwfb/xwfyrth/art/2026/art_a9a02d7d0315477ea8d2fe44b020cdc5.html",
          "time": "2026-12-22"
        },
        {
          "name": "外交部·记者会（12-22）",
          "url": "https://www.fmprc.gov.cn/web/fyrbt_673021/202612/t20261222_12084355.shtml",
          "time": "2026-12-22"
        },
        {
          "name": "联合早报·中方反制（12-22）",
          "url": "https://www.zaobao.com.sg/news/china/story20261222-10192178",
          "time": "2026-12-22"
        },
        {
          "name": "环球网·MATCH法案（12-22）",
          "url": "https://finance.sina.cn/2026-12-22/detail-inkeyiae1968259.d.html",
          "time": "2026-12-22"
        }
      ]
    }
  ]
};
