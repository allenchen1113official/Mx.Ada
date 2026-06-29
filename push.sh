#!/usr/bin/env bash
# push.sh — 一鍵把本資料夾推送到 GitHub (macOS / Linux)
# 用法：在本資料夾內執行  bash push.sh  或先 chmod +x push.sh 再 ./push.sh
set -e

REMOTE="https://github.com/allenchen1113official/Mx.Ada.git"
BRANCH="main"
MSG="${1:-Update Mx.ada design system + architecture doc}"

# 移動到腳本所在資料夾
cd "$(dirname "$0")"

# 1. 確認已安裝 git
if ! command -v git >/dev/null 2>&1; then
  echo "❌ 找不到 git，請先安裝：https://git-scm.com/downloads"
  exit 1
fi

# 2. 初始化 repo（若尚未初始化）
if [ ! -d .git ]; then
  echo "▶ 初始化 git repo…"
  git init
fi

# 3. 設定 / 更新 remote
if git remote | grep -q "^origin$"; then
  git remote set-url origin "$REMOTE"
else
  git remote add origin "$REMOTE"
fi

# 4. 加入、commit
git add -A
if git diff --cached --quiet; then
  echo "ℹ 沒有變更需要 commit。"
else
  git commit -m "$MSG"
fi

# 5. 設定分支並推送
git branch -M "$BRANCH"
echo "▶ 推送到 $REMOTE ($BRANCH)…"
if ! git push -u origin "$BRANCH"; then
  echo ""
  echo "⚠ push 被拒，遠端可能已有內容。可選擇："
  echo "   A) 合併遠端：  git pull origin $BRANCH --allow-unrelated-histories  然後再執行本腳本"
  echo "   B) 強制覆蓋遠端（會清掉遠端現有內容）：  git push -f origin $BRANCH"
  exit 1
fi

echo "✅ 完成！https://github.com/allenchen1113official/Mx.Ada"
