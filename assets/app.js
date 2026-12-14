/* ============================================================
   美股投资跟踪台 — 主逻辑
   ------------------------------------------------------------
   模块：市场总览 / 三件大事 / 交易逻辑 / 关注清单
        / 宏观画像 / 决策中心 / 世界局势地球
   全部建议均为「条件式」表达，不承诺收益。
   ============================================================ */
(function () {
  'use strict';

  var M = window.MARKET_DATA || {};
  var MAC = window.MACRO_DATA || {};
  var EV = window.WORLD_EVENTS || { items: [] };

  var LS = {
    get: function (k, d) { try { var v = localStorage.getItem('umt.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('umt.' + k, JSON.stringify(v)); } catch (e) {} },
    /* 隐私模式下 set会静默失败，用户在自选/关注/持仓里做的修改刷新后全丢，
       却没有任何提示——用户会以为是自己操作错了。这里做一次写入探测。 */
    probe: function () {
      try {
        localStorage.setItem('umt.__probe', '1');
        localStorage.removeItem('umt.__probe');
        return true;
      } catch (e) { return false; }
    }
  };

  /* ---------------- 工具 ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* 内联事件处理器里的 JS 字符串：必须先 JSON.stringify 成 JS 字面量，
     再 esc 成 HTML 属性。只 esc 不够——&#39; 会被 HTML 解码回 '，从而逃逸 JS 字符串。 */
  function jsAttr(v) {
    return esc(JSON.stringify(String(v == null ? '' : v)));
  }
  /* 富文本渲染：先整体转义，再放行一组受控的强调标签。
     为什么需要它：人工核校的内容里会故意写 <b> 来强调关键数字，
     直接 esc() 会把 <b> 显示成文字（页面出现过一整屏的「<b>…</b>」）。
     为什么仍然安全：转义在先，所以无法注入属性或脚本；
     只有 <b> <i> <em> <strong> <br> 这几个无属性风险的标签会被还原。 */
  var RICH_OK = /&lt;(\/?)(b|i|em|strong|br)\s*(\/?)&gt;/gi;
  function richText(s) {
    if (s == null) return '';
    return esc(s).replace(RICH_OK, function (tag, slash, name, selfClose) {
      var n = String(name).toLowerCase();
      if (n === 'br') return '<br>';
      return '<' + (slash ? '/' : '') + n + '>';
    });
  }
  function fmt(v, d) {
    if (v == null || isNaN(v)) return '—';
    return Number(v).toLocaleString('en-US', { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d });
  }
  function pct(v, digits) { return v == null || isNaN(v) ? '—' : (v > 0 ? '+' : '') + Number(v).toFixed(digits == null ? 2 : digits) + '%'; }
  function cls(v) { return v > 0 ? 'up' : (v < 0 ? 'down' : 'flat'); }
  function sign(v, d) { return v == null ? '—' : (v > 0 ? '+' : '') + fmt(v, d == null ? 2 : d); }
  function yi(v) { // 亿美元 -> 万亿/亿
    if (v == null) return '—';
    if (v >= 10000) return (v / 10000).toFixed(2) + ' 万亿美元';
    return fmt(v, 0) + ' 亿美元';
  }
  function $(id) { return document.getElementById(id); }

  /* ---------------- 全站同一个数字：NDX 到首笔买点的距离 ----------------
     只在这里算一次。各区块文案统一写 {NDX_GAP}，渲染时替换成同一句话。
     旧稿里「差 7.8%」是隔夜残留，「差 6.4%」是当天数，两个并存会让人不知道信哪个。 */
  var NDX_BUY = 28800;
  function ndxValue() {
    var a = (M.indices || []).filter(function (x) { return x.key === 'usNDX'; });
    return a.length ? a[0].value : null;
  }
  function upsideTo(level, px) {
    return (px && level) ? (level / px - 1) * 100 : null;
  }
  function ndxGapText() {
    var g = upsideTo(NDX_BUY, ndxValue());
    if (g == null) return '从现价到 28,800 还差多少暂无数据';
    return '从现价到 28,800 还需上涨约 ' + g.toFixed(1) + '%';
  }
  function gapFill(s) {
    var phrase = ndxGapText();
    return String(s == null ? '' : s)
      .replace(/\{NDX_GAP\}/g, phrase)
      /* 老稿写法也统一改写，防止每日换稿又把写死的百分比带回来 */
      .replace(/距\s*28,?800\s*差\s*[\d.]+\s*%/g, phrase)
      .replace(/NDX\s*离\s*28,?800\s*还有\s*[\d.]+\s*%/g, phrase)
      .replace(/NDX\s*距(?:首笔)?买点\s*28,?800\s*(?:还)?差\s*[\d.]+\s*%/g, phrase)
      .replace(/(^|[，,])差\s*[\d.]+\s*%(?=，首笔未触发)/g, '$1' + phrase);
  }

  /* 判断的稳定 ID：优先用数据里的 id；没有就用标题算一个短哈希。
     换稿、调顺序都不会让旧的验证标记挂到新判断上。 */
  function stableTextId(prefix, s) {
    var str = String(s || ''), h = 0;
    for (var i = 0; i < str.length; i++) { h = ((h << 5) - h + str.charCodeAt(i)) | 0; }
    return prefix + '-' + Math.abs(h).toString(36);
  }

  function svgSpark(data, up) {
    if (!data || data.length < 2) return '';
    var vals = data.map(function (d) { return d.c != null ? d.c : d; });
    var mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
    if (mx === mn) mx = mn + 1;
    var w = 100, h = 26, pts = vals.map(function (v, i) {
      return (i / (vals.length - 1) * w).toFixed(1) + ',' + (h - (v - mn) / (mx - mn) * h).toFixed(1);
    }).join(' ');
    var col = up ? '#D9525F' : '#2E9A70';
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" style="width:100%;height:26px">'
      + '<polyline fill="none" stroke="' + col + '" stroke-width="1.6" points="' + pts + '"/></svg>';
  }

  /* ============================================================
     主题切换（暗色默认 / 浅色 = 性冷淡 + 马卡龙）
     ============================================================ */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var b = document.getElementById('theme-btn');
    if (b) b.textContent = t === 'dark' ? '☀ 浅色模式' : '☾ 深色模式';
  }
  function initTheme() { applyTheme(LS.get('theme', 'light')); }

  /* ============================================================
     版式切换（手机版 / 电脑版）
     · 默认按 UA 自动识别：手机 → 手机版，其余 → 电脑版
     · 也可在页头手动切换，选择存 localStorage（umt.view）
     · 「电脑版」= 给 html 加 .force-desktop，恢复多列网格
     ============================================================ */
  function isMobileUA() {
    return /Mobi|Android|iPhone|iPad|iPod|Windows Phone/i.test(navigator.userAgent || '');
  }
  function applyView(v) {
    document.documentElement.classList.toggle('force-desktop', v === 'desktop');
    var btns = document.querySelectorAll('#view-toggle .vt');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('on', btns[i].getAttribute('data-view') === v);
    }
    LS.set('view', v);
  }
  function initView() {
    var v = LS.get('view', null);
    if (v !== 'desktop' && v !== 'mobile') v = isMobileUA() ? 'mobile' : 'desktop';
    applyView(v);
    var t = document.getElementById('view-toggle');
    if (t) t.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.vt') : null;
      if (b) applyView(b.getAttribute('data-view'));
    });
  }

  /* ============================================================
     数据时效状态机（五态：LIVE / DELAYED / CLOSED / STALE / MANUAL）
     铁律：宁可显示「数据缺失 / 已过时」，也不静默展示过期数字。
     ============================================================ */
  /* parseWhen(s, tz) —— 把数据里的墙钟时间解析成真实时刻。
     tz 缺省时按「已是本地时间」处理（旧数据兼容）。
     为什么要 tz：腾讯美股快照的 time 是**美东墙钟**（如 10:20:20），
     而 vix/dxy/commodities 的是**北京墙钟**（如 22:20:29），asOf 也是北京。
     若一律按浏览器本地时区解析，北京用户会把刚生成的行情（真实 22:20）
     读成 10:20 → 误判「已过时 12 小时」，且开盘时段恒显示「盘后」。 */
  function tzOffsetMs(tz, utcMs) {
    try {
      // 取该时区在目标时刻的 UTC 偏移（分钟）：把 UTC 时刻格式化成目标时区墙钟再与 UTC 比较
      var dtf = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour12: false,
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      var p = {};
      dtf.formatToParts(new Date(utcMs)).forEach(function (x) { p[x.type] = x.value; });
      var asUtc = Date.UTC(+p.year, +p.month - 1, +p.day,
        +p.hour % 24, +p.minute, +p.second);
      return asUtc - utcMs;   // 目标时区墙钟 - UTC
    } catch (e) { return 0; }
  }
  function parseWhen(s, tz) {
    if (!s) return null;
    if (/^\d{14}$/.test(s)) {           // 20260924161448（东财口径，本身是北京时间）
      return new Date(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8),
                      +s.slice(8, 10), +s.slice(10, 12), +s.slice(12, 14));
    }
    var m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/);
    if (!m) return null;
    /* 纯日期（无时分）：按当天 00:00 本地时间处理。
       macro.js 里有「2026-10-02」这类只有日期的人工核校时间，
       原先的正则把 HH:MM 设为必需组，导致这类输入一律解析失败。 */
    if (m[4] == null) {
      var dOnly = new Date(+m[1], +m[2] - 1, +m[3], 0, 0, 0);
      return isNaN(dOnly.getTime()) ? null : dOnly;
    }
    if (!tz) {                            // 无 tz：按本地墙钟解析（旧数据兼容）
      var d0 = new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
      return isNaN(d0.getTime()) ? null : d0;
    }
    // 有 tz：先按 UTC 猜一个时刻，再用该时区偏移校正（标准做法，两次收敛）
    var guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
    var off = tzOffsetMs(tz, guess);
    var real = guess - off;
    // 夏令时切换附近用修正后的偏移再算一次，保证收敛
    var off2 = tzOffsetMs(tz, real);
    if (off2 !== off) real = guess - off2;
    var d = new Date(real);
    return isNaN(d.getTime()) ? null : d;
  }
  /* 数据项的墙钟时间统一入口：自动带上 tz */
  function itemTime(o) { return o ? parseWhen(o.time, o.tz) : null; }

  /* freshness(o, opts) —— o 可以是数据项（含 time + tz）或时间字符串 */
  function freshness(o, opts) {
    opts = opts || {};
    if (opts.manual) return { s: 'manual', name: '人工核校', when: opts.manual };
    var t = (o && typeof o === 'object') ? itemTime(o) : parseWhen(o);
    if (!t) return { s: 'stale', name: '时间未知', when: '—' };
    var mins = (Date.now() - t.getTime()) / 60000;
    // 休市时，"上周五收盘"就是最新、最正确的数据，不该报红字"已过时"。
    // 周末/假日：数据时间在 4 天内（周五收盘 → 周一仍在窗口内）视为最新收盘。
    var st = marketState();
    if (st.dot === 'closed' && mins >= 0 && mins < 5760) {
      return { s: 'closed', name: '最新收盘（休市）',
               when: mins < 1440 ? Math.floor(mins / 60) + ' 小时前' : Math.floor(mins / 1440) + ' 天前' };
    }
    var s = mins < 15 ? 'live' : (mins < 720 ? 'delayed' : 'stale');
    var name = { live: '实时', delayed: '延迟', stale: '已过时' }[s];
    var when = mins < 60 ? Math.round(mins) + ' 分钟前'
      : mins < 1440 ? (mins / 60).toFixed(1) + ' 小时前'
      : Math.floor(mins / 1440) + ' 天前';
    return { s: s, name: name, when: when };
  }
  function freshTag(f) {
    return '<span class="fresh ' + f.s + '"><i class="dot-st ' + f.s + '"></i>'
      + '<b>' + f.name + '</b> ' + esc(f.when) + '</span>';
  }

  /* 下次美股开盘（美东 09:30）。EDT=UTC-4 → 13:30Z；EST=UTC-5 → 14:30Z。
     原实现把 13:30 和 14:30 一起塞进候选再排序，冬令时会选中 13:30Z（＝08:30 美东），
     整整早一小时；且只过滤周末、不跳过假日。这里按夏令时精确取，并跳过休市日。 */
  function nextOpen() {
    var now = new Date();
    for (var i = 0; i < 12; i++) {
      var probe = new Date(now.getTime() + i * 86400000);
      var p = nyParts(probe);
      if (!p) break;
      if (p.wd === 0 || p.wd === 6) continue;
      if (nyHoliday(p.y, p.m, p.d)) continue;
      // 该日美东 09:30 对应的 UTC 时刻
      var guess = Date.UTC(p.y, p.m - 1, p.d, 9, 30, 0);
      var off = tzOffsetMs('America/New_York', guess);
      var openUtc = guess - off;
      var off2 = tzOffsetMs('America/New_York', openUtc);
      if (off2 !== off) openUtc = guess - off2;
      var t = new Date(openUtc);
      if (t > now) return t;
    }
    return null;
  }

  function countDown(target) {
    if (!target) return '—';
    var ms = target.getTime() - Date.now();
    if (ms <= 0) return '已开盘';
    var h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
    if (h >= 24) return Math.floor(h / 24) + ' 天 ' + (h % 24) + ' 小时';
    return (h ? h + ' 小时 ' : '') + m + ' 分';
  }
  /* 市场状态：休市 / 盘前 / 盘中 / 盘后
     原则：用「当前时刻 + 美东日历」判断，而不是用「最近成交时间」倒推
     ——数据停更（接口挂了/定时任务没跑）不等于市场休市，两者必须分开。
     交易时段（美东）：09:30–16:00；盘前 04:00–09:30；盘后 16:00–20:00。 */
  function nyParts(date) {
    // 取目标时刻在美东时区的墙钟字段
    try {
      var dtf = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/New_York', hour12: false,
        weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit'
      });
      var p = {};
      dtf.formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
      var wdMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      return {
        wd: wdMap[p.weekday],
        y: +p.year, m: +p.month, d: +p.day,
        hh: +p.hour % 24, mm: +p.minute
      };
    } catch (e) { return null; }
  }
  /* 美股法定休市日。NYSE 规则：
     - 固定日：元旦 1/1、独立日 7/4、圣诞 12/25
     - 浮动日：MLK（1月第3个周一）、总统日（2月第3个周一）、
       阵亡将士纪念日（5月最后1个周一）、劳动节（9月第1个周一）、
       感恩节（11月第4个周四）
     - 复活节相关：耶稣受难日（复活节前两天，需算法）
     - 观察日：独立日/元旦落在周末时前后顺延
     漏判的后果是「假日显示盘中」，与「宁可少判不要错判」的取舍相反，故尽量补全。 */
  function nyHoliday(y, m, d) {
    var dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();   // 0=周日
    var day = new Date(Date.UTC(y, m - 1, d));
    function nthWeekday(targetM, targetDow, n) {
      // 返回当月第 n 个星期 targetDow 的日期
      var first = new Date(Date.UTC(y, targetM - 1, 1));
      var offset = (targetDow - first.getUTCDay() + 7) % 7;
      return 1 + offset + (n - 1) * 7;
    }
    if (m === 1) {
      if (d === 1) return '元旦';
      if (d === 2 && dow === 1 && new Date(Date.UTC(y, 0, 1)).getUTCDay() === 0) return '元旦(观察日)';
      if (d === nthWeekday(1, 1, 3)) return '马丁路德金日';
      if (dow === 1 && d >= 15 && d <= 21) return 'MLK日(顺延)';
    }
    if (m === 2 && d === nthWeekday(2, 1, 3)) return '总统日';
    // 耶稣受难日 = 复活节前两天。统一做日期减法，不手写 3/30、3/31——
    // 复活节 4/1 时受难日是 3/30，复活节 3/31 时是 3/29，手写分支必错。
    var e = easter(y);
    var goodFri = new Date(Date.UTC(y, e.m - 1, e.d));
    goodFri.setUTCDate(goodFri.getUTCDate() - 2);
    if (m === goodFri.getUTCMonth() + 1 && d === goodFri.getUTCDate()) return '耶稣受难日';

    if (m === 5 && d === lastWeekdayMonday(y, 5)) return '阵亡将士纪念日';
    if (m === 6) {
      if (d === 19) return '六月节';
      // 6/19 落在周六 → 6/18(周五) 休市；落在周日 → 6/20(周一) 休市
      if (d === 18 && dow === 5) return '六月节(观察日)';
      if (d === 20 && dow === 1) return '六月节(观察日)';
    }
    if (m === 7) {
      if (d === 4) return '独立日';
      if (d === 3 && dow === 5) return '独立日(观察日)';   // 7/4 落在周六 → 7/3 休市
      if (d === 5 && dow === 1) return '独立日(观察日)';   // 落在周日 → 7/5 休市
    }
    if (m === 9 && d === nthWeekday(9, 1, 1)) return '劳动节';
    if (m === 11 && d === nthWeekday(11, 4, 4)) return '感恩节';
    if (m === 12) {
      if (d === 25) return '圣诞';
      if (d === 24 && dow === 5) return '圣诞(观察日)';   // 12/25 落在周六 → 12/24 休市
      if (d === 26 && dow === 1) return '圣诞(观察日)';
      // 元旦落周六（次年 1/1 周六）时，12/31 周五休市；落周日则 1/2 周一休市（在下一年分支处理）
      if (d === 31 && dow === 5 && new Date(Date.UTC(y + 1, 0, 1)).getUTCDay() === 6) return '元旦(观察日)';
    }
    return null;
    function lastWeekdayMonday(yy, mm) {
      var last = new Date(Date.UTC(yy, mm, 0)).getUTCDate();   // 当月最后一天
      var wd = new Date(Date.UTC(yy, mm - 1, last)).getUTCDay();
      return last - ((wd + 6) % 7);   // 回退到周一
    }
  }
  /* NYSE 半日市（美东 13:00 收盘）：感恩节次日、12/24、7/3（落在周末则不算）。
     用于把 marketState 的盘中/盘后分界从 16:00 改成 13:00。 */
  function isHalfDay(y, m, d) {
    var dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    if (dow === 0 || dow === 6) return false;
    if (m === 11 && d === nthWeekdayOf(y, 11, 4, 4) + 1) return true;
    if (m === 12 && d === 24) return true;
    if (m === 7 && d === 3) return true;
    return false;
    function nthWeekdayOf(yy, mm, dow2, n) {
      var first = new Date(Date.UTC(yy, mm - 1, 1));
      var off = (dow2 - first.getUTCDay() + 7) % 7;
      return 1 + off + (n - 1) * 7;
    }
  }
  /* 复活节日期（Meeus 算法）—— 返回 {m, d}，用于推算耶稣受难日 */
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100;
    var dd = Math.floor(b / 4), ee = b % 4;
    var f = Math.floor((b + 8) / 25);
    var g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - dd - g + 15) % 30;
    var i = Math.floor(c / 4), k = c % 4;
    var l = (32 + 2 * ee + 2 * i - h - k) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var month = Math.floor((h + l - 7 * m + 114) / 31);
    var day = ((h + l - 7 * m + 114) % 31) + 1;
    return { m: month, d: day };
  }


  function marketState() {
    var now = new Date();
    var p = nyParts(now);
    if (!p) {
      // Intl 不可用（极老环境）：退回「按最后成交时间」的旧逻辑，并标明是降级结果
      var t = itemTime((M.indices || [])[0]);
      if (!t) return { dot: 'closed', text: '休市', note: '无成交时间' };
      var hh = t.getHours();
      return (hh >= 21 || hh < 4)
        ? { dot: 'live', text: '盘中', note: '按成交时间推断（时区能力受限）' }
        : { dot: 'delayed', text: '盘后', note: '按成交时间推断（时区能力受限）' };
    }
    if (p.wd === 0 || p.wd === 6) return { dot: 'closed', text: '休市', note: '周末休市' };
    var hol = nyHoliday(p.y, p.m, p.d);
    if (hol) return { dot: 'closed', text: '休市', note: hol + '休市' };
    var mins = p.hh * 60 + p.mm;
    var half = isHalfDay(p.y, p.m, p.d);
    var closeMin = half ? 780 : 960;          // 半日市 13:00(780) 收盘
    var session = half ? '09:30–13:00（半日市）' : '09:30–16:00';
    if (mins >= 570 && mins < closeMin) {     // 09:30–收盘 盘中
      return { dot: 'live', text: '盘中', note: '美东交易时段（' + session + '）' };
    }
    if (mins >= 240 && mins < 570) {          // 04:00–09:30 盘前
      return { dot: 'delayed', text: '盘前', note: '盘前交易时段，价差较大' };
    }
    if (mins >= closeMin && mins < closeMin + 240) {  // 收盘后 4 小时盘后
      return { dot: 'delayed', text: '盘后', note: '盘后交易时段，流动性下降' };
    }
    return { dot: 'closed', text: '已收盘', note: '非交易时段，展示的是最近收盘数据' };
  }


  /* 下一个待发生事件（从关注清单里找日期最靠前的未来事件）
     原实现用 new Date().getFullYear() + 无年份的「10月2日」字符串，跨年后会把
     所有事件推到次年同月同日（页面会一本正经说「下次事件：10月2日」，实际是 9 个月后）。
     修正：只接受带年份的条目；无年份/无法解析的不参与选取（仍在关注清单正常展示）。
     「收盘」类事件按 21:30 而非 00:00 计入，否则提前一整天被当成「下次事件」。 */
  function nextEvent() {
    var now = new Date();
    var y = now.getFullYear();
    var today0 = new Date(y, now.getMonth(), now.getDate()).getTime();
    var best = null;
    (WATCH_LIST || []).forEach(function (w) {
      var s = String(w.date || '');
      // 同时认 ISO(2026-12-08)、中文(2027年1月10日)和 MM-DD(12-08)
      var m = s.match(/(?:(\d{4})[年\-\/])?(\d{1,2})[月\-\/](\d{1,2})/);
      if (!m) return;
      var yy = m[1] ? +m[1] : y;
      var mo = +m[2], dd = +m[3];
      if (mo < 1 || mo > 12 || dd < 1 || dd > 31) return;
      var d = new Date(yy, mo - 1, dd, 9, 30, 0);
      // 无年份且日期已过 → 顺延到明年（例如今天是 11-30，清单写着 01-10）
      if (!m[1] && d.getTime() < today0) d = new Date(yy + 1, mo - 1, dd, 9, 30, 0);
      if (/收盘/.test(s)) d.setHours(21, 30, 0, 0);
      if (d.getTime() > Date.now() && (!best || d < best.d)) best = { d: d, w: w };
    });
    return best;
  }

  /* ============================================================
     首屏「今日快照」仪表盘
     ============================================================ */
  /* 快照卡：键盘可达 + 有 aria-expanded（原来只有 div+onclick，
     tabIndex=-1、无 role，读屏与键盘用户永远看不到展开的说明） */
  function snapCard(lbl, dot, val, sub, det) {
    return '<div class="snap-card" role="button" tabindex="0" aria-expanded="false"'
      + ' onclick="this.classList.toggle(\'open\');this.setAttribute(\'aria-expanded\',this.classList.contains(\'open\')?\'true\':\'false\')"'
      + ' onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click();}">'
      + '<div class="lbl"><i class="dot-st ' + dot + '"></i>' + esc(lbl) + '</div>'
      + '<div class="val">' + val + '</div>'
      + '<div class="sub">' + sub + '</div>'
      + '<div class="det">' + det + '</div></div>';
  }

  function snapshotSection() {
    var ix = (M.indices || [])[0] || {};
    var nd = (M.vol || {}).ndx || {};
    var vix = (M.vol || {}).vix || {};
    var ust = findMacro('ust10');
    var dxy = M.dxy;
    var st = marketState();
    var nxt = nextOpen();
    var ev = nextEvent();

    var fQuote = freshness(ix);
    var fVix = freshness(vix.date ? { time: (vix.date || '') + ' ' + (vix.time || '') } : null);
    var fDxy = freshness(dxy && dxy.date ? { time: dxy.date + ' ' + (dxy.time || '') } : null);

    /* 大盘状态：三个指数涨跌方向 */
    var ups = (M.indices || []).filter(function (x) { return (x.pct || 0) > 0; }).length;
    /* 原 allUp/allDown/dirDot 算完从不使用，且 dirDot 依赖不存在的
       .dot-st.up/.down/.warn 类，是死代码——真要启用会显示成无背景圆点。故移除。 */

    var c = '';
    c += snapCard('大盘状态', st.dot, st.text,
      esc(st.note) + ' · 下次开盘倒计时 <b>' + countDown(nxt) + '</b>',
      '美股开盘为美东 09:30（北京时间 21:30 或 22:30，随夏令时切换）。'
      + '休市时页面展示的是最近一次收盘数据，不要拿它当实时价下单。'
      + '<br>' + freshTag(fQuote));

    c += snapCard('纳指', (ix.pct || 0) > 0 ? 'up' : (ix.pct || 0) < 0 ? 'down' : 'closed',
      fmt(ix.value, 0), '<span class="' + cls(ix.pct) + '">' + pct(ix.pct) + '</span>　' + esc(ix.name || ''),
      '纳指是三大指数里成长股占比最高的，因此对利率最敏感——贴现率一升，它跌得最快。'
      + '这也是本页面把它放在第一位的原因。<br>' + freshTag(fQuote));

    var vixMissing = vix.value == null || isNaN(vix.value);
    var vixDot = vixMissing ? 'closed' : vix.value < 15 ? 'live' : vix.value < 20 ? 'delayed' : 'stale';
    c += snapCard('VIX 恐慌指数', vixDot, vixMissing ? '—' : fmt(vix.value),
      vixMissing ? '<span style="color:var(--text-3)">数据缺失</span>'
        : '<span class="' + cls(vix.pct) + '">' + pct(vix.pct) + '</span>　低于15安心 / 20以上紧张',
      'VIX 衡量的是「买保险的人有没有变多」。它低说明市场不慌，但也意味着保险便宜——一旦出事，波动率从低位跳得更快。<br>' + freshTag(fVix));

    /* 手机首屏只放「指标名 + 读数 + 变化」：完整数值与日期留在点开详情里。
       从 macro 的 value 里抠出百分数与 bp，不新造数字。 */
    var ustRaw = ust ? String(ust.value) : '';
    var ustVal = (ustRaw.match(/[\d.]+%/) || [ustRaw])[0] || '—';
    var ustBp = (ustRaw.match(/[+-]?\d+(?:\.\d+)?bp/) || [])[0] || '';
    c += snapCard('10Y 美债', 'manual',
      esc(ustVal), ustBp ? '<span class="' + cls(parseFloat(ustBp)) + '">' + esc(ustBp) + '</span>' : esc(ust.prev || ''),
      ust ? '<b>完整读数：</b>' + esc(ust.value) + '　' + esc(ust.time)
          + '<br>' + esc(ust.meaning) + '<br><b>对市场：</b>' + esc(ust.impact)
          + '<br>' + freshTag(freshness(null, { manual: ust.time })) : '宏观数据缺失');

    c += snapCard('美元 DXY', (dxy && dxy.pct > 0) ? 'up' : (dxy && dxy.pct < 0) ? 'down' : 'closed',
      dxy ? fmt(dxy.value, 2) : '—',
      dxy ? '<span class="' + cls(dxy.pct) + '">' + pct(dxy.pct) + '</span>' : '',
      '美元强 = 全球的钱往美国跑，通常伴随美债收益率上行。对美股是双刃剑：'
      + '资金回流利好流动性，但会压低跨国企业海外收入的折算值。<br>' + freshTag(fDxy));

    /* 首屏只放「月-日 时:分」，完整北京时间放点开详情里，避免 390px 下把网格撑宽 */
    var evWhen = '—';
    if (ev) {
      var bm = String(watchWhen(ev.w)).match(/(\d{1,2}-\d{1,2}\s+\d{2}:\d{2})/);
      evWhen = bm ? bm[1] : String(ev.w.date || '');
    }
    c += snapCard('下次事件', 'delayed',
      esc(evWhen),
      ev ? '北京 · ' + esc(ev.w.t) : '暂无',
      ev ? '<b>北京时间：</b>' + esc(watchWhen(ev.w)) + '<br><b>看什么：</b>' + richText(gapFill(ev.w.a))
          + '<br><b>为什么重要：</b>' + esc(ev.w.w)
          + (ev.w.priced ? '<br><b>已定价程度：</b>' + esc(ev.w.priced) : '') : '');

    $('snap').innerHTML = '<div class="snap"><div class="snap-hd">'
      + '<h3>今日快照</h3>'
      + '<span class="ts">点任意卡片展开说明 · 数据时间 ' + esc(M.asOf || '') + '</span>'
      + '<span class="ts" style="margin-left:auto">'
      + '<b style="color:var(--up)">' + ups + '</b> 涨 / '
      + '<b style="color:var(--down)">' + ((M.indices || []).length - ups) + '</b> 跌</span>'
      + '</div><div class="snap-grid">' + c + '</div></div>';
  }

  /* Hero 金句 + 今日操作摘要三行 */
  function heroSection() {
    var ix = (M.indices || [])[0] || {};
    var vix = (M.vol || {}).vix || {};
    var ust = findMacro('ust10');
    var oil = (M.commodities || []).filter(function (x) { return x.key === 'hf_OIL'; })[0];
    var adv = scoreMarket();
    var pos = posOf(adv.score);

    $('hero').innerHTML = '<div class="hero">'
      + '<div class="kicker">一句话核心矛盾</div>'
      + '<div class="lead">股市在赌宽松，债市在说加息还没完——'
      + '三大指数涨了一周，但 10 年期美债收益率同期升到 ' + (ust ? esc(ust.value) : '—') + '，两个方向打架。</div>'
      + '<div class="sub">盈利在往上走（AI 资本开支拉动），但美债收益率这个「定价的锚」也在往上，'
      + '一个托、一个压，结果是指数横着走、个股剧烈分化：'
      + '<b>现在选股比择时重要，仓位管理比押方向重要。</b></div></div>';

    var dont = '别在伊朗放话的当天追油、也别追单日反弹。'
      + '地缘消息一天能反转三次——油轮触雷、油价反而跌就是例子。用分批代替一次性重仓。';
    var doIt = pos >= 58
      ? '维持或小幅加仓，优先加「现在就在赚钱」的标的，少碰纯靠远期故事撑估值的公司。'
      : '以防守为主：把最依赖远期利润的仓位降下来，等 10 年期美债跌回 4.8% 下方再谈加仓。';
    var watch2 = '盯两个数字：<b>NDX ' + gapFill('{NDX_GAP}') + '</b>、'
      + '<b>10 年期美债能否跌回 4.8%</b>。前者到了才买首笔；两个同时发生才算宽松被证实。';

    $('act3').innerHTML =
      '<div class="a do"><div class="k">今天最该做的一件事</div><p>' + doIt + '</p></div>'
      + '<div class="a dont"><div class="k">今天最不该做的一件事</div><p>' + dont + '</p></div>'
      + '<div class="a watch"><div class="k">盯住的两个数字</div><p>' + watch2 + '</p></div>';
  }

  /* ============================================================
     ① 市场总览
     ============================================================ */
                                                                                                          var TODAY_TOP3 = [
  {
    "id": "ai-1215",
    "d": "2026-12-15",
    "dl": "2026-12-22",
    "srcs": [
      {
        "name": "财联社·收盘（12-15）",
        "url": "https://finance.eastmoney.com/a/202612153955087247.html"
      },
      {
        "name": "中新经纬·收盘（12-15）",
        "url": "https://www.jwview.com/jingwei/html/12-15/700626.shtml"
      },
      {
        "name": "大河财立方·收盘（12-15）",
        "url": "https://finance.eastmoney.com/a/202612153955100936.html"
      }
    ],
    "t": "三大指数尾盘跳水，英伟达创年内新低",
    "a": "12-14道指48499.55跌1.01%（四连跌）、标普6984.58跌1.15%、纳指23308.75跌1.18%，NDX25951.63跌1.37%。(财联社/中新经纬12-15)",
    "b": "Nscale暂停与Anthropic合建数据中心，AI基建融资担忧再起；英伟达跌3.07%创2025年5月来新低，10-Q还披露内控重大缺陷。摩根大通跌2.91%。(财联社12-15)",
    "c": "反向证据：特斯拉涨3.84%、亚马逊涨0.35%、甲骨文涨1.46%盘后续涨；金银大跌，现货金跌1.81%、银跌4.29%。",
    "v": "NDX收复28800算修复；跌破25947.61（12-14低点）算破位；SOXX站回131.67是止跌信号。"
  },
  {
    "id": "fed-1215",
    "d": "2026-12-15",
    "dl": "2026-12-22",
    "srcs": [
      {
        "name": "财联社·CME（12-15）",
        "url": "https://gu.qq.com/resources/shy/news/detail-v2/index.html?t=1#/index?_tentrees_trans=0&id=SN202612150619179763989f"
      },
      {
        "name": "东财·美债尾盘（12-15）",
        "url": "https://finance.eastmoney.com/a/202612143955027079.html"
      },
      {
        "name": "国盛·点阵图（12-14）",
        "url": "https://mp.weixin.qq.com/s?__biz=MzYzMTM5MDA3MA==&mid=2247581443&idx=5&sn=590d31e825f8bda6443f8a637ec8cbe2&chksm=f1764d27e34754c8a0d28a2c273e44bc4292b2a350dc29f281b168f0a293f9d4beb3288e61d5#rd"
      },
      {
        "name": "钜亨·PPI预期（12-14）",
        "url": "https://chbfund.moneydj.com/w/wa/wa02A.djhtm?a={364636F2-7516-48AC-9B34-91A74CDC8007}"
      }
    ],
    "t": "1月加息概率82.7%，但债市收益率反跌",
    "a": "CME 12-15显示1月加息25bp概率82.7%（维持17.3%），3月累计加50bp概率53.0%、累计加25bp概率40.8%。(财联社12-15)",
    "b": "但10Y尾盘4.8592%跌3.39bp、30Y5.2415%跌3.19bp、2Y4.7337%跌2.53bp；2/10利差+12.5bp没倒挂。(东财早餐12-15)",
    "c": "12月点阵图指向2027还要加两次、中值4.6%；下一验证点是今晚11月PPI，FactSet预期环比+0.2%。",
    "v": "概率破90%且10Y重上5%算兑现；概率跌回60%且10Y回4.5%算反驳。"
  },
  {
    "id": "oil-1215",
    "d": "2026-12-15",
    "dl": "2026-12-22",
    "srcs": [
      {
        "name": "新华社·油轮（12-14）",
        "url": "https://my-h5news.app.xinhuanet.com/h5/article.html?articleId=202612154d29c11645244a2babe3745f6ba7e71b"
      },
      {
        "name": "财联社·美伊罗生门（12-14）",
        "url": "https://www.cls.cn/detail/2560857"
      },
      {
        "name": "新华财经·油价（12-14）",
        "url": "https://www.cnfin.com/dz-lb/detail/20261215/4508883_1.html"
      },
      {
        "name": "每经·伊朗条件（12-14）",
        "url": "https://mp.weixin.qq.com/s?__biz=Mzg3NTA5MjkyNQ==&mid=2248626778&idx=1&sn=8490e765b91fcba4aa0f1a74407876d5&chksm=cc46cb24cf7ffe07d1661cfd60d0e8a75875ecaaa3b10189fe9e60b09ce970bdddf5a6bb11a8#rd"
      }
    ],
    "t": "6艘油轮触雷，油价还是没动",
    "a": "伊朗海军14日称6艘油轮在霍尔木兹海峡东部触雷起火，革命卫队另称2艘爆炸；美军中央司令部否认国际航道有雷。(新华社/财联社12-14)",
    "b": "伊朗最高国安委秘书雷扎伊14日称须书面接受七项条件才谈、海峡不重开；欧盟同日以网络攻击为由制裁伊朗3人1实体。(每经12-14)",
    "c": "但12-14油价只微涨：WTI结算77.52涨0.41%、布油84.78涨0.01%；今晨77.28/84.51。上周跌超7%。",
    "v": "布油连2天站回95算地缘溢价回来；跌破80算过剩主导；真断供本判断作废。"
  }
];


