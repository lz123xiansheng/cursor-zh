@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
:: Cursor-ZH — Cursor IDE 全界面汉化安装脚本 (Windows)
:: License: CC BY-NC-SA 4.0

echo.
echo   ╔══════════════════════════════════╗
echo   ║   Cursor-ZH  全界面汉化工具       ║
echo   ╚══════════════════════════════════╝
echo.

:: 检测 Cursor 安装路径
set "CURSOR_BASE="
if exist "%USERPROFILE%\AppData\Local\Programs\cursor\resources\app" (
    set "CURSOR_BASE=%USERPROFILE%\AppData\Local\Programs\cursor\resources\app"
) else if exist "C:\Program Files\cursor\resources\app" (
    set "CURSOR_BASE=C:\Program Files\cursor\resources\app"
) else if exist "%LOCALAPPDATA%\Programs\Cursor\resources\app" (
    set "CURSOR_BASE=%LOCALAPPDATA%\Programs\Cursor\resources\app"
)

if "%CURSOR_BASE%"=="" (
    echo [ERR] 未找到 Cursor 安装目录
    echo 请手动设置 CURSOR_PATH 环境变量后重新运行
    pause
    exit /b 1
)

echo [INFO] Cursor 路径: %CURSOR_BASE%

set "WORKBENCH_DIR=%CURSOR_BASE%\out\vs\code\electron-sandbox\workbench"
set "WORKBENCH_HTML=%WORKBENCH_DIR%\workbench.html"
set "PRODUCT_JSON=%CURSOR_BASE%\product.json"

if not exist "%WORKBENCH_HTML%" (
    echo [ERR] 未找到 workbench.html
    pause
    exit /b 1
)

:: 关闭 Cursor
taskkill /f /im Cursor.exe >nul 2>&1
echo [INFO] 已关闭 Cursor

:: 备份
if not exist "%WORKBENCH_HTML%.bak" (
    copy "%WORKBENCH_HTML%" "%WORKBENCH_HTML%.bak" >nul
    echo [OK] 已备份 workbench.html
)
if not exist "%PRODUCT_JSON%.bak" (
    copy "%PRODUCT_JSON%" "%PRODUCT_JSON%.bak" >nul
    echo [OK] 已备份 product.json
)

:: 复制翻译脚本
copy "%~dp0cursor_hanhua.js" "%WORKBENCH_DIR%\cursor_hanhua.js" >nul
echo [OK] 已安装 cursor_hanhua.js

:: 注入 script 标签
findstr /c:"cursor_hanhua.js" "%WORKBENCH_HTML%" >nul
if errorlevel 1 (
    powershell -Command "(Get-Content '%WORKBENCH_HTML%') -replace '</body>', '</body>`r`n`r`n	<!-- CURSOR_HANHUA_INJECTION -->`r`n	<script src=`\"./cursor_hanhua.js`\"></script>`r`n' | Set-Content '%WORKBENCH_HTML%'"
    echo [OK] 已注入脚本引用
) else (
    echo [INFO] 脚本引用已存在，跳过
)

:: 更新校验值 (使用 PowerShell)
powershell -Command "
    Write-Host '[INFO] 更新 product.json 校验值...'
    Add-Type -AssemblyName System.Security.Cryptography
    \$bytes = [System.IO.File]::ReadAllBytes('%WORKBENCH_HTML%')
    \$sha = [System.Security.Cryptography.SHA256]::Create()
    \$hash = [Convert]::ToBase64String(\$sha.ComputeHash(\$bytes)).TrimEnd('=')
    \$json = Get-Content '%PRODUCT_JSON%' -Raw | ConvertFrom-Json
    \$json.checksums.'vs/code/electron-sandbox/workbench/workbench.html' = \$hash
    \$json | ConvertTo-Json -Depth 10 | Set-Content '%PRODUCT_JSON%'
    Write-Host '[OK] 已更新校验值'
"

echo.
echo [OK] Cursor-ZH 汉化安装完成！
echo 重新启动 Cursor 即可看到中文界面。
echo.
pause
