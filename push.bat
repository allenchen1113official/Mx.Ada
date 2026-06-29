@echo off
REM push.bat — 一鍵把本資料夾推送到 GitHub (Windows)
REM 用法：在本資料夾內雙擊 push.bat，或在命令列執行  push.bat "你的 commit 訊息"
setlocal

set "REMOTE=https://github.com/allenchen1113official/Mx.Ada.git"
set "BRANCH=main"
set "MSG=%~1"
if "%MSG%"=="" set "MSG=Update Mx.ada design system + architecture doc"

cd /d "%~dp0"

where git >nul 2>nul
if errorlevel 1 (
  echo [X] 找不到 git，請先安裝：https://git-scm.com/downloads
  pause
  exit /b 1
)

if not exist ".git" (
  echo ^> 初始化 git repo...
  git init
)

git remote | findstr /x "origin" >nul
if errorlevel 1 (
  git remote add origin "%REMOTE%"
) else (
  git remote set-url origin "%REMOTE%"
)

git add -A
git diff --cached --quiet
if errorlevel 1 (
  git commit -m "%MSG%"
) else (
  echo [i] 沒有變更需要 commit.
)

git branch -M %BRANCH%
echo ^> 推送到 %REMOTE% (%BRANCH%)...
git push -u origin %BRANCH%
if errorlevel 1 (
  echo.
  echo [!] push 被拒，遠端可能已有內容。可選擇：
  echo     A^) 合併遠端：  git pull origin %BRANCH% --allow-unrelated-histories  然後再執行本腳本
  echo     B^) 強制覆蓋遠端（會清掉遠端現有內容）：  git push -f origin %BRANCH%
  pause
  exit /b 1
)

echo [OK] 完成！https://github.com/allenchen1113official/Mx.Ada
pause
