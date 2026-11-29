#!/bin/sh
# D2：内容字段裸拼 HTML 的机器闸门。
# 只盯 AI 每天改写的正文字段；数字(.length/.pct 等)与可信内部内容不计。
# 用法：sh scripts/lint-sinks.sh   （退出码 1 = 发现裸拼）
cd "$(dirname "$0")/.." || exit 1
FILE=assets/app.js
# 形如 ' + x.a + ' / ' + r.v + '：字段直接夹在两个字符串字面量之间且未过 esc/richText
HITS=$(grep -nE "'\s*\+\s*(x|e|r)\.(a|b|c|v|w|t|title|now|buy|sell|stop|warn|meaning|impact|reason)\s*\+\s*'" "$FILE" \
  | grep -v "esc(\|richText(")
# 另一个方向：字段在右、字符串在左，如 + x.buy + '</p>'
HITS2=$(grep -nE "\+\s*(x|e|r)\.(a|b|c|v|w|t|title|now|buy|sell|stop|warn|meaning|impact|reason)\s*\+\s*'" "$FILE" \
  | grep -v "esc(\|richText(\|fmt(\|pct(\|cls(")

if [ -n "$HITS" ] || [ -n "$HITS2" ]; then
  echo "✗ 发现未转义的内容字段拼接："
  [ -n "$HITS" ] && echo "$HITS"
  [ -n "$HITS2" ] && echo "$HITS2"
  exit 1
fi
echo "✓ 无内容字段裸拼（esc/richText 闸门通过）"
exit 0
