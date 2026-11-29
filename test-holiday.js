/* 节假日测试：2000–2035 全扫，官方规则独立实现，双向比对（既查漏判也查误判）。
   跑法：node test-holiday.js */
var fs = require("fs");
var src = fs.readFileSync("assets/app.js", "utf8");
function grab(n) {
  var i = src.indexOf(n), d = 0, started = false;
  for (var k = i; k < src.length; k++) {
    if (src[k] === "{") { d++; started = true; }
    else if (src[k] === "}") { d--; if (started && d === 0) return src.slice(i, k + 1); }
  }
}
(function () {
  eval(grab("function nyHoliday"));
  eval(grab("function easter"));
  eval(grab("function isHalfDay"));
  this.nyHoliday = nyHoliday; this.isHalfDay = isHalfDay;
})();

/* ---- 独立的官方 NYSE 规则（与被测代码不同写法，避免同源错误） ---- */
function nthDow(y, m, dow, n) {
  var first = new Date(Date.UTC(y, m - 1, 1));
  return 1 + ((dow - first.getUTCDay() + 7) % 7) + (n - 1) * 7;
}
function lastMon(y, m) {
  var last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return last - ((new Date(Date.UTC(y, m - 1, last)).getUTCDay() + 6) % 7);
}
function easterIndep(y) {
  var a = y % 19, b = Math.floor(y / 100), c = y % 100;
  var d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  var g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  var i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  var m = Math.floor((a + 11 * h + 22 * l) / 451);
  return { m: Math.floor((h + l - 7 * m + 114) / 31), d: ((h + l - 7 * m + 114) % 31) + 1 };
}
function dayStr(y, m, d) { return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0"); }
function officialHolidays(y) {
  var set = {};
  function add(m, d) { set[dayStr(y, m, d)] = 1; }
  add(1, 1);
  if (new Date(Date.UTC(y, 0, 1)).getUTCDay() === 0) add(1, 2);
  add(1, nthDow(y, 1, 1, 3)); add(2, nthDow(y, 2, 1, 3));
  var e = easterIndep(y), gf = new Date(Date.UTC(y, e.m - 1, e.d));
  gf.setUTCDate(gf.getUTCDate() - 2);
  add(gf.getUTCMonth() + 1, gf.getUTCDate());
  add(5, lastMon(y, 5)); add(6, 19);
  if (new Date(Date.UTC(y, 5, 19)).getUTCDay() === 6) add(6, 18);
  if (new Date(Date.UTC(y, 5, 19)).getUTCDay() === 0) add(6, 20);
  add(7, 4);
  if (new Date(Date.UTC(y, 6, 4)).getUTCDay() === 6) add(7, 3);
  if (new Date(Date.UTC(y, 6, 4)).getUTCDay() === 0) add(7, 5);
  add(9, nthDow(y, 9, 1, 1)); add(11, nthDow(y, 11, 4, 4)); add(12, 25);
  if (new Date(Date.UTC(y, 11, 25)).getUTCDay() === 6) add(12, 24);
  if (new Date(Date.UTC(y, 11, 25)).getUTCDay() === 0) add(12, 26);
  if (new Date(Date.UTC(y + 1, 0, 1)).getUTCDay() === 6) add(12, 31);
  return set;
}

var miss = [], extra = [];
for (var y = 2000; y <= 2035; y++) {
  var off = officialHolidays(y);
  Object.keys(off).forEach(function (ds) {
    var p = ds.split("-").map(Number);
    if (!nyHoliday(p[0], p[1], p[2])) miss.push(ds + " 漏判");
  });
  for (var m = 1; m <= 12; m++) {
    var dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
    for (var d = 1; d <= dim; d++) {
      var dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
      if (dow === 0 || dow === 6) continue;
      if (nyHoliday(y, m, d) && !off[dayStr(y, m, d)]) extra.push(dayStr(y, m, d) + " 误判(" + nyHoliday(y, m, d) + ")");
    }
  }
}
console.log("2000–2035 全扫：漏判 " + miss.length + "，误判 " + extra.length);
if (miss.length) console.log("  漏判样本: " + miss.slice(0, 8).join(", "));
if (extra.length) console.log("  误判样本: " + extra.slice(0, 8).join(", "));

/* 已知边界回归（这些曾经判错） */
var boundary = [
  [2018, 3, 30, "耶稣受难日"], [2018, 3, 31, null],
  [2024, 3, 29, "耶稣受难日"], [2024, 4, 1, null],
  [2026, 4, 3, "耶稣受难日"],
  [2021, 12, 31, "元旦(观察日)"], [2027, 12, 31, "元旦(观察日)"],
  [2017, 1, 2, "元旦(观察日)"]
];
var bfail = 0;
boundary.forEach(function (b) {
  var got = nyHoliday(b[0], b[1], b[2]);
  if (got !== b[3]) { bfail++; console.log("  边界失败 " + dayStr(b[0], b[1], b[2]) + " got=" + got + " want=" + b[3]); }
});
console.log("边界回归 " + (boundary.length - bfail) + "/" + boundary.length + " 通过");

var total = miss.length + extra.length + bfail;
console.log(total ? "✗ 失败 " + total + " 项" : "✓ 2000–2035 全绿（零漏判、零误判、边界全对）");
process.exit(total ? 1 : 0);
