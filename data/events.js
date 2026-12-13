// 世界局势事件：人工核校，每条带来源与时间。
window.WORLD_EVENTS = {
  "asOf": "2026-12-14",
  "note": "周末5艘油轮触雷但美军否认、油价没动；美对电池储能开232调查；1月加息概率约80%，看12-15 PPI。",
  "items": [
    {
      "id": "fed",
      "title": "1月加息概率约80%，债市只押两次",
      "type": "macro",
      "region": "美国 · 货币政策",
      "date": "更新 12-14",
      "updated": "2026-12-14",
      "summary": "CME显示1月加息25bp概率82.7%（汇通12-12），同花顺12-13报80.4%；3月累计加50bp概率52.8%。但10Y本周跌12.85bp至4.8831%。(汇通/同花顺12-12~13)",
      "why": "官员比期货鹰，但交易员只押两次，债市没跟官员走。",
      "watch": "1 12-15 PPI；2 01-26/27会议；3 核心服务通胀。",
      "reverse": "巴尔金倾向放慢，沃什称整体还难言紧缩。",
      "verify": "概率破90%且10Y重上5%算兑现；跌回60%且10Y回4.5%算反驳。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 5,
      "chain": [
        {
          "step": "多位官员放鹰",
          "text": "1月概率约80%。"
        },
        {
          "step": "债市只押两次",
          "text": "10Y本周跌12.85bp。"
        }
      ],
      "assets": [
        {
          "name": "联邦基金利率",
          "dir": "flat",
          "note": "4.00%-4.25%"
        },
        {
          "name": "1月加息概率",
          "dir": "up",
          "note": "82.7%"
        },
        {
          "name": "10年期美债",
          "dir": "down",
          "note": "4.8831%（12-11尾盘）"
        }
      ],
      "sources": [
        {
          "name": "汇通·CME（12-12）",
          "url": "https://www.fx678.com/C/20261212/202612120550511125.html",
          "time": "2026-12-12"
        },
        {
          "name": "同花顺·官员（12-13）",
          "url": "https://m.10jqka.com.cn/20261213/c682824741.shtml",
          "time": "2026-12-13"
        },
        {
          "name": "新浪·美债（12-12）",
          "url": "https://finance.sina.com.cn/7x24/2026-12-12/doc-inkcvcat3180260.shtml",
          "time": "2026-12-12"
        }
      ]
    },
    {
      "id": "oil",
      "title": "5艘油轮触雷但油价没动",
      "type": "conflict",
      "region": "中东 · 霍尔木兹海峡",
      "date": "更新 12-14",
      "updated": "2026-12-14",
      "summary": "革命卫队13日说12日晚以来5艘油轮触雷、美军损失MQ-9；但美军中央司令部否认国际航道有雷。今晨布油84.98、WTI77.24。(新华社/新浪12-13)",
      "why": "地缘说法打架，价格没反应，市场仍按过剩定价。",
      "watch": "1 周一开盘；2 海峡通行量；3 周三EIA库存。",
      "reverse": "美众议院12-10通过法案，未经国会授权不得对伊朗动武。",
      "verify": "布油连2天站95算溢价回来；破80算过剩主导；真断供作废。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 5,
      "chain": [
        {
          "step": "周末5艘油轮触雷",
          "text": "美军否认航道有雷。"
        },
        {
          "step": "油价今晨企稳",
          "text": "地缘溢价没被定价。"
        }
      ],
      "assets": [
        {
          "name": "WTI原油",
          "dir": "flat",
          "note": "77.24（今晨）"
        },
        {
          "name": "布伦特原油",
          "dir": "flat",
          "note": "84.98（今晨）"
        }
      ],
      "sources": [
        {
          "name": "新华社·油轮（12-13）",
          "url": "https://my-h5news.app.xinhuanet.com/h5/article.html?articleId=20261213ed4257fb9ce640d5afd6c08b26590773",
          "time": "2026-12-13"
        },
        {
          "name": "新浪·美军否认（12-13）",
          "url": "https://cj.sina.com.cn/articles/view/5993531560/1653e08a801901qyur?finpagefr=p_104_js",
          "time": "2026-12-13"
        },
        {
          "name": "环球网·油价（12-12）",
          "url": "https://3w.huanqiu.com/a/c36dc8/4UOUYaLUKMB?agt=23",
          "time": "2026-12-12"
        }
      ]
    },
    {
      "id": "hormuz",
      "title": "美伊说法打架，通行量是硬指标",
      "type": "conflict",
      "region": "中东 · 制裁与航运",
      "date": "更新 12-14",
      "updated": "2026-12-14",
      "summary": "革命卫队13日说5艘油轮在未授权航线触雷并俘获无人机；美军中央司令部同日称国际航道无水雷、从无船在国际航道触雷。(新华社/新浪12-13)",
      "why": "谁在说谎看数据不看表态，海峡通行量能证伪。",
      "watch": "1 通行量；2 伊朗出口；3 01-01海峡禁令。",
      "reverse": "11月全球原油产量基本恢复战前水平，供给没断。",
      "verify": "通行恢复且出口稳定算缓和；断崖或再触雷算兑现。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 4,
      "chain": [
        {
          "step": "伊朗称5艘触雷",
          "text": "美军否认有雷。"
        },
        {
          "step": "产量恢复战前",
          "text": "实际供给未断。"
        }
      ],
      "assets": [
        {
          "name": "海峡通行量",
          "dir": "flat",
          "note": "说法打架待验证"
        },
        {
          "name": "全球原油产量",
          "dir": "flat",
          "note": "11月基本恢复战前"
        }
      ],
      "sources": [
        {
          "name": "新华社·油轮（12-13）",
          "url": "https://my-h5news.app.xinhuanet.com/h5/article.html?articleId=20261213ed4257fb9ce640d5afd6c08b26590773",
          "time": "2026-12-13"
        },
        {
          "name": "新浪·美军否认（12-13）",
          "url": "https://cj.sina.com.cn/articles/view/5993531560/1653e08a801901qyur?finpagefr=p_104_js",
          "time": "2026-12-13"
        },
        {
          "name": "新浪·原油周报（12-13）",
          "url": "https://stock.finance.sina.com.cn/stock/go.php/vReport_Show/kind/lastest/rptid/850490804748/index.phtml",
          "time": "2026-12-13"
        }
      ]
    },
    {
      "id": "ainarrative",
      "title": "博通带芯片反弹，周线仍跌",
      "type": "macro",
      "region": "全球 · 半导体/AI",
      "date": "更新 12-14",
      "updated": "2026-12-14",
      "summary": "博通涨8.72%，四季报AI芯片收入同比增245%、批200亿美元回购；费半涨4.24%，NDX涨1.28%。标普周跌3.16%，连两周下跌。(环球网/本站12-12)",
      "why": "一天财报驱动的反弹，还没改掉周线跌势。",
      "watch": "1 博能否续涨；2 SOXX连3天站132.17；3 英伟达10-Q。",
      "reverse": "英伟达只涨1.56%、道指跌0.31%、能源板块跌4.85%。",
      "verify": "NDX收站28800且SOXX连3天站132.17算修复；破25946.83算失败。",
      "lat": 37.39,
      "lon": -122.08,
      "level": 5,
      "chain": [
        {
          "step": "博通AI收入增245%",
          "text": "芯片股周五领涨。"
        },
        {
          "step": "三大指数周线仍跌",
          "text": "反弹不等于转势。"
        }
      ],
      "assets": [
        {
          "name": "纳斯达克100",
          "dir": "up",
          "note": "26312.85（+1.28%）"
        },
        {
          "name": "SOXX",
          "dir": "up",
          "note": "133.75（+3.89%）"
        },
        {
          "name": "SQQQ",
          "dir": "down",
          "note": "47.46（-3.54%）"
        }
      ],
      "sources": [
        {
          "name": "中证网·指数（12-12）",
          "url": "https://www.cs.com.cn/hw2020/2026/12/12/detail_2026121210058650.html",
          "time": "2026-12-12"
        },
        {
          "name": "环球网·油价（12-12）",
          "url": "https://3w.huanqiu.com/a/c36dc8/4UOUYaLUKMB?agt=23",
          "time": "2026-12-12"
        }
      ]
    },
    {
      "id": "xitrump",
      "title": "美对电池储能开232调查，301仍提案",
      "type": "talk",
      "region": "北美/亚太 · 经贸",
      "date": "更新 12-14",
      "updated": "2026-12-14",
      "summary": "美商务部12-11对进口电池、储能系统、逆变器和PCS启动232调查；中国产储能电池综合关税已约40.9%。301最高20%/备选40%仍是提案。(同花顺/廉政报12月)",
      "why": "关税压不住就换安全调查，但调查不是加税。",
      "watch": "1 是否转加税；2 01-05意见截止；3 01-25听证、01-10暂停到期。",
      "reverse": "约300亿美元对等降税清单仍在磋商。",
      "verify": "正式加税或设限算兑现；调查淡化、暂停续期算缓和。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 4,
      "chain": [
        {
          "step": "电池储能启动232调查",
          "text": "可能成为加税依据。"
        },
        {
          "step": "301仍是提案",
          "text": "01-10暂停到期待续。"
        }
      ],
      "assets": [
        {
          "name": "储能电池综合关税",
          "dir": "up",
          "note": "约40.9%"
        },
        {
          "name": "拟对华301关税",
          "dir": "flat",
          "note": "最高20%提案"
        }
      ],
      "sources": [
        {
          "name": "同花顺·电池232（12-13）",
          "url": "https://m.10jqka.com.cn/20261213/c682823741.shtml",
          "time": "2026-12-13"
        },
        {
          "name": "廉政报·301延期（12月）",
          "url": "https://icac.news/news/external-c50d5dc2975748aeb9f1504b0db55f85/magazine",
          "time": "2026-12"
        }
      ]
    }
  ]
};