var TRADE_LOGIC = {
  "focus": [
    "12-14三大指数尾盘跳水：道指48499.55跌1.01%四连跌、标普6984.58跌1.15%、纳指23308.75跌1.18%；NDX25951.63跌1.37%，{NDX_GAP}。(中新经纬12-15)",
    "AI基建融资担忧再起：Nscale暂停与Anthropic合建数据中心；英伟达跌3.07%创2025年5月来新低、10-Q披露内控重大缺陷。(财联社12-15)",
    "SOXX129.36跌3.28%，跌破5日131.67；RSI42.9，20日高148.59、低118.18。费半跌3.07%，30只成分股仅2家涨。(本站/财联社12-15)",
    "1月加息概率82.7%没变（12-12也是82.7%），3月累计加50bp概率53.0%；但10Y尾盘4.8592%跌3.39bp。(财联社/东财12-15)",
    "伊朗海军14日称6艘油轮触雷，美军否认航道有雷；12-14 WTI结算77.52涨0.41%，上周跌超7%。(新华社/新华财经12-14)",
    "美商务部12-11对量子、半导体4类物项新增出口管制；商务部12-14回应将采取必要措施。G20迈阿密峰会14日开幕。(央广网12-14)"
  ],
  "flow": [
    "12-14成交额榜：美光324亿、英伟达268亿、特斯拉160亿美元；美光跌2.26%。(本站行情)",
    "科技巨头多数跌：Meta跌4.03%、微软跌2.66%、苹果跌1.77%；特斯拉涨3.84%、亚马逊涨0.35%。(中新经纬12-15)",
    "金融股走弱：摩根大通跌2.91%创6月来最低，市场担心金融系统网络攻击。(财联社12-15)",
    "反向证据：金银大跌（现货金跌1.81%、银跌4.29%），资金没往避险跑；VIX24.6涨5.85%。"
  ],
  "tips": [
    "{NDX_GAP}；三大指数尾盘跳水，别急着抄底，先看今晚PPI和SOXX能否站回131.67。",
    "英伟达创年内新低，10-Q还披露内控缺陷；AI链先看清融资，别只看估值便宜。",
    "1月加息概率82.7%，但债市收益率在跌；别照官员嘴上说的交易。",
    "6艘油轮触雷油价只涨0.4%；说法打架时等价格给答案，别抢跑。",
    "SQQQ涨4.05%到49.38，是3倍反向；NDX站28800先平，长期拿损耗大。"
  ]
};


