// 世界局势事件：人工核校，每条带来源与时间。
window.WORLD_EVENTS = {
  "asOf": "2026-12-09",
  "note": "科技股反弹NDX涨0.9%；三艘油轮触雷油价反涨近1%；加息25bp约95%，焦点在2027点阵图。",
  "items": [
    {
      "id": "hormuz",
      "title": "三艘油轮触雷，油价反涨近1%",
      "type": "conflict",
      "region": "中东 · 霍尔木兹海峡",
      "date": "更新 12-09",
      "updated": "2026-12-09",
      "summary": "12-08伊朗称三艘油轮在霍尔木兹触雷起火，两艘在美军战机掩护下走未授权航线；重申诉求满足前海峡不重开。(新华社/央视12-09)",
      "why": "WTI结算82.29涨0.86%、布油90.75涨0.96%；地缘溢价小幅回来。",
      "watch": "1 海峡通行量；2 美军护航；3 下周三EIA库存。",
      "reverse": "油价只涨近1%，说明供给与需求仍主导。",
      "verify": "布油连2天收站95算地缘溢价回来；跌破85算过剩主导；断供作废。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 5,
      "chain": [
        {
          "step": "三艘油轮在海峡触雷",
          "text": "伊朗称美军护航无效。"
        },
        {
          "step": "WTI结算82.29涨0.86%",
          "text": "地缘溢价小幅回来。"
        }
      ],
      "assets": [
        {
          "name": "WTI原油",
          "dir": "up",
          "note": "82.29（12-08结算）"
        },
        {
          "name": "布伦特原油",
          "dir": "up",
          "note": "90.75（12-08结算）"
        },
        {
          "name": "COMEX黄金",
          "dir": "flat",
          "note": "3778.25（12-09早）"
        }
      ],
      "sources": [
        {
          "name": "新华社（12-09）：三艘油轮触雷",
          "url": "https://www.news.cn/world/20261209/56c2a963fdf944a58fe0ee9e723acc36/c.html",
          "time": "2026-12-09"
        },
        {
          "name": "央视新闻（12-08）：美军护航无效",
          "url": "https://ysxw.cctv.cn/article.html?toc_style_id=feeds_default&t=1796755915794&item_id=14920926208972355234&channelId=1119",
          "time": "2026-12-08"
        },
        {
          "name": "新华社·油价（12-09）",
          "url": "https://www.news.cn/fortune/20261209/60632851b2604ea099c4a42081a7adb7/c.html",
          "time": "2026-12-09"
        }
      ]
    },
    {
      "id": "fed",
      "title": "FOMC前夜，加息25bp概率95.2%",
      "type": "macro",
      "region": "美国 · 货币政策",
      "date": "更新 12-09",
      "updated": "2026-12-09",
      "summary": "CME 12月加25bp95.2%、50bp4.8%；上期25bp为94.6%。市场押注2027年11月利率约4.65%。(腾讯12-09/汇通12-08)",
      "why": "10Y5.0096%、30Y5.3758%纽约尾盘，从连2日回落转升。",
      "watch": "1 12-10 03:00点阵图；2 2027加息次数；3 1月指引。",
      "reverse": "沃什弱化前瞻指引；威廉姆斯称通胀回2%仍有大量工作。",
      "verify": "只加25bp且2027点阵图不超2次算兑现；加50bp或上修到3次算反驳。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 4,
      "chain": [
        {
          "step": "12月加25bp约95%",
          "text": "50bp押注不到5%。"
        },
        {
          "step": "分歧在2027点阵图",
          "text": "市场定价超最鹰预测。"
        }
      ],
      "assets": [
        {
          "name": "12月加25bp",
          "dir": "up",
          "note": "95.2%（CME）"
        },
        {
          "name": "10年期美债",
          "dir": "up",
          "note": "5.0096%（12-08尾盘）"
        },
        {
          "name": "30年期美债",
          "dir": "up",
          "note": "5.3758%（12-08尾盘）"
        }
      ],
      "sources": [
        {
          "name": "腾讯·FX168（12-09）：概率与点阵图",
          "url": "https://news.qq.com/rain/a/20261209A00IU400",
          "time": "2026-12-09"
        },
        {
          "name": "新华财经（12-08）：加息几无悬念",
          "url": "https://m.cnfin.com/hg-lb/zixun/20261208/4506104_1.html",
          "time": "2026-12-08"
        },
        {
          "name": "汇通网（12-08）：CME概率",
          "url": "https://www.fx678.com/C/20261208/202612080526452469.html",
          "time": "2026-12-08"
        },
        {
          "name": "东方财富（12-09）：美债尾盘",
          "url": "https://finance.eastmoney.com/a/202612083950432758.html",
          "time": "2026-12-09"
        }
      ]
    },
    {
      "id": "ainarrative",
      "title": "科技股反弹，NDX涨0.9%",
      "type": "macro",
      "region": "全球 · 半导体/AI",
      "date": "更新 12-09",
      "updated": "2026-12-09",
      "summary": "12-08纳指24026.11涨0.84%、道指50738.8涨0.63%、标普7257.08涨0.48%；NDX26691.38涨0.9%。",
      "why": "微软涨3.99%、SpaceX涨超5%；但美光跌1.91%、AMD跌超2%，反弹分化。",
      "watch": "1 反弹能否延续；2 黄仁勋12-10听证；3 10-Q补齐。",
      "reverse": "纳指金龙只微涨0.06%、SK海力士涨超2%，存储链没全面回补。",
      "verify": "NDX收站28800且SOXX回140.56算修复；SOXX破118.18算趋势坏。",
      "lat": 37.39,
      "lon": -122.08,
      "level": 5,
      "chain": [
        {
          "step": "科技股从两日抛售反弹",
          "text": "NDX26691.38涨0.9%。"
        },
        {
          "step": "SOXX130.95跌0.69%",
          "text": "SQQQ45.7跌2.6%。"
        }
      ],
      "assets": [
        {
          "name": "纳斯达克100",
          "dir": "up",
          "note": "26691.38（+0.9%）"
        },
        {
          "name": "SOXX",
          "dir": "down",
          "note": "130.95（-0.69%）"
        },
        {
          "name": "SQQQ",
          "dir": "down",
          "note": "45.7（-2.6%）"
        }
      ],
      "sources": [
        {
          "name": "中新经纬（12-09）：指数与个股",
          "url": "https://www.jwview.com/jingwei/html/12-09/699963.shtml",
          "time": "2026-12-09"
        },
        {
          "name": "新华社（12-08）：三大指数",
          "url": "https://my-h5news.app.xinhuanet.com/h5/article.html?articleId=20261209c03f3adc2bdb4da3849e3b3a5a07e725",
          "time": "2026-12-08"
        },
        {
          "name": "本站行情（12-09刷新）",
          "url": "https://xhx2026-ndx.github.io/xhx-ndx/",
          "time": "2026-12-09"
        }
      ]
    },
    {
      "id": "xitrump",
      "title": "301三档方案明确，最高20%仍是提案",
      "type": "talk",
      "region": "北美/亚太 · 经贸",
      "date": "更新 12-09",
      "updated": "2026-12-09",
      "summary": "USTR 12-02公告：Annex A约2121税号最高10%、Annex B 77税号全免、其他最高20%；旧301豁免延至美东01-09。",
      "why": "中美吉隆坡共识延迟到2027年1月；300亿对300亿清单对应全免档。",
      "watch": "1 正式清单；2 01-05意见截止；3 01-09暂停是否续期。",
      "reverse": "同期还在调查欧盟、日韩、越南等，不是只针对中国。",
      "verify": "正式公告加税算风险兑现；降税清单落地或暂停续期算缓和。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 4,
      "chain": [
        {
          "step": "301三档方案明确",
          "text": "最高20%仍是提案。"
        },
        {
          "step": "01-09暂停到期",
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
          "name": "机器人出口管制",
          "dir": "up",
          "note": "12-29施行"
        },
        {
          "name": "关税暂停",
          "dir": "flat",
          "note": "至美东01-09"
        }
      ],
      "sources": [
        {
          "name": "网易（12-02）：301拟议三档",
          "url": "https://www.163.com/dy/article/LD8AJ19A05484D40.html",
          "time": "2026-12-02"
        },
        {
          "name": "雨果跨境（12-03）：分档细节",
          "url": "https://m.cifnews.com/news/20273e49bc80",
          "time": "2026-12-03"
        },
        {
          "name": "咸阳市贸促会（12-08）：豁免延期",
          "url": "http://www.ccpit-xianyang.com/xxzx_0/mcdt_18861/202612/t20261208_2145517.html",
          "time": "2026-12-08"
        }
      ]
    },
    {
      "id": "supply",
      "title": "触雷后油价止跌，两合约反涨近1%",
      "type": "macro",
      "region": "全球 · 原油供给",
      "date": "更新 12-09",
      "updated": "2026-12-09",
      "summary": "12-08 WTI结算82.29涨0.86%、布油90.75涨0.96%；今晨82.16/90.78。三艘油轮触雷未断供。",
      "why": "库存四连增后，需求与供给压力仍在；地缘溢价小幅回来。",
      "watch": "1 下周三EIA库存；2 沙特装船量；3 海峡直接流量。",
      "reverse": "3艘油轮触雷但涨幅不到1%，地缘风险没变成大涨价。",
      "verify": "库存转降且布油连2天收站95算地缘回归；破85算过剩主导。",
      "lat": 48.86,
      "lon": 2.35,
      "level": 4,
      "chain": [
        {
          "step": "12-08两合约反涨近1%",
          "text": "布油90.75。"
        },
        {
          "step": "袭船未断供",
          "text": "地缘溢价仅小幅回来。"
        }
      ],
      "assets": [
        {
          "name": "WTI原油",
          "dir": "up",
          "note": "82.29（12-08结算）"
        },
        {
          "name": "布伦特原油",
          "dir": "up",
          "note": "90.75（12-08结算）"
        }
      ],
      "sources": [
        {
          "name": "新华社·油价（12-09）",
          "url": "https://www.news.cn/fortune/20261209/60632851b2604ea099c4a42081a7adb7/c.html",
          "time": "2026-12-09"
        },
        {
          "name": "本站行情（12-09刷新）",
          "url": "https://xhx2026-ndx.github.io/xhx-ndx/",
          "time": "2026-12-09"
        }
      ]
    }
  ]
};
