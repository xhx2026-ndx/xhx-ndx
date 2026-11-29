/* 冒烟测试：页面渲染 + 数值 golden 断言。
   跑法：npm install && node test-smoke.js */
const { JSDOM } = require("jsdom");
const fs = require("fs");
const vm = require("vm");
const src = fs.readFileSync("assets/app.js", "utf8");
let fail = 0;
function ok(cond, label) {
  console.log((cond ? "  v " : "  x ") + label);
  if (!cond) fail++;
}

/* ---------- 1) 纯函数 golden（从源码抠出，不依赖 DOM） ---------- */
function grabFn(name) {
  const i = src.indexOf("function " + name + "(");
  let d = 0, started = false;
  for (let j = i; j < src.length; j++) {
    if (src[j] === "{") { d++; started = true; }
    else if (src[j] === "}") { d--; if (started && d === 0) return src.slice(i, j + 1); }
  }
}
const ctx = { console };
vm.createContext(ctx);
const richOkLine = src.split("\n").find(l => l.trim().startsWith("var RICH_OK ="));
const ladderLine = src.match(/var POS_LADDER = \{[^}]+\};/)[0];
vm.runInContext([
  richOkLine, ladderLine, grabFn("esc"), grabFn("richText"), grabFn("posOf")
].join("\n") + "\nthis.richText=richText;this.posOf=posOf;", ctx);
const { richText, posOf } = ctx;

console.log("=== richText golden (A3) ===");
ok(richText("<b>x</b>") === "<b>x</b>", "闭合斜杠保留");
ok(richText("<br/>") === "<br>", "<br/> 换行");
ok(richText("<br />") === "<br>", "<br /> 换行");
ok(richText("<B ONCLICK=alert(1)>h") === "&lt;B ONCLICK=alert(1)&gt;h", "属性被转义");
ok(richText("<img src=x onerror=alert(1)>").indexOf("&lt;img") === 0, "img 全转义");

console.log("=== 仓位查表 golden (A1/B10) ===");
ok(posOf(-3) === 32, "score=-3 → 32%（A1 验收）");
ok(posOf(-7) === 12, "score=-7 → 12%（消除死区）");
ok(posOf(0) === 50, "score=0 → 50%");
ok(posOf(6) === 85, "score=+6 → 85%");
ok(posOf(-6) !== posOf(-5) && posOf(-5) !== posOf(-4), "负分各档不同");

/* ---------- 2) 页面渲染 ---------- */
const dom = new JSDOM(fs.readFileSync("index.html", "utf8"), {
  runScripts: "outside-only", pretendToBeVisual: true, url: "https://x.github.io/"
});
const w = dom.window;
["data/geo.js", "data/market.js", "data/macro.js", "data/events.js"].forEach(f => {
  try { w.eval(fs.readFileSync(f, "utf8")); }
  catch (e) { console.log("  加载失败 " + f + ": " + e.message); }
});
w.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {} });
w.IntersectionObserver = class { constructor() {} observe() {} disconnect() {} };
w.requestAnimationFrame = function (f) { return setTimeout(f, 0); };
w.eval(src);
w.document.dispatchEvent(new w.Event("DOMContentLoaded", { bubbles: true }));

setTimeout(function () {
  // 已删自选/持仓板块，不再断言 #sk / #dc（旧版遗留）
  const ids = ["snap", "hero", "act3", "m-indices", "m-senti", "m-cross", "m-advice",
               "t3", "lg", "hot", "wl", "vtrack", "mc", "evt-list", "evt-detail"];
  console.log("=== 渲染 " + ids.length + " 个模块 ===");
  let bad = 0;
  ids.forEach(function (id) {
    const el = w.document.getElementById(id);
    const len = el ? el.innerHTML.length : -1;
    if (len < 10) { console.log("  x #" + id + " 为空(" + len + ")"); bad++; }
  });
  ok(bad === 0, "全部模块渲染正常" + (bad ? "（" + bad + " 个为空）" : ""));

  const body = w.document.body.innerHTML;
  const advice = w.document.getElementById("m-advice").innerHTML;
  const snap = w.document.getElementById("snap").innerHTML;
  console.log("=== 关键断言 ===");
  ok(/color:var\(--up\)">\d+<\/b> 涨/.test(snap), "红涨绿跌");
  const scope = w.document.createElement("div");
  scope.innerHTML = w.document.querySelector(".wrap").innerHTML.replace(/<script[\s\S]*?<\/script>/g, "");
  ok(!/undefined|NaN/.test(scope.textContent), "无 undefined/NaN 泄漏");
  ok(advice.indexOf("市场温度分") >= 0, "仓位建议含温度分明细");
  ok(/数据时间/.test(body), "显示数据时间");
  ok(/盘中|盘前|盘后|已收盘|休市/.test(body), "市场状态可读");
  ok(advice.indexOf("32%") >= 0, "当前仓位显示 32%");
  ok(advice.indexOf("数据缺失，本次不计分") < 0, "无数据缺失提示（6 信号跑满）");
  ok(snap.indexOf("最新收盘（休市）") >= 0 || body.indexOf("最新收盘（休市）") >= 0, "休市不报已过时");
  ok(/noindex/.test(w.document.head.innerHTML), "noindex 已设置");

  console.log(fail ? "\nx " + fail + " 项断言失败" : "\nv 全部断言通过");
  process.exit(fail ? 1 : 0);
}, 900);