var PLAYBOOK = [
  {
    "k": "1",
    "name": "纳指100（QQQ）",
    "ticker": "usNDX",
    "price": "25,951.63（12-14收盘 -1.37%）",
    "levels": [
      {
        "p": 28800,
        "dir": "up",
        "act": "买首笔（收站）"
      },
      {
        "p": 29500,
        "dir": "up",
        "act": "减1/3（已持仓）"
      },
      {
        "p": 30500,
        "dir": "up",
        "act": "再减1/3（已持仓）"
      },
      {
        "p": 25947.61,
        "dir": "down",
        "act": "清仓（已持仓）"
      }
    ],
    "now": "12-14三大指数尾盘跳水，NDX25951.63跌1.37%，{NDX_GAP}；VIX24.6涨5.85%。",
    "buy": "还没到买点。收站28800且VIX不再破25才买首笔；今天刚创新低，先等企稳。",
    "sell": "已持仓：29500减1/3、30500再减1/3；没到不动。",
    "stop": "已持仓才减仓：收破25947.61（12-14低点）清仓。",
    "warn": "英伟达创年内新低；1月加息概率82.7%。"
  },
  {
    "k": "2",
    "name": "半导体（SOXX）",
    "ticker": "SOXX",
    "price": "129.36（12-14收盘 -3.28%，RSI 42.9）",
    "levels": [
      {
        "p": 131.67,
        "dir": "up",
        "act": "买（连3天站上）"
      },
      {
        "p": 148.59,
        "dir": "up",
        "act": "减1/3（已持仓）"
      },
      {
        "p": 118.18,
        "dir": "down",
        "act": "清仓（已持仓）"
      }
    ],
    "now": "12-14跌3.28%收129.36，跌破5日131.67；10日136.11也没站回，RSI42.9。",
    "buy": "连3天收站131.67且NDX站28800再买；破118.18不接。",
    "sell": "已持仓：148.59（20日高）减1/3；NDX站29500再减1/3。",
    "stop": "已持仓才减仓：收破118.18（20日低）清仓。",
    "warn": "费半30只成分仅2家涨；存储链分化。"
  },
  {
    "k": "3",
    "name": "SQQQ（3倍做空纳指100）",
    "ticker": "SQQQ",
    "price": "49.38（12-14收盘 +4.05%，RSI 56.0）",
    "levels": [
      {
        "p": 47.32,
        "dir": "up",
        "act": "买（回踩不破）"
      },
      {
        "p": 49.38,
        "dir": "down",
        "act": "现价参考"
      }
    ],
    "now": "3倍反向。12-14收49.38涨4.05%，站上5日47.32；10日45.41，RSI56.0。",
    "buy": "不在暴涨日追空。回踩47.32不破再买，或NDX反弹到28800附近再谈。",
    "sell": "NDX站28800平一半、站29500全平；或单日再跌超5%先减。",
    "stop": "NDX收站30500全平；或买价回撤10%全平。",
    "warn": "3倍损耗大，NDX跌势没确认前别重仓。"
  }
];


