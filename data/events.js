// 世界局势事件：人工核校，每条带来源与时间。
window.WORLD_EVENTS = {
  "asOf": "2026-12-15",
  "note": "AI融资担忧压垮科技股，三大指数跌超1%；1月加息概率82.7%；6艘油轮触雷油价没动。",
  "items": [
    {
      "id": "fed",
      "title": "1月加息概率82.7%，但债市收益率反跌",
      "type": "macro",
      "region": "美国 · 货币政策",
      "date": "更新 12-15",
      "updated": "2026-12-15",
      "summary": "CME 12-15显示1月加息25bp概率82.7%（维持17.3%），3月累计加50bp概率53.0%；但10Y尾盘4.8592%跌3.39bp。(财联社/东财12-15)",
      "why": "官员偏鹰，但债市用收益率投票：只押两次。",
      "watch": "1 12-15 PPI；2 12-16零售；3 01-27会议。",
      "reverse": "12月点阵图指向2027加两次、中值4.6%，比官员嘴上还鹰。",
      "verify": "概率破90%且10Y重上5%算兑现；跌回60%且10Y回4.5%算反驳。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 5,
      "chain": [
        {
          "step": "官员放鹰",
          "text": "1月概率82.7%。"
        },
        {
          "step": "债市反跌",
          "text": "10Y跌3.39bp。"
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
          "note": "82.7%"
        },
        {
          "name": "10年期美债",
          "dir": "down",
          "note": "4.8592%（12-14尾盘）"
        }
      ],
      "sources": [
        {
          "name": "财联社·CME（12-15）",
          "url": "https://gu.qq.com/resources/shy/news/detail-v2/index.html?t=1#/index?_tentrees_trans=0&id=SN202612150619179763989f",
          "time": "2026-12-15"
        },
        {
          "name": "东财·美债尾盘（12-15）",
          "url": "https://finance.eastmoney.com/a/202612143955027079.html",
          "time": "2026-12-15"
        }
      ]
    },
    {
      "id": "ainarrative",
      "title": "AI融资担忧发酵，三大指数跌超1%",
      "type": "macro",
      "region": "全球 · 半导体/AI",
      "date": "更新 12-15",
      "updated": "2026-12-15",
      "summary": "12-14道指跌1.01%、标普跌1.15%、纳指跌1.18%，NDX25951.63跌1.37%。Nscale暂停数据中心，英伟达跌3.07%创年内新低。(财联社/中新经纬12-15)",
      "why": "融资问题比估值更吓人，AI基建的钱从哪来成了焦点。",
      "watch": "1 英伟达10-Q；2 SOXX站131.67；3 甲骨文/美光财报。",
      "reverse": "特斯拉涨3.84%、亚马逊涨0.35%、甲骨文盘后续涨。",
      "verify": "NDX收复28800且SOXX连3天站131.67算修复；破25947.61算失败。",
      "lat": 37.39,
      "lon": -122.08,
      "level": 5,
      "chain": [
        {
          "step": "Nscale暂停数据中心",
          "text": "AI融资担忧再起。"
        },
        {
          "step": "英伟达创年内新低",
          "text": "费半跌3.07%。"
        }
      ],
      "assets": [
        {
          "name": "纳斯达克100",
          "dir": "down",
          "note": "25951.63（-1.37%）"
        },
        {
          "name": "SOXX",
          "dir": "down",
          "note": "129.36（-3.28%）"
        },
        {
          "name": "SQQQ",
          "dir": "up",
          "note": "49.38（+4.05%）"
        }
      ],
      "sources": [
        {
          "name": "财联社·收盘（12-15）",
          "url": "https://finance.eastmoney.com/a/202612153955087247.html",
          "time": "2026-12-15"
        },
        {
          "name": "中新经纬·收盘（12-15）",
          "url": "https://www.jwview.com/jingwei/html/12-15/700626.shtml",
          "time": "2026-12-15"
        }
      ]
    },
    {
      "id": "oil",
      "title": "6艘油轮触雷，油价还是没动",
      "type": "conflict",
      "region": "中东 · 霍尔木兹海峡",
      "date": "更新 12-15",
      "updated": "2026-12-15",
      "summary": "伊朗海军14日称6艘油轮在霍尔木兹海峡东部触雷起火，革命卫队另称2艘爆炸；美军中央司令部否认国际航道有雷。WTI结算77.52涨0.41%。(新华社/新华财经12-14)",
      "why": "说法打架，价格不涨，市场仍按过剩定价。",
      "watch": "1 海峡通行量；2 伊朗出口；3 EIA库存。",
      "reverse": "伊朗称海峡仍在其控制下、须书面接受七项条件才谈。",
      "verify": "布油连2天站95算溢价回来；破80算过剩主导；真断供作废。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 5,
      "chain": [
        {
          "step": "伊朗称6艘触雷",
          "text": "美军否认有雷。"
        },
        {
          "step": "油价只微涨",
          "text": "地缘溢价没被定价。"
        }
      ],
      "assets": [
        {
          "name": "WTI原油",
          "dir": "flat",
          "note": "77.52（结算）"
        },
        {
          "name": "布伦特原油",
          "dir": "flat",
          "note": "84.78（结算）"
        }
      ],
      "sources": [
        {
          "name": "新华社·油轮（12-14）",
          "url": "https://my-h5news.app.xinhuanet.com/h5/article.html?articleId=202612154d29c11645244a2babe3745f6ba7e71b",
          "time": "2026-12-14"
        },
        {
          "name": "财联社·美伊（12-14）",
          "url": "https://www.cls.cn/detail/2560857",
          "time": "2026-12-14"
        },
        {
          "name": "新华财经·油价（12-14）",
          "url": "https://www.cnfin.com/dz-lb/detail/20261215/4508883_1.html",
          "time": "2026-12-14"
        }
      ]
    },
    {
      "id": "hormuz",
      "title": "伊朗提七项条件，海峡谈判卡住",
      "type": "conflict",
      "region": "中东 · 制裁与航运",
      "date": "更新 12-15",
      "updated": "2026-12-15",
      "summary": "伊朗最高国安委秘书雷扎伊14日称，美方退出伊斯兰堡谅解备忘录后已放弃谈判幻想，须书面接受七项条件，否则海峡不重开；欧盟同日制裁伊朗3人1实体。(每经/财联社12-14)",
      "why": "谈不拢不代表断供；看通行量，不看放话。",
      "watch": "1 通行量；2 伊朗出口；3 01-01海峡禁令。",
      "reverse": "特朗普14日称仍希望与伊朗达成协议。",
      "verify": "通行恢复且出口稳定算缓和；断崖或再触雷算兑现。",
      "lat": 26.57,
      "lon": 56.25,
      "level": 4,
      "chain": [
        {
          "step": "伊朗提七条件",
          "text": "海峡不重开。"
        },
        {
          "step": "欧盟制裁伊朗",
          "text": "压力升级。"
        }
      ],
      "assets": [
        {
          "name": "海峡通行量",
          "dir": "flat",
          "note": "说法打架待验证"
        },
        {
          "name": "伊朗石油收入",
          "dir": "down",
          "note": "封锁已切断逾350亿美元"
        }
      ],
      "sources": [
        {
          "name": "每经·伊朗条件（12-14）",
          "url": "https://mp.weixin.qq.com/s?__biz=Mzg3NTA5MjkyNQ==&mid=2248626778&idx=1&sn=8490e765b91fcba4aa0f1a74407876d5&chksm=cc46cb24cf7ffe07d1661cfd60d0e8a75875ecaaa3b10189fe9e60b09ce970bdddf5a6bb11a8#rd",
          "time": "2026-12-14"
        },
        {
          "name": "财联社·美伊（12-14）",
          "url": "https://www.cls.cn/detail/2560857",
          "time": "2026-12-14"
        }
      ]
    },
    {
      "id": "xitrump",
      "title": "美对量子半导体加管制，中方回应",
      "type": "talk",
      "region": "北美/亚太 · 经贸",
      "date": "更新 12-15",
      "updated": "2026-12-15",
      "summary": "美商务部12-11在《联邦纪事》对量子、半导体4类物项新增出口管制；商务部12-14回应将深入评估并采取必要措施。G20迈阿密峰会14日开幕。(央广网/中新网12-14)",
      "why": "管制从芯片扩到量子，谈判筹码在变。",
      "watch": "1 中方具体措施；2 301听证；3 01-10暂停到期。",
      "reverse": "美越14日签署贸易协议，显示还在拉伙伴。",
      "verify": "正式加税或设限算兑现；豁免或淡化算缓和。",
      "lat": 38.9,
      "lon": -77.04,
      "level": 4,
      "chain": [
        {
          "step": "美新增4类管制",
          "text": "科技摩擦升级。"
        },
        {
          "step": "中方称将反制",
          "text": "看具体措施。"
        }
      ],
      "assets": [
        {
          "name": "半导体出口管制",
          "dir": "up",
          "note": "新增4类"
        },
        {
          "name": "拟对华301关税",
          "dir": "flat",
          "note": "最高20%提案"
        }
      ],
      "sources": [
        {
          "name": "央广网·商务部（12-14）",
          "url": "https://www.cnr.cn/jingji/ycbd/20261214/t20261214_527903811.shtml",
          "time": "2026-12-14"
        },
        {
          "name": "中新网·商务部（12-14）",
          "url": "https://www.chinanews.com.cn/cj/2026/12-14/10748641.shtml",
          "time": "2026-12-14"
        }
      ]
    }
  ]
};
