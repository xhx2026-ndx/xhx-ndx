// 世界局势事件：人工核校，每条带来源与时间。
window.WORLD_EVENTS = {
  "asOf": "2026-12-11",
  "note": "CPI符合预期但核心仍高，1月加息概率升七成；AI融资担忧引爆3%暴跌；油轮爆炸油价反跌。",
  "items": [
    {
      "id": "fed",
      "title": "11月CPI符合预期，1月加息概率升到七成",
      "type": "macro",
      "region": "美国 · 货币政策",
      "date": "更新 12-11",
      "updated": "2026-12-11",
      "summary": "11月CPI环比-0.1%、同比3.7%、核心2.9%，四项符合预期；1月加息概率从67%升到71%-80%。(腾讯/财联社12-10~11)",
      "why": "核心同比2.9%仍高于9月2.6%，通胀粘性没消。",
      "watch": "1 01-26/27会议；2 下份CPI；3 期货1月加约18bp。",
      "reverse": "沃什称通胀没恶化、金融环境已收紧；股指曾V型反弹。",
      "verify": "核心环比≤0.1%且概率跌破50%算反驳；连续超0.3%且破80%算兑现。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 5,
      "chain": [
        {
          "step": "CPI四项符合预期",
          "text": "但核心同比2.9%仍偏高。"
        },
        {
          "step": "1月加息概率升到七成",
          "text": "市场看向01-26/27会议。"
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
          "note": "71%-80%"
        },
        {
          "name": "10年期美债",
          "dir": "down",
          "note": "4.9112%（12-10尾盘）"
        }
      ],
      "sources": [
        {
          "name": "腾讯·FX168（12-11）",
          "url": "https://news.qq.com/rain/a/20261211A00NTL00",
          "time": "2026-12-11"
        },
        {
          "name": "财联社·美债（12-11）",
          "url": "https://www.cls.cn/subject/7381",
          "time": "2026-12-11"
        },
        {
          "name": "钜亨网·Timiraos（12-10）",
          "url": "https://news.cnyes.com/news/id/6689768",
          "time": "2026-12-10"
        },
        {
          "name": "中新经纬（12-11）",
          "url": "https://www.jwview.com/jingwei/html/12-11/700216.shtml",
          "time": "2026-12-11"
        }
      ]
    },
    {
      "id": "ainarrative",
      "title": "AI融资担忧引爆抛售，英伟达跌5.46%",
      "type": "macro",
      "region": "全球 · 半导体/AI",
      "date": "更新 12-11",
      "updated": "2026-12-11",
      "summary": "Nscale暂停450亿美元数据中心项目找融资；英伟达首次警告伙伴难融资，跌5.46%；SOXX跌5.02%，三大指数跌约3%。(路透/中新经纬12-11)",
      "why": "12-09才因存储领涨，12-10就回吐，AI叙事反复。",
      "watch": "1 项目复工；2 英伟达10-Q；3 博通能否续涨。",
      "reverse": "博通逆势涨1.99%、中概金龙仅跌0.20%。",
      "verify": "SOXX收破118.18算趋势坏；连3天站132.94且NDX站28800算修复。",
      "lat": 37.39,
      "lon": -122.08,
      "level": 5,
      "chain": [
        {
          "step": "Nscale暂停450亿项目",
          "text": "AI融资担忧扩散。"
        },
        {
          "step": "SOXX跌5.02%、NDX跌3.25%",
          "text": "科技领跌大盘。"
        }
      ],
      "assets": [
        {
          "name": "纳斯达克100",
          "dir": "down",
          "note": "25980.12（-3.25%）"
        },
        {
          "name": "SOXX",
          "dir": "down",
          "note": "128.74（-5.02%）"
        },
        {
          "name": "SQQQ",
          "dir": "up",
          "note": "49.2（+9.7%）"
        }
      ],
      "sources": [
        {
          "name": "路透社（12-10）",
          "url": "https://www.reuters.com/business/wall-st-futures-drop-nvidia-warning-hawkish-fed-sap-sentiment-2026-12-10",
          "time": "2026-12-10"
        },
        {
          "name": "中新经纬（12-11）",
          "url": "https://www.jwview.com/jingwei/html/12-11/700216.shtml",
          "time": "2026-12-11"
        },
        {
          "name": "腾讯·FX168（12-11）",
          "url": "https://news.qq.com/rain/a/20261211A00NTL00",
          "time": "2026-12-11"
        }
      ]
    },
    {
      "id": "hormuz",
      "title": "油轮再爆炸，油价反被库存压住",
      "type": "conflict",
      "region": "中东 · 霍尔木兹海峡",
      "date": "更新 12-11",
      "updated": "2026-12-11",
      "summary": "伊朗称两艘油轮在霍尔木兹爆炸；至少7艘外海待命。但EIA库存连增5周，今晨WTI81.17、布油89.5。(新华网/金十12-10)",
      "why": "高盛估11月海湾出口恢复到88%，供给适应了袭击。",
      "watch": "1 海峡通行量；2 美方护航；3 下周三EIA。",
      "reverse": "袭击增多但油价没涨，说明库存与需求主导。",
      "verify": "布油连2天站95算溢价回来；破85算过剩主导；真断供作废。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 5,
      "chain": [
        {
          "step": "两艘油轮爆炸、7艘外海待命",
          "text": "地缘风险没消失。"
        },
        {
          "step": "今晨布油89.5反跌",
          "text": "库存增加压过溢价。"
        }
      ],
      "assets": [
        {
          "name": "WTI原油",
          "dir": "down",
          "note": "81.17（今晨）"
        },
        {
          "name": "布伦特原油",
          "dir": "down",
          "note": "89.5（今晨）"
        },
        {
          "name": "COMEX黄金",
          "dir": "down",
          "note": "3703.39（-1.13%）"
        }
      ],
      "sources": [
        {
          "name": "新华网·油轮爆炸（12-10）",
          "url": "https://news.yunnan.cn/system/2026/12/10/034214253.shtml",
          "time": "2026-12-10"
        },
        {
          "name": "金十数据（12-10）",
          "url": "https://xnews.jin10.com/details/237344",
          "time": "2026-12-10"
        },
        {
          "name": "新浪财经·美方喊话（12-10）",
          "url": "https://finance.sina.com.cn/roll/2026-12-10/doc-inkcrwsk6458670.shtml",
          "time": "2026-12-10"
        }
      ]
    },
    {
      "id": "xitrump",
      "title": "301关税仍是提案，01-10暂停到期是节点",
      "type": "talk",
      "region": "北美/亚太 · 经贸",
      "date": "更新 12-11",
      "updated": "2026-12-11",
      "summary": "对华基准最高20%、附件A10%、附件B豁免，备选40%；01-05意见截止、01-25听证；双方300亿美元对等降税，90%降至最惠国税率。(福步/中新网12-10)",
      "why": "决定最终税率是20%、豁免还是40%。",
      "watch": "1 正式清单；2 01-10续期；3 12-29机器人管制。",
      "reverse": "拟加税对越南35%、印度25%，不是只针对中国。",
      "verify": "正式公告加税算兑现；降税清单落地或续期算缓和。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 4,
      "chain": [
        {
          "step": "301仍是提案未生效",
          "text": "最高20%、备选40%。"
        },
        {
          "step": "01-10暂停到期",
          "text": "豁免与港口费待续。"
        }
      ],
      "assets": [
        {
          "name": "拟对华关税",
          "dir": "flat",
          "note": "最高20%提案"
        },
        {
          "name": "关税暂停",
          "dir": "flat",
          "note": "至美东01-09"
        },
        {
          "name": "机器人出口管制",
          "dir": "up",
          "note": "12-29施行"
        }
      ],
      "sources": [
        {
          "name": "福步外贸（12-10）",
          "url": "https://bbs.fobshanghai.com/thread-9360520-1-1.html",
          "time": "2026-12-10"
        },
        {
          "name": "中新网·腾讯（12-10）",
          "url": "https://news.qq.com/rain/a/20261210A0BX9C00",
          "time": "2026-12-10"
        }
      ]
    },
    {
      "id": "cpi",
      "title": "11月核心CPI同比2.9%，通胀仍顽固",
      "type": "macro",
      "region": "美国 · 物价数据",
      "date": "更新 12-11",
      "updated": "2026-12-11",
      "summary": "11月CPI环比-0.1%、同比3.7%；核心环比0.2%、同比2.9%，四项符合预期。汽油跌8.6%拉低整体。(腾讯/财联社12-10)",
      "why": "核心高于9月2.6%，一个月改善不足以让美联储转向。",
      "watch": "1 核心环比；2 食品同比3.4%；3 下次CPI。",
      "reverse": "整体CPI环比转负，能源同比仍涨13.9%。",
      "verify": "核心环比连续≤0.1%算通胀回落；≥0.3%算顽固。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 3,
      "chain": [
        {
          "step": "11月CPI四项符合预期",
          "text": "整体环比转负。"
        },
        {
          "step": "核心同比2.9%仍高",
          "text": "粘性支撑加息预期。"
        }
      ],
      "assets": [
        {
          "name": "美国11月CPI",
          "dir": "down",
          "note": "同比3.7%"
        },
        {
          "name": "核心CPI",
          "dir": "flat",
          "note": "同比2.9%"
        }
      ],
      "sources": [
        {
          "name": "腾讯·FX168（12-11）",
          "url": "https://news.qq.com/rain/a/20261211A00NTL00",
          "time": "2026-12-11"
        },
        {
          "name": "财联社（12-11）",
          "url": "https://www.cls.cn/subject/7381",
          "time": "2026-12-11"
        },
        {
          "name": "每经·金融早参（12-10）",
          "url": "https://www.nbd.com.cn/articles/2026-12-10/4674848.html",
          "time": "2026-12-10"
        }
      ]
    }
  ]
};