var WATCH_LIST = [
  {
    "date": "12-15",
    "tag": "市场关口",
    "hi": "hi",
    "t": "NDX跌1.37%到25951.63",
    "w": "{NDX_GAP}；VIX24.6涨5.85%。",
    "a": "看能否收复26000。",
    "priced": "下跌部分计价。",
    "asym": "破25947.61是反证。"
  },
  {
    "date": "12-15",
    "tag": "AI融资",
    "hi": "hi",
    "t": "英伟达创年内新低",
    "w": "Nscale暂停数据中心；英伟达跌3.07%。",
    "a": "看10-Q与融资消息。",
    "priced": "担忧刚起来。",
    "asym": "融资落地会再杀。"
  },
  {
    "date": "12-15",
    "tag": "美联储",
    "hi": "hi",
    "t": "1月加息概率82.7%",
    "w": "3月累计加50bp概率53.0%。",
    "a": "看今晚PPI。",
    "priced": "加25bp已计价。",
    "asym": "加50bp会杀估值。"
  },
  {
    "date": "12-15",
    "tag": "债券",
    "hi": "hi",
    "t": "10Y尾盘跌3.39bp",
    "w": "10Y4.8592%、30Y5.2415%（12-14尾盘）。",
    "a": "看10Y守不守4.8%下方。",
    "priced": "加息已定价。",
    "asym": "重回5%压成长股。"
  },
  {
    "date": "12-15",
    "tag": "商品",
    "hi": "hi",
    "t": "油价微涨，金银大跌",
    "w": "WTI结算77.52、布油84.78；今晨77.28/84.51。",
    "a": "看EIA与海峡通行量。",
    "priced": "过剩预期已计价。",
    "asym": "真断供会跳涨。"
  },
  {
    "date": "12-15",
    "tag": "美伊",
    "hi": "hi",
    "t": "伊朗称6艘油轮触雷",
    "w": "美军否认航道有雷；说法打架。",
    "a": "看通行量与伊朗出口。",
    "priced": "地缘溢价没回来。",
    "asym": "真断供会跳涨。"
  },
  {
    "date": "12-15",
    "tag": "中美经贸",
    "hi": "hi",
    "t": "美对量子半导体加管制",
    "w": "4类物项新管制；中方称将反制。",
    "a": "看具体措施与301听证。",
    "priced": "提案未计入。",
    "asym": "落地是尾部风险。"
  },
  {
    "date": "12-15",
    "tag": "反向证据",
    "hi": "hi",
    "t": "特斯拉逆势涨3.84%",
    "w": "亚马逊涨0.35%、甲骨文盘后续涨。",
    "a": "看分化是否延续。",
    "priced": "普跌没包含它们。",
    "asym": "反弹先从这里起。"
  },
  {
    "date": "2026-12-16",
    "bj": "2026-12-16 21:30 北京时间（美国11月零售销售）",
    "tag": "日历·数据",
    "hi": "hi",
    "t": "11月零售销售",
    "w": "预期环比+0.1%。",
    "a": "看消费韧性。",
    "priced": "温和已计价。",
    "asym": "大幅低于预期压成长股。"
  },
  {
    "date": "2027-01-27",
    "bj": "2027-01-27 03:00 北京时间（美联储议息，01-26/27会议）",
    "tag": "日历·FOMC",
    "hi": "hi",
    "t": "美联储1月议息会议",
    "w": "当前1月加息概率82.7%。",
    "a": "看PPI与核心CPI定调。",
    "priced": "加25bp大部分已定价。",
    "asym": "加50bp会杀估值。"
  }
];


