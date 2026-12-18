// 世界局势事件：人工核校，每条带来源与时间。
window.WORLD_EVENTS = {
  "asOf": "2026-12-19",
  "note": "连涨3天但内部撕裂：Anthropic破2万亿进NDX，美光跌6.22%带崩存储链；加息概率升87.3%，VIX反而跌到17.4。",
  "items": [
    {
      "id": "fed",
      "title": "1月加息概率升到87.3%，特朗普喊降息",
      "type": "macro",
      "region": "美国 · 货币政策",
      "date": "更新 12-19",
      "updated": "2026-12-19",
      "summary": "CME 1月加息25bp概率87.3%（上期80.4%）、3月累计加50bp 62.8%；特朗普12-17称对沃什‘非常失望’。12-18尾盘10Y4.9752%、30Y5.3683%。(基金报/新浪12-18~19)",
      "why": "官员要压通胀，白宫要降息，方向相反。",
      "watch": "1 01-27会议；2 10Y守5%；3 日欧加息后遗症。",
      "reverse": "VIX跌14.58%到17.4，股市连涨不认鹰派。",
      "verify": "1月概率破90%且10Y上5%算兑现；回60%回4.5%算反驳。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 5,
      "chain": [
        {
          "step": "概率上调",
          "text": "1月加息概率87.3%。"
        },
        {
          "step": "官员与白宫分歧",
          "text": "特朗普喊降息。"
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
          "note": "87.3%"
        },
        {
          "name": "10年期美债",
          "dir": "flat",
          "note": "4.9752%（12-18尾盘）"
        }
      ],
      "sources": [
        {
          "name": "基金报·概率（12-18）",
          "url": "https://www.chnfund.com/article/6b8152fe-429b-217d-9406-3a2598408ed8",
          "time": "2026-12-18"
        },
        {
          "name": "财联社·特朗普（12-18）",
          "url": "https://www.cls.cn/detail/2565570",
          "time": "2026-12-18"
        },
        {
          "name": "新浪·美债（12-19）",
          "url": "https://finance.sina.com.cn/7x24/2026-12-19/doc-inkeqyxv1031951.shtml",
          "time": "2026-12-19"
        }
      ]
    },
    {
      "id": "ainarrative",
      "title": "连涨3天但存储链崩了，Anthropic破2万亿",
      "type": "macro",
      "region": "全球 · 半导体/AI",
      "date": "更新 12-19",
      "updated": "2026-12-19",
      "summary": "12-18道指涨1.23%、标普涨1.46%、纳指涨1.92%、NDX27826.76涨1.53%；Anthropic涨12.78%破2万亿、12-21进NDX；美光跌6.22%。(中新经纬/东财12-19)",
      "why": "AI软件强、存储硬件弱，指数被龙头撑住。",
      "watch": "1 连涨能否延续；2 SOXX守138.42；3 美光止跌。",
      "reverse": "BTIG说费半两日涨15%历史13次仅1次是真底。",
      "verify": "NDX站28800且SOXX守138.42算修复；破27245.53算失败。",
      "lat": 37.39,
      "lon": -122.08,
      "level": 5,
      "chain": [
        {
          "step": "Anthropic破2万亿",
          "text": "12-21纳入纳指100。"
        },
        {
          "step": "美光跌6.22%",
          "text": "存储链分化。"
        }
      ],
      "assets": [
        {
          "name": "纳斯达克100",
          "dir": "up",
          "note": "27826.76（+1.53%）"
        },
        {
          "name": "SOXX",
          "dir": "flat",
          "note": "148.74（-0.03%）"
        },
        {
          "name": "SQQQ",
          "dir": "down",
          "note": "39.46（-4.57%）"
        }
      ],
      "sources": [
        {
          "name": "中新经纬·收盘（12-19）",
          "url": "https://finance.eastmoney.com/a/202612193959508664.html",
          "time": "2026-12-19"
        },
        {
          "name": "证券时报·美光（12-18）",
          "url": "https://www.stcn.com/article/detail/4387655.html",
          "time": "2026-12-18"
        },
        {
          "name": "香港经济日报·BTIG（12-18）",
          "url": "https://inews.hket.com/article/4240723/",
          "time": "2026-12-18"
        }
      ]
    },
    {
      "id": "oil",
      "title": "伊朗外长称诉求不满足就不重开海峡",
      "type": "conflict",
      "region": "中东 · 霍尔木兹海峡",
      "date": "更新 12-19",
      "updated": "2026-12-19",
      "summary": "革命卫队称12-17共4艘油轮触雷；美媒称24小时内至少8艘遇袭。外长12-18称诉求满足前不重开海峡；12-18结算WTI81.25跌0.32%、布油90.02涨0.4%。(新华社/中新经纬12-18~19)",
      "why": "油轮出事但油价没涨，市场仍按过剩定价。",
      "watch": "1 海峡通行量；2 伊朗出口；3 EIA库存。",
      "reverse": "WSJ称能源价格下跌削弱伊朗筹码。",
      "verify": "布油连2天站90算坐实；破80算过剩主导；真断供作废。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 5,
      "chain": [
        {
          "step": "4艘油轮触雷",
          "text": "外长称不重开海峡。"
        },
        {
          "step": "油价反跌",
          "text": "WTI结算81.25。"
        }
      ],
      "assets": [
        {
          "name": "WTI原油",
          "dir": "down",
          "note": "81.25（结算）"
        },
        {
          "name": "布伦特原油",
          "dir": "up",
          "note": "90.02（结算）"
        }
      ],
      "sources": [
        {
          "name": "新华社·油轮（12-18）",
          "url": "https://my-h5news.app.xinhuanet.com/h5/article.html?articleId=20261218a81de0ba587c4434915bf456adc67efd",
          "time": "2026-12-18"
        },
        {
          "name": "南方财经·外长（12-18）",
          "url": "https://www.sfccn.com/2026/12-18/xMMDE1MjBfMjM0MzQxMA.html",
          "time": "2026-12-18"
        },
        {
          "name": "中新经纬·油价（12-19）",
          "url": "https://finance.eastmoney.com/a/202612193959508664.html",
          "time": "2026-12-19"
        }
      ]
    },
    {
      "id": "hormuz",
      "title": "美媒称24小时内8艘油轮遇袭，创开战最暴力一天",
      "type": "conflict",
      "region": "中东 · 制裁与航运",
      "date": "更新 12-19",
      "updated": "2026-12-19",
      "summary": "伊朗指挥官12-17称‘水雷可能和海峡里的鱼一样多’；美媒称过去24小时至少8艘油轮遇袭、6艘载原油；美军称7月来迫使170艘商船改道。(新浪/新华网12-18)",
      "why": "伊朗在加码施压，但没真断供。",
      "watch": "1 是否有美舰被袭；2 通行量；3 复谈信号。",
      "reverse": "雷扎伊虽启动打破封锁，但没给具体时间表。",
      "verify": "真重开且出口稳定算缓和；再大规模触雷算兑现。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 4,
      "chain": [
        {
          "step": "水雷公开宣示",
          "text": "8艘油轮遇袭。"
        },
        {
          "step": "美军迫使170艘改道",
          "text": "封锁持续。"
        }
      ],
      "assets": [
        {
          "name": "海峡通行量",
          "dir": "flat",
          "note": "重开与否待验证"
        },
        {
          "name": "伊朗石油收入",
          "dir": "flat",
          "note": "受航运与制裁影响"
        }
      ],
      "sources": [
        {
          "name": "新浪·8艘油轮（12-18）",
          "url": "https://cj.sina.com.cn/articles/view/1650111241/625ab30901901igyt",
          "time": "2026-12-18"
        },
        {
          "name": "新华网·打破封锁（12-18）",
          "url": "https://www.news.cn/world/20261218/94ca9a3cac2347d48c91b69b3667f350/c.html",
          "time": "2026-12-18"
        }
      ]
    },
    {
      "id": "xitrump",
      "title": "商务部称中美关税休战将进一步延期，未给期限",
      "type": "talk",
      "region": "北美/亚太 · 经贸",
      "date": "更新 12-19",
      "updated": "2026-12-19",
      "summary": "商务部黄玲12-17称落实吉隆坡安排进一步延期；格里尔称有信心01-10前延长、倾向短期展延；王毅称元首达成新合作共识、含芯片。(新华社/工商时报12-17~18)",
      "why": "措辞往前走了一步，但仍没落地日期。",
      "watch": "1 具体期限；2 芯片出口许可；3 01-10到期。",
      "reverse": "没给具体日期，仍可能只续短期。",
      "verify": "正式延期落地算兑现；到期中断或加码管制算反驳。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 4,
      "chain": [
        {
          "step": "元首会晤达成共识",
          "text": "商务部称进一步延期。"
        },
        {
          "step": "芯片合作意向",
          "text": "费半此前受益。"
        }
      ],
      "assets": [
        {
          "name": "对华芯片出口",
          "dir": "up",
          "note": "合作意向"
        },
        {
          "name": "关税休战",
          "dir": "flat",
          "note": "01-10到期待定"
        }
      ],
      "sources": [
        {
          "name": "商务部/新华社（12-17）",
          "url": "https://cacs.mofcom.gov.cn/article/gnwjmdt/sb/zm/202612/190127.html",
          "time": "2026-12-17"
        },
        {
          "name": "环球时报·延期（12-18）",
          "url": "https://www.163.com/news/article/LEDVME160001A1UG.html",
          "time": "2026-12-18"
        },
        {
          "name": "工商时报·王毅（12-18）",
          "url": "https://www.ctee.com.tw/news/20261218700149-430801",
          "time": "2026-12-18"
        }
      ]
    }
  ]
};
