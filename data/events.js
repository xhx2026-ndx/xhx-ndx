// 世界局势事件：人工核校，每条带来源与时间。
window.WORLD_EVENTS = {
  "asOf": "2026-12-20",
  "note": "威廉姆斯放鹰点名AI，债市却创纪录押注10Y破4%；油价本周涨5%布油重返90。",
  "items": [
    {
      "id": "fed",
      "title": "威廉姆斯点名AI放鹰，债市却押注10Y跌破4%",
      "type": "macro",
      "region": "美国 · 货币政策",
      "date": "更新 12-20",
      "updated": "2026-12-20",
      "summary": "12-19威廉姆斯称通胀从供给转需求、AI投资是主因、还需加息，预计明年增长2.5%；1月加息概率87.3%。12-18尾盘10Y4.9752%、30Y5.3683%。(财联社/东财12-19)",
      "why": "官员要加息，债市却押注降息，方向相反。",
      "watch": "1 债市押注规模；2 10Y守5%；3 01-27会议。",
      "reverse": "债市创纪录押注10Y破4%，赌AI泡沫破裂逼联储转鸽。",
      "verify": "10Y破5%且概率破90%算鹰派兑现；10Y破4%算反向押注赢。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 5,
      "chain": [
        {
          "step": "威廉姆斯放鹰",
          "text": "点名AI推通胀。"
        },
        {
          "step": "债市反向押注",
          "text": "赌10Y破4%。"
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
          "dir": "flat",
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
          "name": "财联社·威廉姆斯（12-19）",
          "url": "https://finance.sina.cn/2026-12-19/detail-inkequse0494515.d.html",
          "time": "2026-12-19"
        },
        {
          "name": "华尔街见闻·债市押注（12-19）",
          "url": "https://wallstreetcn.com/articles/3788478",
          "time": "2026-12-19"
        },
        {
          "name": "东方财富·10Y30Y（12-19）",
          "url": "https://caifuhao.eastmoney.com/news/20261219045226270276540",
          "time": "2026-12-19"
        }
      ]
    },
    {
      "id": "ainarrative",
      "title": "连涨收官，下周一Anthropic正式进NDX",
      "type": "macro",
      "region": "全球 · 半导体/AI",
      "date": "更新 12-20",
      "updated": "2026-12-20",
      "summary": "12-18 NDX27826.76涨1.53%、本周纳指累涨5.51%；Anthropic涨12.78%破2万亿、12-21进NDX；美光跌6.22%。密歇根消费者信心终值56.4创10个月高。(新浪/腾讯12-19)",
      "why": "AI软件强、存储硬件弱，指数被龙头撑住。",
      "watch": "1 纳入后能否守住；2 SOXX守138.42；3 美光止跌。",
      "reverse": "高盛警告AI投资周期冲击被低估；BTIG说13次两日涨15%只1次真底。",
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
          "name": "新浪·收盘（12-19）",
          "url": "https://finance.sina.cn/2026-12-19/detail-inkeshtf0771355.d.html",
          "time": "2026-12-19"
        },
        {
          "name": "腾讯·外盘头条（12-19）",
          "url": "https://news.qq.com/rain/a/20261219A04BFX00",
          "time": "2026-12-19"
        },
        {
          "name": "证券时报·美光（12-18）",
          "url": "https://www.stcn.com/article/detail/4387655.html",
          "time": "2026-12-18"
        }
      ]
    },
    {
      "id": "oil",
      "title": "油价本周涨5%，布油重返90美元",
      "type": "conflict",
      "region": "中东/全球 · 原油",
      "date": "更新 12-20",
      "updated": "2026-12-20",
      "summary": "12-18结算WTI81.25、布油90.02重返90；全周WTI涨5.25%、布油涨6.19%创近两月最大周涨。EIA库存意外降207.4万桶、六周来首次去库。(财联社/中国基金报12-19)",
      "why": "地缘、库存去化和空头回补，三因子共振。",
      "watch": "1 海峡通行量；2 下周EIA库存；3 IEA过剩预期。",
      "reverse": "IEA仍预计明年过剩250万桶/日；金投网称是空头回补不是新趋势。",
      "verify": "布油连2天站90算坐实；回80算过剩主导；真断供作废。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 5,
      "chain": [
        {
          "step": "EIA意外去库",
          "text": "降207.4万桶。"
        },
        {
          "step": "油价周涨5%",
          "text": "布油重返90。"
        }
      ],
      "assets": [
        {
          "name": "WTI原油",
          "dir": "up",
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
          "name": "财联社·油价周涨（12-19）",
          "url": "https://finance.eastmoney.com/a/202612193959729040.html",
          "time": "2026-12-19"
        },
        {
          "name": "中国基金报·EIA（12-19）",
          "url": "https://www.chnfund.com/article/17a11a63-ac88-59b2-bbc9-3a259ec7345b",
          "time": "2026-12-19"
        },
        {
          "name": "汇通·EIA库存（12-19）",
          "url": "https://gold.fx678.com/content/202612191624135247.shtml",
          "time": "2026-12-19"
        }
      ]
    },
    {
      "id": "hormuz",
      "title": "伊朗称12-19又有4艘油轮爆炸起火",
      "type": "conflict",
      "region": "中东 · 霍尔木兹海峡",
      "date": "更新 12-20",
      "updated": "2026-12-20",
      "summary": "革命卫队12-19称当天4艘油轮在霍尔木兹爆炸起火，含2艘船对船转运时爆炸；并称应对行动不受地理范围限制。12-17曾称24小时8艘遇袭。(新华社/财联社12-19~20)",
      "why": "伊朗在加码施压，但没真断供。",
      "watch": "1 是否有美舰被袭；2 通行量；3 复谈信号。",
      "reverse": "油价这次地缘溢价真扩了，跟上周触雷不涨不同。",
      "verify": "真重开且出口稳定算缓和；再大规模触雷算兑现。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 4,
      "chain": [
        {
          "step": "4艘油轮爆炸",
          "text": "含2艘转运时爆炸。"
        },
        {
          "step": "威胁扩范围",
          "text": "不受地理限制。"
        }
      ],
      "assets": [
        {
          "name": "海峡通行量",
          "dir": "flat",
          "note": "重开与否待验证"
        },
        {
          "name": "布伦特原油",
          "dir": "up",
          "note": "地缘溢价回升"
        }
      ],
      "sources": [
        {
          "name": "新华社·4艘油轮（12-20）",
          "url": "https://my-h5news.app.xinhuanet.com/h5/article.html?articleId=2026122033ca76e5402d4fbca3f763f2e8310155",
          "time": "2026-12-20"
        },
        {
          "name": "财联社·4艘（12-20）",
          "url": "https://www.cls.cn/detail/2566880",
          "time": "2026-12-20"
        }
      ]
    },
    {
      "id": "xitrump",
      "title": "商务部称中美关税休战将进一步延期",
      "type": "talk",
      "region": "北美/亚太 · 经贸",
      "date": "更新 12-20",
      "updated": "2026-12-20",
      "summary": "商务部黄玲12-17称落实吉隆坡安排进一步延期、未给期限；格里尔称有信心01-10前延长、倾向短期展延；王毅称元首达成新合作共识含芯片。(商务部/大公报12-17)",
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
          "name": "大公网·延期（12-17）",
          "url": "https://www.takungpao.cn/news/2026/12/01MA2YNJSRSZSFK9HBJ22SJJ45.html",
          "time": "2026-12-17"
        }
      ]
    }
    ]
};