function marketSection() {
    var idx = M.indices || [], csi = M.csiDividend, vol = M.vol || {};

    /* 「一句话核心矛盾」已上移为首屏 Hero（heroSection），此处不再重复 */
    var vix = vol.vix || {};
    var nd = vol.ndx || {}, cd = vol.csi922 || {};

    /* 指数卡片 */
    var html = '';
    idx.forEach(function (x) {
      var up = x.pct >= 0;
      var ser = (M.series || {})[x.key] || [];
      var pos52 = (x.high52 && x.low52 && x.high52 > x.low52)
        ? (x.value - x.low52) / (x.high52 - x.low52) * 100 : null;
      html += '<div class="card idx">'
        + '<div class="nm">' + esc(x.name) + '</div>'
        + '<div class="ds">' + esc(x.desc) + '</div>'
        + '<div class="px">' + fmt(x.value) + '</div>'
        + '<div class="chg ' + cls(x.pct) + '">' + sign(x.chg) + '　' + pct(x.pct) + '</div>'
        + svgSpark(ser, up)
        + (pos52 != null ? '<div class="range52">'
            + '<div class="rng">52 周区间位置 ' + pos52.toFixed(0) + '%</div>'
            + '<div class="track"><i class="fill" style="width:' + pos52.toFixed(0) + '%"></i>'
            + '<i class="knob" style="left:' + pos52.toFixed(0) + '%"></i></div>'
            + '<div class="ends"><span>' + fmt(x.low52, 0) + '</span><span>' + fmt(x.high52, 0) + '</span></div>'
            + '</div>' : '')
        + '<div class="rng" style="margin-top:8px">' + freshTag(freshness(x)) + '</div>'
        + '</div>';
    });
    $('m-indices').innerHTML = html;

    /* 情绪指标：VIX / 纳指恐慌(HV) / 中证红利恐慌(HV) */
    var s = '';
    s += gaugeCard('VIX 恐慌指数', vix.value, vix.pct,
      '标普500未来30天的隐含波动率。低于15=市场很安心，20以上=开始紧张，30以上=恐慌。',
      vix.value == null ? '—' : (vix.value < 15 ? '市场偏乐观' : vix.value < 20 ? '中性偏谨慎' : vix.value < 25 ? '谨慎' : '恐慌'),
      vix.value == null ? 50 : Math.min(100, vix.value / 40 * 100),
      '新浪财经 ' + esc(vix.date || '') + ' ' + esc(vix.time || ''),
      vix.value == null ? null : vixScale(vix.value), 'abs');

    var nlab = hvLabel(nd.percentile);
    s += gaugeCard('纳指恐慌度（NDX 已实现波动率 HV20）', nd.percentile, null,
      '用纳斯达克100近20个交易日的实际波动算出的年化波动率。VXN 无免费实时源，这里用同口径的已实现波动率代替，可与中证红利直接比较。绝对值 HV20=' + (nd.hv20 == null ? '—' : fmt(nd.hv20)) + '，此处按它在过去250日中的分位着色（与下方文案同源）。',
      nlab, nd.percentile == null ? 50 : nd.percentile,
      '东方财富/新浪日K计算，截至 ' + esc(nd.asOf || '') + '，分位样本 ' + (nd.sample || '—') + ' 日',
      null, 'pct');

    var clab = hvLabel(cd.percentile);
    s += gaugeCard('中证红利恐慌度（000922 已实现波动率 HV20）', cd.percentile, null,
      '中证红利指数近20个交易日的年化已实现波动率。绝对值 HV20=' + (cd.hv20 == null ? '—' : fmt(cd.hv20)) + '，此处按分位着色。红利资产本身波动就低，看它的分位比看绝对值更有意义。',
      clab, cd.percentile == null ? 50 : cd.percentile,
      '腾讯日K计算，截至 ' + esc(cd.asOf || '') + '，分位样本 ' + (cd.sample || '—') + ' 日',
      null, 'pct');

    if (csi) {
      s += '<div class="card"><div class="nm" style="font-size:13.5px;font-weight:600">' + esc(csi.name) + '</div>'
        + '<div class="ds" style="font-size:12.5px;color:var(--text-2)">' + esc(csi.desc) + '</div>'
        + '<div class="px" style="font-size:24px;font-weight:700;margin-top:6px">' + fmt(csi.value) + '</div>'
        + '<div class="chg ' + cls(csi.pct) + '" style="font-weight:600">' + sign(csi.chg) + '　' + pct(csi.pct) + '</div>'
        + svgSpark((M.series || {}).sh000922, csi.pct >= 0)
        + '<div class="rng">更新时间 ' + esc(csi.time) + '（A股与美股交易时段不同，注意时差）</div>'
        + '<div class="rng" style="margin-top:6px">在当前利率上行环境中，红利资产的相对吸引力上升——这也是把它和纳指放在一起看的原因：一个受利率压制，一个受利率支撑。</div>'
        + '</div>';
    }
    $('m-senti').innerHTML = s;

    /* 情绪指标的交叉解读：让指标互相印证，而不是各说各话 */
    $('m-cross').innerHTML = crossRead(vix.value, nd.percentile, cd.percentile);

    /* 加仓减仓建议 */
    $('m-advice').innerHTML = adviceBlock();

    /* header meta */
    $('m-asof').textContent = '数据时间 ' + (M.asOf || '—');
    $('m-session').textContent = sessionLabel();
  }

  /* 把 VIX（期权市场怎么看未来）和两个已实现波动率（实际发生了什么）放在一起读。
     单个指标只能告诉你一个侧面，两个背离或共振才有信息量。 */
  function crossRead(vix, ndxP, csiP) {
    var body = '', tone = 'warn';
    if (vix == null || ndxP == null) {
      body = '情绪指标数据不完整，跳过交叉解读。';
    } else if (vix < 15 && ndxP > 70) {
      tone = 'risk';
      body = '<b>背离：期权市场很安心，实际波动却在升。</b>VIX ' + fmt(vix)
        + ' 说明买保险的人没变多，但纳指实际波动已处在过去一年 ' + ndxP
        + '% 的高位。这种组合常出现在单边行情的末段——价格还在涨，底下的波动已经在放大。'
        + '别被低 VIX 麻痹，这时候 risk 是「不知道自己不知道」。';
    } else if (vix < 15 && ndxP < 30) {
      tone = 'warn';
      body = '<b>共振向下：情绪和实际波动都不高。</b>VIX ' + fmt(vix) + '（偏乐观），纳指波动分位 '
        + ndxP + '%（偏低）。市场处在平静期，这轮上涨不是情绪推动的极端行情，相对健康。'
        + '但要留个心眼：低波动本身会积累风险——压得越久，一旦有意外事件，波动率从低位跳得越快。';
    } else if (vix < 15) {
      body = '<b>方向一致，都不极端。</b>VIX ' + fmt(vix) + '（偏乐观），纳指波动分位 ' + ndxP
        + '%（中性）。情绪和实际波动互相印证，说明这轮走势有真实成交支撑，不是纯情绪脉冲。'
        + '但 VIX 在 15 下方属于「麻木区」——保险卖得太便宜，一旦出事，补涨会很快。';
    } else if (vix >= 25) {
      tone = 'risk';
      body = '<b>恐慌已被定价。</b>VIX ' + fmt(vix) + ' 在 25 以上，纳指波动分位 ' + ndxP
        + '%。历史上这个位置通常离阶段性底部不远，但「不远」不等于「到了」——'
        + '不要在恐慌最高点一次性满仓，分批是唯一能降低择时错误的办法。';
    } else {
      body = '<b>中性区间。</b>VIX ' + fmt(vix) + '，纳指波动分位 ' + ndxP + '%，两个都处在中间地带，'
        + '没有给出强信号。这种时候最合理的动作是保持现有仓位，把精力放在个股筛选上。';
    }

    if (ndxP != null && csiP != null) {
      var gap = ndxP - csiP;
      if (gap > 20) {
        body += '<br><br><b>另一个信号：成长 vs 防御。</b>纳指波动分位（' + ndxP
          + '%）明显高于中证红利（' + csiP + '%），说明资金正在给成长股要求更高的风险补偿——'
          + '这是转向防御的早期迹象，值得把一部分仓位挪到现金流确定的资产上。';
      } else if (gap < -20) {
        body += '<br><br><b>另一个信号：成长 vs 防御。</b>纳指波动分位（' + ndxP
          + '%）反而低于中证红利（' + csiP + '%），防御资产的波动比成长还大——'
          + '这通常出现在防御板块被集中抛售的时候，是机会也是陷阱，先看清楚是不看好还是流动性紧张。';
      } else {
        body += '<br><br><b>另一个信号：成长 vs 防御。</b>纳指（' + ndxP + '%）与中证红利（' + csiP
          + '%）的波动分位接近，说明风险偏好没有明显分化。'
          + '真正的转向信号是两者拉开 20 个百分点以上——现在还没到。';
      }
    }
    return '<div class="callout ' + tone + '" style="margin-top:14px">'
      + '<h3>情绪指标交叉解读</h3><p>' + body + '</p></div>';
  }

  function hvLabel(p) {
    if (p == null) return '—';
    if (p < 20) return '波动极低（偏自满）';
    if (p < 40) return '波动偏低';
    if (p < 60) return '波动中性';
    if (p < 80) return '波动偏高';
    return '波动极高（恐慌区）';
  }

  /* gaugeCard(title, val, chg, desc, label, barPct, src, extra, scaleKind)
     scaleKind: 'abs' = 按绝对值刻度着色（VIX 用）
                'pct' = 按分位着色（HV 类用，保证颜色与文案同源）
     铁律：val 缺失时不得给出任何带方向的信号色或指针位置——
     原实现 val=null 会落到 'down'（绿）且指针钉在 0%（最强看多），把缺失伪装成了利好。 */
  function gaugeCard(title, val, chg, desc, label, barPct, src, extra, scaleKind) {
    var missing = (val == null || isNaN(val));
    /* 颜色与 pill 必须来自同一个判定，否则会出现「黄色数字配极低波动文案」的自相矛盾 */
    var band = missing ? 'none'
      : scaleKind === 'pct'
        ? (val >= 70 ? 'high' : val >= 40 ? 'mid' : 'low')
        : (val >= 25 ? 'high' : val >= 15 ? 'mid' : 'low');
    var COL = { high: 'var(--danger)', mid: 'var(--warn)', low: 'var(--down)', none: 'var(--idle)' };
    var PILL = { high: 'up', mid: 'warn', low: 'down', none: 'grey' };
    var col = COL[band];
    var bar = missing ? '<div class="lbl" style="color:var(--text-3);margin-top:9px">数据缺失，本次不给出读数</div>'
      : (extra || '<div class="bar"><i style="width:' + Math.max(3, Math.min(100, barPct)) + '%;background:' + col + '"></i></div>');
    return '<div class="card hoverable">'
      + '<div class="gauge">'
      + '<div><div class="val" style="color:' + col + '">' + (missing ? '—' : fmt(val)) + '</div>'
      + '<div class="lbl">' + esc(title) + '</div></div>'
      + '<div style="margin-left:auto;text-align:right">'
      + '<span class="pill ' + PILL[band] + '">' + (missing ? '无数据' : esc(label)) + '</span>'
      + (chg != null ? '<div class="lbl" style="margin-top:4px">日变动 ' + pct(chg) + '</div>' : '')
      + '</div></div>'
      + bar
      + '<div style="font-size:12.5px;color:var(--text-2);margin-top:9px">' + esc(desc) + '</div>'
      + '<div class="src">来源：' + esc(src) + '</div>'
      + '</div>';
  }

  /* VIX 专用：0-30 刻度条（<15 绿 / 15-20 黄 / >20 红）
     铁律：缺失时不画指针。原实现 v=null 会算成 0%，把指针钉在最左端=「极度安心」，
     等于把数据缺失渲染成最强的看多信号。 */
  function vixScale(v) {
    if (v == null || isNaN(v)) {
      return '<div class="lbl" style="color:var(--text-3);font-size:12.5px">无读数，刻度不显示</div>';
    }
    var p = Math.max(0, Math.min(100, v / 30 * 100));
    return '<div class="scalebar"><div class="track">'
      + '<div class="knob" style="left:' + p.toFixed(1) + '%"></div></div>'
      + '<div class="ticks"><span>0</span><span>15</span><span>20</span><span>30+</span></div></div>';
  }

  function sessionLabel() {
    var ix = (M.indices || [])[0];
    var t = itemTime(ix);
    if (!t) return '市场状态 —';
    var p = nyParts(t);
    if (!p) return '最近成交 ' + (ix.time || '');
    var w = ['日', '一', '二', '三', '四', '五', '六'][p.wd];
    var hh = String(p.hh).padStart(2, '0'), mm = String(p.mm).padStart(2, '0');
    return '最近成交 ' + ix.time + '（美东 ' + p.m + '月' + p.d + '日 周' + w + ' ' + hh + ':' + mm + '）';
  }

  /* ---------------- 仓位建议引擎 ----------------
     铁律：信号缺失或解析失败时，必须在 reasons 里显式说明，不能静默当作 0 分。
     否则用户无法区分「信号恰好中性」和「信号坏了」——这两种情况的应对完全不同。 */
  function numOf(o) {
    /* 从展示文案里取数值：macro.js 的 value 是给人看的文本（可能含"约""非农后"等注记）。
       规则：允许"约/大约/超/低于"这类修饰前缀，但拒绝以年份开头（"2026年12月11日"
       里的年份是日期不是数值）。那种失真是静默的，所以宁可取不到也不取错。 */
    if (!o) return NaN;
    var s = String(o.value == null ? '' : o.value).trim();
    if (/^\d{4}\s*[年\/-]/.test(s)) return NaN;// 以年份开头 → 是日期不是信号值
    var m = s.match(/^(?:约|大约|大约是|超|超过|低于|近)?\s*(-?\d+(?:\.\d+)?)/);
    return m ? parseFloat(m[1]) : NaN;
  }
  /* 人工核校项的时效：超过 days 天视为过期，不参与打分（并显式告知） */
  function macroStale(o, days) {
    if (!o || !o.time) return false;
    var t = parseWhen(String(o.time).slice(0, 10));
    if (!t) return false;
    return (Date.now() - t.getTime()) / 86400000 > (days || 7);
  }
  function scoreMarket() {
    var vol = M.vol || {}, sc = 0, reasons = [], missing = [];
    var vix = (vol.vix || {}).value;
    if (vix != null && !isNaN(vix)) {
      if (vix < 15) { sc += 2; reasons.push('VIX ' + fmt(vix) + '（&lt;15，市场情绪偏乐观）→ +2'); }
      else if (vix < 20) { reasons.push('VIX ' + fmt(vix) + '（15–20，中性）→ 0'); }
      else if (vix < 25) { sc -= 1; reasons.push('VIX ' + fmt(vix) + '（20–25，谨慎）→ −1'); }
      else { sc -= 2; reasons.push('VIX ' + fmt(vix) + '（&gt;25，恐慌）→ −2'); }
    } else { missing.push('VIX 恐慌指数'); }
    var nd = vol.ndx || {};
    if (nd.percentile != null && !isNaN(nd.percentile)) {
      if (nd.percentile < 30) { sc += 1; reasons.push('纳指波动分位 ' + nd.percentile + '%（低波动）→ +1'); }
      else if (nd.percentile > 70) { sc -= 1; reasons.push('纳指波动分位 ' + nd.percentile + '%（高波动）→ −1'); }
      else reasons.push('纳指波动分位 ' + nd.percentile + '%（中性）→ 0');
    } else { missing.push('纳指波动分位'); }
    // 必须按 key 找纳指：indices[0] 依赖抓取顺序，NDX 抓取失败时会变成道指/标普，
    // 拿别的指数算 52 周位置却仍写"纳指"，是静默失真。
    var ix = (M.indices || []).filter(function (z) { return z.key === 'usNDX'; })[0];
    if (ix && ix.high52 && ix.value) {
      // 用「在 52 周区间中的位置」而非「距高点百分比」：
      // 后者的分母是高点，对高位指数恒趋近 0，只在「是否新高」一个点上跳变，区分度极低。
      var low = ix.low52, pos = (low != null && ix.high52 > low)
        ? (ix.value - low) / (ix.high52 - low) * 100 : null;
      if (pos != null) {
        if (pos >= 90) { sc += 1; reasons.push('纳指处于 52 周区间 ' + pos.toFixed(0) + '% 高位（趋势强）→ +1'); }
        else if (pos <= 30) { sc -= 1; reasons.push('纳指处于 52 周区间 ' + pos.toFixed(0) + '% 低位（趋势弱）→ −1'); }
        else reasons.push('纳指处于 52 周区间 ' + pos.toFixed(0) + '%（中性）→ 0');
      }
    } else { missing.push('纳指 52 周位置'); }

    var ust = findMacro('ust10'), prob = findMacro('hike_prob');
    var ustV = numOf(ust);
    if (!isNaN(ustV)) {
      if (macroStale(ust, 7)) {
        reasons.push('10年期美债 ' + ust.value + '（人工核校值已超过 7 天，仅记录不计入）→ 0');
      } else if (ustV >= 5) { sc -= 1; reasons.push('10年期美债 ' + ust.value + '（≥5%，压制估值）→ −1'); }
      else if (ustV < 4.5) { sc += 1; reasons.push('10年期美债 ' + ust.value + '（&lt;4.5%）→ +1'); }
      else reasons.push('10年期美债 ' + ust.value + '（4.5%–5.0% 中性区）→ 0');
    } else { missing.push('10年期美债（macro.js 数值无法解析）'); }

    var probV = numOf(prob);
    if (!isNaN(probV)) {
      if (macroStale(prob, 7)) {
        reasons.push('加息概率 ' + prob.value + '（人工核校值已超过 7 天，仅记录不计入）→ 0');
      } else if (probV >= 60) { sc -= 1; reasons.push('加息概率 ' + prob.value + '（≥60%，鹰派预期）→ −1'); }
      else if (probV <= 30) { sc += 1; reasons.push('加息概率 ' + prob.value + '（≤30%，鸽派预期）→ +1'); }
      else reasons.push('加息概率 ' + prob.value + '（30%–60% 中性）→ 0');
    } else { missing.push('加息概率（macro.js 数值无法解析）'); }

    var oil = (M.commodities || []).filter(function (c) { return c.key === 'hf_OIL'; })[0];
    if (oil && oil.value != null && !isNaN(oil.value)) {
      if (oil.value >= 100) { sc -= 1; reasons.push('布伦特原油 ' + fmt(oil.value) + ' 美元（≥100，通胀压力）→ −1'); }
      else reasons.push('布伦特原油 ' + fmt(oil.value) + ' 美元（&lt;100）→ 0');
    } else { missing.push('布伦特原油'); }

    /* 缺失信号必须显式列出——这是「不静默」的关键。
       用柔和的 chip 底色而不是纯橙色文字：橙色整段加粗在正文里太扎眼，
       底色+常规字重同样醒目但不刺眼。 */
    if (missing.length) {
      reasons = reasons.concat(missing.map(function (k) {
        return '<span class="miss-flag">' + esc(k) + ' 数据缺失，本次不计分</span>';
      }));
    }
    // B9：整体数据时效应进入信号有效性。休市期间"上周五收盘"是正常的最新数据，豁免。
    var asOf = M.asOf ? parseWhen(String(M.asOf).slice(0, 10)) : null;
    var stNow = marketState();
    var overallStale = false;
    if (asOf && stNow.dot !== 'closed') {
      var ageH = (Date.now() - asOf.getTime()) / 3600000;
      if (ageH > 24) {
        overallStale = true;
        reasons.push('<span class="miss-flag">行情整体距今 ' + ageH.toFixed(0) + ' 小时且处于交易时段，只给区间不给单点</span>');
      }
    }
    return {
      score: sc, reasons: reasons, missing: missing,
      // 信号不完整或整体过期时收窄建议区间，避免给出看似精确的仓位
      partial: missing.length > 0 || overallStale,
      overallStale: overallStale,
      total: 6
    };
  }

  function findMacro(key) {
    var out = null;
    (MAC.groups || []).forEach(function (g) {
      g.items.forEach(function (it) { if (it.key === key) out = it; });
    });
    return out;
  }

  /* B10：分数→仓位查表。原线性公式 50+score*6 在 score=-5/-6/-7 三档都塌到 20%，
     21% 的分数区间无法区分。查表保证每档不同，且 score=-3 仍为 32%（与 A1 验收一致）。 */
  var POS_LADDER = {
    '-7': 12, '-6': 16, '-5': 20, '-4': 26, '-3': 32, '-2': 38, '-1': 44,
    '0': 50, '1': 56, '2': 62, '3': 68, '4': 74, '5': 80, '6': 85
  };
  function posOf(score) {
    var s = Math.max(-7, Math.min(6, score || 0));
    return POS_LADDER[String(s)] != null ? POS_LADDER[String(s)] : 50;
  }

  function adviceBlock() {
    var r = scoreMarket();
    var pos = posOf(r.score);

    var label = pos >= 70 ? '偏进攻' : pos >= 58 ? '中性偏多' : pos >= 45 ? '均衡' : pos >= 35 ? '偏防御' : '防守';
    var col = pos >= 58 ? 'ok' : pos >= 45 ? '' : 'risk';

    var act;
    if (r.partial && r.score === 0) {
      act = '<b>本次不给出仓位建议</b>：' + r.missing.length + ' 项信号缺失（'
        + esc(r.missing.join('、')) + '）。宁可不给建议，也不要用残缺信号算出一个看起来精确的仓位。'
        + '请先确认 <code>refresh.py</code> 是否正常执行。';
    } else if (r.overallStale) {
      var lo = Math.max(12, pos - 12), hi = Math.min(85, pos + 12);
      act = '<b>只给区间 ' + lo + '%–' + hi + '%，不给单点数字</b>：行情整体过期，'
        + '按当前分数只能判断大致方向。先跑一次 <code>refresh.py</code> 再谈具体仓位。';
    } else {
      act = '<b>规则给出的目标仓位 ' + pos.toFixed(0) + '%</b>：这是按 6 个信号算出的参考上限，'
        + '不是让你马上调到这个数。实际加减仓，请对照下方「现在能不能动手」三张卡的价位门槛执行。';
    }

    var partialNote = r.partial
      ? '<p style="font-size:12.5px;color:var(--warn);margin-top:8px">'
        + '<b>注意：本次有 ' + r.missing.length + ' / ' + r.total + ' 项信号缺失或已过期</b>，'
        + '仓位建议的可信度相应下降。若缺失项超过一半，请把上方「市场温度分」仅当作参考，不要直接照着调仓。</p>'
      : '';

    // C1：把百分比换算成钱。本金与"单笔最多亏本金几%"存本机浏览器。
    var capital = parseFloat(LS.get('capital', 0)) || 0;
    var riskPct = parseFloat(LS.get('riskPct', 2)) || 2;
    var money = '';
    if (capital > 0) {
      var alloc = capital * pos / 100;
      var loss = alloc * 0.12;                       // 按 -12% 硬止损反算单笔最大亏损
      var lossPctOfCapital = capital ? loss / capital * 100 : 0;
      money = '<div class="callout" style="margin-top:10px">'
        + '<b>换成钱：</b>本金 $' + fmt(capital, 0) + ' × ' + pos.toFixed(0) + '% ≈ <b>$' + fmt(alloc, 0) + '</b>。'
        + '这笔若跌 12% 止损，亏 $' + fmt(loss, 0) + '，占本金 ' + lossPctOfCapital.toFixed(1) + '%'
        + (lossPctOfCapital > riskPct ? '（<span class="up">超过你设的 ' + riskPct + '% 上限，需减仓</span>）'
                                     : '（在 ' + riskPct + '% 上限内）') + '。</div>';
    }
    var inputs = '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;font-size:12.5px;color:var(--text-2)">'
      + '本金 $<input id="c-cap" type="number" min="0" step="1000" value="' + esc(capital || '') + '" placeholder="如 100000" onchange="App.setCapital(this.value)" style="width:110px">'
      + '单笔最多亏本金 <input id="c-risk" type="number" min="0.1" max="20" step="0.5" value="' + esc(riskPct) + '" onchange="App.setRiskPct(this.value)" style="width:62px">% '
      + '<span style="color:var(--text-3)">（只存本机，不上传）</span></div>';

    return '<div class="advice">'
      + '<div class="top"><div class="big">' + pos.toFixed(0) + '%<small> 参考仓位</small></div>'
      + '<span class="pill info">' + label + '</span>'
      + '<span class="pill grey">市场温度分 ' + (r.score > 0 ? '+' : '') + r.score + '</span>'
      + '</div>'
      + '<div class="pos"><div class="pos-bar"><i style="width:' + pos + '%"></i></div>'
      + '<div class="scale"><span>12% 防守</span><span>50% 均衡</span><span>85% 进攻</span></div></div>'
      + inputs + money
      + '<div class="callout ' + col + '" style="margin:14px 0 0">' + act + '</div>'
      + partialNote
      + '<ul>' + r.reasons.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'
      + '<p style="font-size:12.5px;color:var(--text-2);margin-top:10px">'
      + '分数按查表映射：−3 分 = 32%，−7 分 = 12%，0 分 = 50%，最高 85%。每档不同，规则透明可核对。</p>'
      + '</div>';
  }

  /* ============================================================
     ② 三件大事
     ============================================================ */
  /* ============================================================
     纳指 / 半导体 / SQQQ：现在能不能动手（新增于 2026-10-20）
     ============================================================ */
  function playbookSection() {
    var box = $('playbook');
    if (!box) return;
    box.innerHTML = '<div class="card" style="margin-bottom:12px;border-left:4px solid var(--warn)">'
      + '<h3 style="margin:0 0 6px;font-size:15px">现在能不能动手：纳指 / 半导体 / SQQQ</h3>'
      + '<p style="margin:0;font-size:13px;color:var(--text-2)">三张卡各回答五件事：结论、怎么买、怎么止盈、止损、注意。'
      + '价位全部来自本页行情数据与本站既有门槛（29,500 / 28,800 / 30,500 等），不是预测，也不是投资建议。'
      + '<br>名词：<b>SOXX</b> 是半导体 ETF（一篮子芯片股，不是单只股票）；'
      + '<b>SQQQ</b> 是 3 倍做空纳指，波动会放大且有每日损耗，不适合长期拿；'
      + '<b>HV20 分位 78%</b> 意思是当前波动比过去 250 天里 78% 的时间都高，不是说要跌 78%。</p></div>'
      + PLAYBOOK.map(function (x, i) {
        var live = (M.stocks || []).filter(function (z) { return z.ticker === x.ticker; })[0];
        var px = live ? live.value : null;
        if (!px && x.ticker === 'usNDX') {
          var ni = (M.indices || []).filter(function (z) { return z.key === 'usNDX'; })[0];
          px = ni ? ni.value : null;
        }
        var lv = (x.levels || []).map(function (l) {
          if (px == null || !l.p) return '';
          var hit = l.dir === 'up' ? (px >= l.p) : (px <= l.p);
          var gap = Math.abs((l.p / px - 1) * 100).toFixed(1);
          var tag = hit ? '<span class="pill down">已触发</span>'
            : '<span class="pill grey">' + (l.dir === 'up' ? '还需涨 ' : '还需跌 ') + gap + '%</span>';
          return '<div class="lv">' + tag + ' <b>' + fmt(l.p) + '</b> ' + esc(l.act) + '</div>';
        }).join('');
        return '<div class="thing"><div class="hd"><span class="rk">' + (i + 1) + '</span>'
          + '<div class="tt">' + esc(x.name) + ' · ' + esc(x.price) + '</div></div><div class="bd">'
          + (lv ? '<div class="lvbox">' + lv + '</div>' : '')
          + '<div class="row"><b>结论</b><p>' + richText(gapFill(x.now)) + '</p></div>'
          + '<div class="row c"><b>怎么买</b><p>' + richText(gapFill(x.buy)) + '</p></div>'
          + '<div class="row b"><b>止盈</b><p>' + richText(gapFill(x.sell)) + '</p></div>'
          + '<div class="row"><b>止损</b><p>' + richText(gapFill(x.stop)) + '</p></div>'
          + '<div class="row v"><b>注意</b><p>' + richText(gapFill(x.warn)) + '</p></div>'
          + '</div></div>';
      }).join('');
  }

  function top3() {
    $('t3').innerHTML = TODAY_TOP3.map(function (x, i) {
      return '<div class="thing">'
        + '<div class="hd"><span class="rk">' + (i + 1) + '</span><div class="tt">' + esc(x.t) + '</div></div>'
        + '<div class="bd">'
        + '<div class="row"><b>发生了什么</b><p>' + esc(gapFill(x.a)) + '</p></div>'
        + '<div class="row b"><b>为什么重要</b><p>' + esc(gapFill(x.b)) + '</p></div>'
        + '<div class="row c"><b>接下来关注</b><p>' + esc(gapFill(x.c)) + '</p></div>'
        + (x.v ? '<div class="row v"><b>可证伪验证点</b><p>' + esc(gapFill(x.v)) + '</p></div>' : '')
        + '</div></div>';
    }).join('');
  }

  /* ============================================================
     ③ 交易逻辑
     ============================================================ */
  function logic() {
    function block(title, arr, cls2) {
      return '<div class="card"><h3 style="margin:0 0 10px;font-size:15px">' + esc(title) + '</h3>'
        + '<ul style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-2)' + (cls2 || '') + '">'
        + arr.map(function (x) { return '<li style="margin-bottom:7px">' + richText(gapFill(x)) + '</li>'; }).join('')
        + '</ul></div>';
    }
    var flowDate = (M.asOf || '').slice(0, 10);
    $('lg').innerHTML =
      block('当前市场的核心关注点', TRADE_LOGIC.focus) +
      block('资金流向（数据截至 ' + flowDate + '）', TRADE_LOGIC.flow) +
      '<div class="card">' + soWhat('资金流向是「已经发生的事」，能告诉你钱去过哪里，'
        + '不能告诉你明天去哪。它适合验证判断，不适合当买入理由。')
      + counterView('反着看：成交额榜可能被少数大票主导，'
        + '半日市成交更薄，未必代表真正的资金共识。') + '</div>' +
      '<div class="card" style="border-left:4px solid var(--warn)">'
      + '<h3 style="margin:0 0 10px;font-size:15px">新手提示</h3>'
      + '<ul style="margin:0;padding-left:18px;font-size:13.5px;color:var(--text-2)">'
      + TRADE_LOGIC.tips.map(function (x) { return '<li style="margin-bottom:7px">' + richText(gapFill(x)) + '</li>'; }).join('')
      + '</ul></div>';
  }

  /* ============================================================
     通用小组件：影响链条流程图 / 风险温度计 / 所以呢 / 反着看
     ============================================================ */
  function chainFlow(chain) {
    if (!chain || !chain.length) return '';
    return '<div class="chainflow">' + chain.map(function (c, i) {
      return (i ? '<div class="arw">→</div>' : '')
        + '<div class="nd"><b>' + esc(c.step) + '</b><span>' + esc(c.text) + '</span></div>';
    }).join('') + '</div>';
  }

  function riskBar() {
    var items = EV.items || [];
    if (!items.length) return '';
    var avg = items.reduce(function (s, e) { return s + (e.level || 3); }, 0) / items.length;
    var p = (avg - 1) / 4 * 100;
    var lab = avg >= 4.5 ? '高' : avg >= 3.5 ? '中高' : avg >= 2.5 ? '中' : '低';
    return '<div class="riskbar"><div class="track"><div class="knob" style="left:'
      + p.toFixed(1) + '%"></div></div>'
      + '<div class="lab"><span>低</span><span>当前全球风险：<b>' + lab
      + '</b>（加权 ' + avg.toFixed(1) + '/5，共 ' + items.length + ' 个事件）</span><span>高</span></div></div>';
  }

  function soWhat(t) {
    return '<div class="soname"><b>所以呢：</b>' + t + '</div>';
  }
  function unknown(t) {
    return '<div class="unknown"><b>我不知道：</b>' + t + '</div>';
  }
  function counterView(t) {
    return '<div class="counter"><b>反着看：</b>' + t + '</div>';
  }

  /* ============================================================
     ⑤ 附：验证点追踪表（可勾选三态，localStorage 持久化）
     ============================================================ */
  function verifyTrackSection() {
    var marks = LS.get('vmark', {});
    var rows = [];
    var dataDate = (M.asOf || '').slice(0, 10);
    function srcLinks(arr) {
      if (!arr || !arr.length) return '无链接';
      return arr.slice(0, 3).map(function (s) {
        var u = safeUrl(s.url);
        return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">'
          + esc(s.name) + '</a>' : esc(s.name);
      }).join(' · ');
    }
    /* ID 跟着判断走，不再跟「第几条」走。换稿、插队、调顺序都不会串标。 */
    (TODAY_TOP3 || []).forEach(function (x) {
      if (x.v) rows.push({
        id: x.id ? String(x.id) : stableTextId('t3', x.t),
        src: '三件大事', title: x.t, v: x.v,
        date: x.d || dataDate, deadline: x.dl || '', sources: x.srcs || []
      });
    });
    (EV.items || []).forEach(function (e) {
      if (e.verify) rows.push({
        id: 'ev-' + e.id, src: '世界局势 · ' + e.region,
        title: e.title, v: e.verify,
        date: e.updated || dataDate, deadline: '',
        sources: e.sources || []
      });
    });
    if (!rows.length) { $('vtrack').innerHTML = ''; return; }

    var done = rows.filter(function (r) { return marks[r.id]; }).length;
    var okN = rows.filter(function (r) { return marks[r.id] === 'ok'; }).length;
    var noN = rows.filter(function (r) { return marks[r.id] === 'no'; }).length;
    var judged = okN + noN;
    var hit = judged ? Math.round(okN / judged * 100) + '%' : '—';
    var h = '<div class="card"><div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:12px">'
      + '<h3 style="margin:0;font-size:15px;font-weight:650">验证点追踪表</h3>'
      + '<span class="pill grey">已标记 ' + done + ' / ' + rows.length + '</span>'
      + '<span class="pill info">命中率 ' + hit + '（对 ' + okN + ' / 错 ' + noN + '）</span>'
      + '<span style="font-size:12.5px;color:var(--text-3)">'
      + '每条判断都有固定 ID、判断日期、验证期限和来源链接。换稿调序不会串标</span></div>'
      + '<div class="tbl-scroll"><table class="tbl vtbl">'
      + '<thead><tr><th style="width:84px">状态</th><th style="width:110px">来源</th><th>验证点（达到什么数字算对 / 算错）</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var m = marks[r.id] || '';
      var badge = m === 'ok' ? '<span class="pill down">已验证</span>'
        : m === 'no' ? '<span class="pill up">被证伪</span>'
        : '<span class="pill grey">未验证</span>';
      h += '<tr><td class="st">' + badge
        + '<select style="margin-top:6px;width:100%" onchange="App.markVerify(' + jsAttr(r.id) + ',this.value)">'
        + '<option value=""' + (m === '' ? ' selected' : '') + '>未验证</option>'
        + '<option value="ok"' + (m === 'ok' ? ' selected' : '') + '>已验证</option>'
        + '<option value="no"' + (m === 'no' ? ' selected' : '') + '>被证伪</option>'
        + '</select></td>'
        + '<td class="src-td" style="font-size:12.5px;color:var(--text-3)">' + esc(r.src)
        + '<div class="vmeta">ID ' + esc(r.id) + '</div></td>'
        + '<td><b style="font-size:13px">' + esc(r.title) + '</b>'
        + '<div style="font-size:12.5px;color:var(--text-2);margin-top:4px">' + richText(gapFill(r.v)) + '</div>'
        + '<div class="vmeta">判断 ' + esc(r.date || '—') + ' · 验证期限 '
        + esc(r.deadline || '未设') + '<br>来源 ' + srcLinks(r.sources) + '</div></td></tr>';
    });
    h += '</tbody></table></div>'
      + '<div style="font-size:12.5px;color:var(--text-3);margin-top:10px">'
      + '标记保存在本机浏览器，刷新不丢。建议每周围坐一次，把「被证伪」的那几条单独复盘——'
      + '错在哪里比对了什么更重要。</div></div>';
    $('vtrack').innerHTML = h;
  }

  /* ============================================================
     ③ 附：资金关注度榜
     ============================================================ */
  function hotSection() {
    var list = M.hot || [];
    if (!list.length) {
      $('hot').innerHTML = '<div class="card"><div class="empty">'
        + '<b>热度榜暂无数据</b>运行 <code>python3 refresh.py</code> 重新抓取后即可显示。'
        + '<br><span style="font-size:12.5px">该接口偶发失败，脚本已内置重试与 curl 兜底。</span></div></div>';
      return;
    }
    var upN = list.filter(function (x) { return (x.pct || 0) > 0; }).length;
    var mover = list.slice().sort(function (a, b) {
      return Math.abs(b.pct || 0) - Math.abs(a.pct || 0);
    })[0];

    var h = '<div class="card">'
      + '<div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-bottom:12px">'
      + '<h3 style="margin:0;font-size:15px;font-weight:650">资金关注度榜 · 成交额 TOP10</h3>'
      + '<span class="pill grey">' + (M.asOf || '').slice(0, 10) + '</span>'
      + '<span style="font-size:12.5px;color:var(--text-3)">剔除 ETF · 排名范围为 60 只主流美股与中概股池</span>'
      + '</div><ul class="hot">';

    list.forEach(function (x, i) {
      h += '<li>'
        + '<span class="rk">' + (i + 1) + '</span>'
        + '<span class="tk">' + esc(x.ticker) + '</span>'
        + '<span class="nm">' + esc(x.name) + '</span>'
        + '<span class="amt">' + (x.amount / 1e8).toFixed(0) + ' 亿美元</span>'
        + '<span class="px"><b>' + fmt(x.price) + '</b>'
        + '<span class="' + cls(x.pct) + '">' + pct(x.pct) + '</span></span>'
        + '</li>';
    });
    h += '</ul>';

    var note = '<b>怎么看这个榜：</b>成交额是真金白银堆出来的注意力，比「搜索热度」更难造假。'
      + '钱先动、新闻后到，所以这个榜往往比新闻更早告诉你资金在关注什么。'
      + '本榜共 ' + list.length + ' 只，其中 ' + upN + ' 只上涨、' + (list.length - upN) + ' 只下跌。';
    if (mover && Math.abs(mover.pct || 0) >= 2) {
      note += '<br><br><b>当日最剧烈：</b>' + esc(mover.ticker) + '（' + esc(mover.name) + '）'
        + pct(mover.pct) + '，同时成交额排在榜上——'
        + (mover.pct > 0 ? '放量上涨，说明分歧在向上解决。' : '放量下跌，说明分歧在向下解决，别急着抄。');
    }
    note += '<br><br><b>注意口径：</b>这是主流股池内的排名，不是全市场扫描。'
      + '小盘妖股不在此列——这恰恰是保护，不是缺陷。';

    h += '<div class="callout" style="margin:14px 0 0"><p>' + note + '</p></div></div>';
    $('hot').innerHTML = h;
  }

  /* ============================================================
     ⑤ 关注清单
     ============================================================ */
  /* 关注清单：有明确日期的排最前（按北京时间先后），持续跟踪项收在下面。
     两条吸附栏会遮标题，所以日历项直接把北京时刻写在日期行里。 */
  function watchDate(x) {
    var s = String(x.date || '');
    var m = s.match(/(?:(\d{4})[年\-\/])?(\d{1,2})[月\-\/](\d{1,2})/);
    if (!m) return null;
    var now = new Date(), y = now.getFullYear(), yy = m[1] ? +m[1] : y;
    var d = new Date(yy, +m[2] - 1, +m[3], 9, 30, 0);
    if (!m[1] && d.getTime() < new Date(y, now.getMonth(), now.getDate()).getTime()) {
      d = new Date(yy + 1, +m[2] - 1, +m[3], 9, 30, 0);
    }
    return d;
  }
  function watchIsCalendar(x) { return /^日历/.test(String(x.tag || '')); }
  function watchWhen(x) {
    if (x.bj) return String(x.bj);
    return String(x.date || '') + '（北京时间待确认）';
  }
  function watchHi(x) { return x.hi === 'hi' ? 'hi' : x.hi === 'md' ? 'md' : ''; }
  function watchExtra(x) {
    return '<div class="bd">' + (x.w ? '<b>为什么重要：</b>' + richText(gapFill(x.w)) : '') + '</div>'
      + (x.priced ? '<div class="ac pr"><b>已定价程度：</b>' + esc(gapFill(x.priced)) + '</div>' : '')
      + (x.asym ? '<div class="ac as"><b>非对称性：</b>' + esc(gapFill(x.asym)) + '</div>' : '');
  }
  function watchSection() {
    var now = Date.now(), cal = [], track = [];
    (WATCH_LIST || []).forEach(function (x) {
      var d = watchDate(x);
      if (watchIsCalendar(x) && d && d.getTime() > now) cal.push({ x: x, d: d });
      else track.push(x);
    });
    cal.sort(function (a, b) { return a.d.getTime() - b.d.getTime(); });

    var h = '<div class="card">'
      + '<div class="wl-grp">接下来 · 有明确日期（按北京时间排）</div>';
    h += cal.length ? cal.map(function (o) {
      var x = o.x;
      return '<div class="wl cal ' + watchHi(x) + '">'
        + '<div class="dt">' + esc(watchWhen(x)) + '</div>'
        + '<div class="tt">' + esc(gapFill(x.t)) + '</div>'
        + '<div class="bd"><b>看什么：</b>' + richText(gapFill(x.a)) + '</div>'
        + '<details class="wl-more"><summary>为什么重要 / 已定价程度 / 非对称性</summary>'
        + watchExtra(x) + '</details></div>';
    }).join('') : '<div class="empty">暂无未来的日历事件。</div>';

    h += '<div class="wl-grp">持续跟踪 · 点开看细节</div>';
    h += track.map(function (x) {
      return '<details class="wl track ' + watchHi(x) + '"><summary>'
        + '<div class="dt">' + esc(x.date) + '　·　' + esc(x.tag) + '</div>'
        + '<div class="tt">' + esc(gapFill(x.t)) + '</div>'
        + '<div class="bd"><b>触发条件：</b>' + richText(gapFill(x.a)) + '</div>'
        + '<span class="more-hint">点开看已定价程度 / 非对称性</span>'
        + '</summary><div class="wl-extra">' + watchExtra(x) + '</div></details>';
    }).join('');
    h += '</div>';
    $('wl').innerHTML = h;
  }

  /* ============================================================
     ⑥ 宏观画像
     ============================================================ */
  function macroSection() {
    var h = '<div class="callout"><h3>' + esc(gapFill(MAC.headline || '')) + '</h3><p>' + richText(gapFill(MAC.summary || '')) + '</p></div>';

    /* 实时读数条：宏观指标是人工核校的（可能滞后一天），这一栏补上当下的真实报价 */
    var cm = M.commodities || [], cr = M.crypto || [];
    if (cm.length || cr.length || M.dxy) {
      h += '<div class="card"><h3 style="margin:0 0 4px;font-size:15px">实时读数</h3>'
        + '<div style="font-size:12.5px;color:var(--text-2);margin-bottom:12px">'
        + '下面的人工核校指标可能滞后一天，这一栏是脚本刚抓到的当下报价，两者结合着看。</div><div class="grid g4">';
      function cell(name, val, sub, pctv) {
        return '<div class="mac"><div class="hd"><span class="nm">' + esc(name) + '</span>'
          + '<span class="vl">' + esc(val) + '</span></div>'
          + '<div class="pv">' + (pctv == null ? '' : '<span class="' + cls(pctv) + '">' + pct(pctv) + '</span>　')
          + esc(sub || '') + '</div></div>';
      }
      if (M.dxy) h += cell('美元指数', fmt(M.dxy.value, 2), '新浪 DINIW 实时', M.dxy.pct);
      cm.forEach(function (c) {
        var unit = c.unit ? ' ' + c.unit : '';
        h += cell(c.name, fmt(c.value) + unit, esc(c.date || ''), c.pct);
      });
      cr.forEach(function (c) {
        h += cell(c.name, '$' + fmt(c.value, 0), esc(c.date || '') + '　' + esc(c.note || ''), null);
      });
      h += '</div></div>';
    }
    (MAC.groups || []).forEach(function (g) {
      h += '<div class="card"><h3 style="margin:0 0 12px;font-size:15px">' + esc(g.name) + '</h3><div class="grid g2">';
      g.items.forEach(function (it) {
        var sig = { restrictive: ['up', '压制'], supportive: ['down', '支撑'], neutral: ['grey', '中性'], risk: ['warn', '风险'] }[it.signal] || ['grey', ''];
        h += '<div class="mac">'
          + '<div class="hd"><span class="nm">' + esc(it.name) + '</span>'
          + '<span class="pill ' + sig[0] + '">' + sig[1] + '</span>'
          + '<span class="vl">' + esc(it.value) + '</span></div>'
          + '<div class="pv">前值/对比：' + esc(it.prev || '—') + '　·　' + esc(it.time || '') + '</div>'
          + '<div class="mn"><b>是什么意思：</b>' + richText(it.meaning) + '</div>'
          + '<div class="im"><b>对市场的影响：</b>' + richText(it.impact) + '</div>'
          + '<div class="ft">来源：' + esc(it.source) + '（' + esc(it.sourceTime) + '）</div>'
          + '</div>';
      });
      h += '</div></div>';
    });
    h += '<div class="card"><h3 style="margin:0 0 4px;font-size:15px">三句话串起来看</h3>'
      + '<div style="font-size:12.5px;color:var(--text-2);margin-bottom:12px">'
      + '上面 17 个指标单独看都是数字，串起来才是一个判断。</div>'
      + (MAC.conclusion || []).map(function (x) {
        if (typeof x === 'string') return '<div class="wl"><div class="bd">' + richText(x) + '</div></div>';
        return '<div class="wl"><div class="dt">' + esc(x.group) + '</div>'
          + '<div class="bd" style="margin-top:4px">' + richText(x.text) + '</div></div>';
      }).join('')
      + '<div class="src" style="margin-top:12px">宏观数据更新频率低于行情，由人工核校后写入 data/macro.js，逐条标注来源与时间；'
      + '未标注来源的内容一律不收录。</div></div>';
    h += '<div class="card">' + soWhat('宏观指标单独看都是数字，串起来才是一个判断。'
      + '它们本身不构成操作建议，但会改变你对「该拿什么、该减什么」的判断权重——'
      + '利率在高位时，久期长的资产天然吃亏。')
      + unknown('本页宏观数据来自公开报道的转引，不是一手接口（FRED / BLS / BEA 均需境外直连），'
        + '因此存在两点不确定：①人工核校可能滞后一天；②不同来源的口径与时点可能不一致。'
        + '涉及下单决策时，请以官方发布为准。'
        + '另外「铜金比」为自算值（COMEX 铜 ÷ 黄金），没有官方发布口径。')
      + counterView('最强反驳：这一轮收益率上行到底是「通胀黏性」还是「财政期限溢价」，市场并没有定论。'
        + '如果是后者，那么 CPI 走低也不一定能把长端收益率打下来——'
        + '这正是 10 年期站在 5% 以上、而美联储仍在加息的别扭之处。') + '</div>';

    $('mc').innerHTML = h;
  }

  /* ============================================================
     ⑧ 世界局势 + 地球
     ============================================================ */
  var followOnly = false;
  var globe = null;
  var globeInitPending = false;

  /* 动态注入 three.js（约167KB gzip）。原实现用 async 放在首屏，
     虽不阻塞解析，但仍与 data/*.js 争抢同一段带宽，把①的渲染推迟。
     改为地球真正进入视口时才加载 —— 那是用户滚到第8屏之后的事。 */
  /* 只用本地 vendor，无 CDN 回退：外部脚本源是全站唯一的可写注入面，
     且国内网络下 jsDelivr 常超时，兜底只会让用户白等 16 秒。
     本地加载失败即降级为 2D，不再等待。 */
  function loadThree(cb) {
    if (typeof window.THREE !== 'undefined') return cb(true);
    var s = document.createElement('script');
    s.async = true;
    s.onload = function () { cb(typeof window.THREE !== 'undefined'); };
    s.onerror = function () { console.warn('three.js 加载失败，地球降级为 2D'); cb(false); };
    s.src = 'assets/vendor/three.min.js';
    document.head.appendChild(s);
  }

  var TYPE_LABEL = { conflict: '冲突', talk: '会谈', policy: '政策', macro: '宏观' };
  var TYPE_HEX = { conflict: '#E08A8A', talk: '#8FB4D8', policy: '#BBA9D4', macro: '#DCA96B' };
  /* 数据来自人工维护的 events.js，仍要走白名单：'constructor' 会从原型链取到函数。 */
  function typeOf(map, t, fallback) {
    return Object.prototype.hasOwnProperty.call(map, t) ? map[t] : fallback;
  }
  function levelOf(v) {
    var n = parseInt(v, 10);
    return isNaN(n) ? 0 : Math.max(0, Math.min(5, n));
  }
  /* 只放行 http/https 链接，javascript: 之类渲染成纯文本。 */
  function safeUrl(u) {
    try {
      var x = new URL(String(u), location.href);
      return (x.protocol === 'http:' || x.protocol === 'https:') ? x.href : null;
    } catch (e) { return null; }
  }

  function worldSection() {
    var items = EV.items || [];
    var follow = LS.get('follow', {});

    /* 事件列表 */
    var list = followOnly ? items.filter(function (e) { return follow[e.id]; }) : items;
    if (!$('world').querySelector('.riskbar')) {
      $('world').insertAdjacentHTML('afterbegin',
        '<div class="card tight">' + riskBar() + '</div>');
    }
    $('evt-count').textContent = '共 ' + items.length + ' 条 · 关注 ' + Object.keys(follow).length + ' 条';
    $('evt-list').innerHTML = list.length ? list.map(function (e) {
      var hex = typeOf(TYPE_HEX, e.type, '#8A8F98');
      var lab = typeOf(TYPE_LABEL, e.type, '其他');
      var lvl = levelOf(e.level);
      return '<div class="evt" data-id="' + esc(e.id) + '">'
        + '<div class="t"><span class="dot" style="background:' + hex + '"></span>'
        + '<span>' + esc(e.title) + '</span></div>'
        + '<div class="m"><span class="pill grey">' + lab + '</span>'
        + '<span>' + esc(e.region) + '</span><span>影响 ' + lvl + '/5</span>'
        + '<span>更新 ' + esc(e.updated) + '</span>'
        + '<span class="star" onclick="event.stopPropagation();App.toggleFollow(' + jsAttr(e.id) + ')">'
        + (follow[e.id] ? '★ 已关注' : '☆ 关注') + '</span></div></div>';
    }).join('') : '<div style="font-size:13px;color:var(--text-2);padding:12px 0">没有匹配的事件。点「只看我关注的」可切回全部。</div>';

    Array.prototype.forEach.call($('evt-list').querySelectorAll('.evt'), function (el) {
      el.addEventListener('click', function () { showEvent(el.getAttribute('data-id')); });
    });

    /* 地球：进入视口才加载 three.js 并初始化，不阻塞首屏 */
    if (!globeInitPending && !globe) {
      globeInitPending = true;
      var secW = $('world');
      function startGlobe() {
        loadThree(function (ok) {
          function build() {
            globe = new window.Globe($('globe-box'), { onPick: function (id) { showEvent(id); } });
            var mode = globe.init(items, follow);
            $('globe-note').innerHTML = mode === true
              ? '3D 地球已加载：拖拽旋转、滚轮或双指缩放、点击发光标记查看事件。点击右侧列表也可定位。'
              : (mode === '2d'
                ? '当前环境未启用 WebGL，已自动降级为 2D 平面地图，点击标记同样可查看事件。'
                : '当前环境不支持画布渲染，地球无法显示；请通过右侧事件列表查看全部事件与影响分析。');
            $('globe-tip').textContent = '点击发光标记查看事件';
          }
          if (ok && typeof window.THREE !== 'undefined') { build(); return; }
          // three 加载失败：globe.js 自带 2D 降级路径，直接尝试
          $('globe-note') && ($('globe-note').textContent = '3D 组件加载中…');
          build();
        });
      }
      if (window.IntersectionObserver) {
        var io = new IntersectionObserver(function (es) {
          if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); startGlobe(); }
        }, { rootMargin: '300px 0px' });
        io.observe(secW);
      } else { startGlobe(); }
    }

    /* 默认展示第一条高影响事件详情，但不滚动（首屏必须留在 ①市场总览） */
    if (!$('evt-detail').innerHTML) {
      var first = items.slice().sort(function (a, b) { return b.level - a.level; })[0];
      if (first) showEvent(first.id, { scroll: false });
    }
  }

  /* opts.scroll: 仅在「用户主动点击/地球拾取」时滚动到详情。
     首屏默认展示第一条高影响事件的详情，但绝不滚动——否则页面一打开
     就被拽到最底部的「⑧世界局势」，用户根本看不到 ①市场总览，
     与「首屏优先渲染①」的设计承诺相反。 */
  function showEvent(id, opts) {
    opts = opts || {};
    var e = (EV.items || []).filter(function (x) { return x.id === id; })[0];
    if (!e) return;
    if (globe && globe.focus) globe.focus(e.lat, e.lon);
    Array.prototype.forEach.call(document.querySelectorAll('#evt-list .evt'), function (el) {
      el.classList.toggle('on', el.getAttribute('data-id') === id);
    });

    var follow = LS.get('follow', {});
    var hex = typeOf(TYPE_HEX, e.type, '#8A8F98');
    var lab = typeOf(TYPE_LABEL, e.type, '其他');
    var lvl = levelOf(e.level);
    var h = '<div class="card">'
      + '<div style="display:flex;gap:10px;align-items:flex-start;flex-wrap:wrap">'
      + '<span class="pill" style="background:' + hex + '1a;color:' + hex + '">' + lab + '</span>'
      + '<span class="pill grey">' + esc(e.region) + '</span>'
      + '<span class="pill ' + (lvl >= 5 ? 'up' : lvl >= 4 ? 'warn' : 'grey') + '">影响等级 ' + lvl + '/5</span>'
      + '<span class="pill grey">更新 ' + esc(e.updated) + '</span>'
      + '<button class="mini ' + (follow[e.id] ? '' : 'ghost') + '" style="margin-left:auto" onclick="App.toggleFollow(' + jsAttr(e.id) + ')">'
      + (follow[e.id] ? '★ 取消关注' : '☆ 关注此事件') + '</button></div>'
      + '<h3 style="margin:12px 0 4px;font-size:17px">' + esc(e.title) + '</h3>'
      + '<div style="font-size:12.5px;color:var(--text-2)">' + esc(e.date) + '</div>';

    /* events.js 的 summary/why/watch/verify/reverse 是人工核校内容，
       其中会故意写 <b> 强调关键数字。直接 esc() 会把 <b> 显示成文字
       （与之前「三件大事」和「验证点追踪表」踩过的同一个坑）。
       这里用 richText()：先转义再放行受控的 <b>/<i>/<em>/<strong>，
       保留安全防护的同时让加粗正常生效。 */
    h += '<h4 style="margin:16px 0 6px;font-size:13.5px;color:var(--accent)">发生了什么</h4><p>' + richText(e.summary) + '</p>';
    h += '<h4 style="margin:16px 0 6px;font-size:13.5px;color:var(--accent)">为什么重要</h4><p>' + richText(gapFill(e.why)) + '</p>';

    h += '<h4>对美股的影响链条（用大白话讲）</h4>' + chainFlow(e.chain);

    if (e.reverse) h += '<div class="callout ok" style="margin-top:12px"><h3>反向情形</h3><p>' + richText(e.reverse) + '</p></div>';

    h += '<h4 style="margin:16px 0 6px;font-size:13.5px;color:var(--accent)">受影响资产</h4><div class="assets">'
      + (e.assets || []).map(function (a) {
        return '<div class="a ' + a.dir + '"><b>' + esc(a.name) + '</b>'
          + (a.dir === 'up' ? ' ↑ 偏多' : a.dir === 'down' ? ' ↓ 偏空' : ' → 中性')
          + '<span>' + esc(a.note) + '</span></div>';
      }).join('') + '</div>';

    h += '<h4 style="margin:16px 0 6px;font-size:13.5px;color:var(--accent)">接下来关注什么</h4><p>' + richText(e.watch) + '</p>';

    if (e.verify) {
      h += '<div class="callout" style="margin-top:12px"><h3>可证伪的验证点</h3><p>' + richText(gapFill(e.verify)) + '</p></div>';
    }

    h += '<div class="src">来源：' + (e.sources || []).map(function (s) {
      var u = safeUrl(s.url);
      var nm = esc(s.name);
      return u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + nm + '</a>（' + esc(s.time) + '）'
               : nm + '（链接已屏蔽）';
    }).join('　·　') + '</div></div>';

    $('evt-detail').innerHTML = h;
    if (opts.scroll !== false && $('evt-detail').scrollIntoView) {
      try { $('evt-detail').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
    }
  }

  /* ============================================================
     交互 API
     ============================================================ */
  var App = {
    toggleFollow: function (id) {
      var f = LS.get('follow', {});
      if (f[id]) delete f[id]; else f[id] = 1;
      LS.set('follow', f);
      worldSection();
      if ($('evt-detail').innerHTML) showEvent(id);
    },
    toggleFollowAll: function () {
      followOnly = !followOnly; worldSection();
    },
    closeModal: function () { $('modal').classList.remove('on'); },
    showEvent: showEvent,
    markVerify: function (id, val) {
      var m = LS.get('vmark', {});
      if (val) m[id] = val; else delete m[id];
      LS.set('vmark', m);
      verifyTrackSection();
    },
    setCapital: function (v) {
      LS.set('capital', parseFloat(v) || 0);
      if ($('m-advice')) $('m-advice').innerHTML = adviceBlock();
    },
    setRiskPct: function (v) {
      LS.set('riskPct', parseFloat(v) || 2);
      if ($('m-advice')) $('m-advice').innerHTML = adviceBlock();
    },
    toggleTheme: function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'light';
      var nx = cur === 'dark' ? 'light' : 'dark';
      LS.set('theme', nx);
      applyTheme(nx);
    }
  };
  window.App = App;

  /* ============================================================
     页面外壳：迷你状态栏 / 导航滚动提示 / 模块折叠
     ============================================================ */
  function renderMinibar() {
    var el = $('minibar-in');
    if (!el) return;
    var st = marketState();
    var ev = nextEvent();
    var nxt = nextOpen();
    el.innerHTML = '<span class="mb-title"><i class="dot-st ' + st.dot + '"></i> ' + esc(st.text) + '</span>'
      + '<span class="mb-sep">·</span><span>下次开盘 <b>' + countDown(nxt) + '</b></span>'
      + '<span class="mb-sep mb-hide">·</span><span class="mb-hide">下次事件：'
      + esc(ev ? ev.w.t : '—') + '</span>'
      +'';
  }

  function setupMinibar() {
    var bar = $('minibar');
    if (!bar) return;
    renderMinibar();
    var on = false;
    function upd(yOverride) {
      var y = yOverride != null ? yOverride
        : (window.pageYOffset || document.documentElement.scrollTop || 0);
      var should = y > 240;
      if (should !== on) {
        on = should;
        bar.classList.toggle('on', on);
        document.documentElement.style.setProperty('--nav-top', on ? '40px' : '0px');
      }
    }
    /* 分享链接定位时要先按目标位置把状态栏摆好，否则偏移量会少算一条栏的高度 */
    App.syncMinibar = upd;
    window.addEventListener('scroll', function () { upd(); }, { passive: true });
    upd();
    setInterval(function () { if (on) renderMinibar(); }, 60000);
  }

  function setupNavFade() {
    var nin = $('nav-in'), fade = $('nav-fade');
    if (!nin || !fade) return;
    function check() {
      var more = nin.scrollWidth - nin.clientWidth - nin.scrollLeft;
      fade.classList.toggle('on', more > 6);
    }
    nin.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    setTimeout(check, 300);
  }

  /* 长模块可折叠：把 sec-hd 之外的内容动态包进 .sec-body */
  function makeCollapsible(id) {
    var sec = document.getElementById(id);
    if (!sec || sec.querySelector('.sec-body')) return;
    var body = document.createElement('div');
    body.className = 'sec-body';
    body.id = 'sec-body-' + id;
    Array.prototype.slice.call(sec.children).forEach(function (k) {
      if (k.classList && k.classList.contains('sec-hd')) return;
      body.appendChild(k);
    });
    sec.appendChild(body);
    var hd = sec.querySelector('.sec-hd');
    if (!hd) return;
    var btn = document.createElement('button');
    btn.className = 'sec-toggle';
    btn.textContent = '收起';
    /* aria-expanded/aria-controls：原来只改文字，读屏不知道它控制什么、当前是收还是展 */
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-controls', body.id);
    btn.onclick = function () {
      var c = body.classList.toggle('collapsed');
      btn.textContent = c ? '展开' : '收起';
      btn.setAttribute('aria-expanded', String(!c));
    };
    hd.appendChild(btn);
  }

  /* ---------------- 导航高亮 ---------------- */
  function navSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-in a'));
    var secs = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    function activate(i) {
      if (i < 0) return;
      links.forEach(function (a, k) {
        a.classList.toggle('on', k === i);
        /* aria-current 让读屏知道「当前在哪个板块」 */
        if (k === i) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }
    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (entries) {
        /* 一帧内可能有多个 section 同时 intersecting。原实现按entries 顺序
           逐个 add('on')，最终高亮取决于回调顺序而非文档顺序，会错位。
           改为取「已进入视口且最靠上」的那个。 */
        var best = -1, bestTop = Infinity;
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var i = secs.indexOf(en.target);
          if (i < 0) return;
          var top = en.boundingClientRect ? en.boundingClientRect.top : 0;
          if (top < bestTop) { bestTop = top; best = i; }
        });
        if (best >= 0) activate(best);
      }, { rootMargin: '-60px 0px -70% 0px', threshold: 0 });
      secs.forEach(function (s) { if (s) io.observe(s); });
    }
  }

  /* ---------------- 分享链接定位 ----------------
     原实现完全没有接管 location.hash：浏览器在 HTML 骨架阶段就按 #watch 跳了一次，
     那时下面的模块还是空的；等 JS 把内容渲染完，整页被撑长，视口就停在「大事」附近。
     现在等所有模块渲染完再定位，并按两条吸附栏的真实高度让开标题。 */
  function stickyOffsetAt(targetY) {
    var nav = $('nav-wrap'), bar = $('minibar');
    var navH = nav ? nav.getBoundingClientRect().height : 0;
    var barH = bar ? bar.getBoundingClientRect().height : 0;
    var showBar = bar && (targetY > 240 || bar.classList.contains('on'));
    return navH + (showBar ? barH : 0) + 12;
  }
  function scrollToHash(hash, smooth) {
    var raw = String(hash || '').replace(/^#/, '');
    if (!raw) return;
    var el;
    try { el = document.getElementById(decodeURIComponent(raw)); }
    catch (e) { el = document.getElementById(raw); }
    if (!el) return;
    var y = (window.pageYOffset || document.documentElement.scrollTop || 0)
      + el.getBoundingClientRect().top;
    var target = Math.max(0, y - stickyOffsetAt(y));
    if (App.syncMinibar) App.syncMinibar(target);
    try { window.scrollTo({ top: target, behavior: smooth ? 'smooth' : 'auto' }); }
    catch (e) { window.scrollTo(0, target); }
  }
  function setupHashNav() {
    var links = document.querySelectorAll('.nav-in a[href^="#"]');
    Array.prototype.forEach.call(links, function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href');
        e.preventDefault();
        if (history.pushState) { history.pushState(null, '', href); scrollToHash(href, true); }
        else { location.hash = href; } // 老浏览器交给 hashchange 兜底
      });
    });
    window.addEventListener('hashchange', function () { scrollToHash(location.hash, true); });
    window.addEventListener('popstate', function () { scrollToHash(location.hash, true); });
  }

  /* ---------------- 启动 ---------------- */
  function boot() {
    if (!M.asOf) {
      document.querySelector('.wrap').insertAdjacentHTML('afterbegin',
        '<div class="callout risk">未读到行情数据。请在项目目录运行 <code>python3 refresh.py</code> 生成 data/market.js。</div>');
      /* 铁律：没有行情数据就停在这里。原实现只插入提示却继续往下跑，
         于是 scoreMarket 返回全 0、adviceBlock 照样渲染「建议仓位 50% · 均衡」，
         等于在数据完全缺失时给出一个看起来精确的仓位。 */
      return;
    }
    initTheme();
    initView();
    setupHashNav();
    /* 无痕/隐私模式检测：明确告知用户「改动不会被保存」，
       否则验证点标记会在刷新后静默消失 */
    if (!LS.probe()) {
      document.querySelector('.wrap').insertAdjacentHTML('afterbegin',
        '<div class="callout risk" style="margin:0 0 16px">'
        + '<b>当前浏览器无法保存数据（无痕模式或禁用了本地存储）。</b>'
        + '你仍可正常浏览全部内容，但验证点标记与主题偏好在刷新后不会保留。'
        + '如需长期使用，请在普通窗口打开。</div>');
    }
    /* 首屏优先渲染「市场总览」（①），让用户立刻有内容可读 */
    snapshotSection();
    heroSection();
    marketSection();
    playbookSection();
    /* 其余模块放到下一帧再渲染，保证首屏先把①画出来，避免一次性长阻塞 */
    (window.requestAnimationFrame || function (f) { setTimeout(f, 0); })(function () {
      top3();
      logic();
      hotSection();
      watchSection();
      verifyTrackSection();
      macroSection();
      worldSection();
      ['watch', 'macro'].forEach(makeCollapsible);
      setupMinibar();
      setupNavFade();
      navSpy();
      /* 内容全部渲染完才按 #hash 定位；早一步都会停在错误的位置 */
      if (location.hash) {
        (window.requestAnimationFrame || function (f) { setTimeout(f, 0); })(function () {
          scrollToHash(location.hash, false);
        });
      }
      $('modal').addEventListener('click', function (e) { if (e.target === this) App.closeModal(); });
      /* 页面切到后台时释放地球的 GPU 资源，回来再恢复。
         dispose 之后必须能重建，否则用户切一次标签页地球就永久静止了。 */
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) {
          if (globe && globe.dispose) globe.dispose();
        } else {
          var box = $('globe-box');
          if (box && (!globe || !globe.ok)) {
            // 已被释放/降级 → 重新构建一次
            globe = null; globeInitPending = false;
            if (box.innerHTML) box.innerHTML = '';
            worldSection();
          }
        }
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
