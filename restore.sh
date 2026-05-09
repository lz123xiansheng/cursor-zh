#!/usr/bin/env bash
# Cursor-ZH — 恢复英文原版
set -euo pipefail

RED='\033[0;31m'; GREEN='\033[0;32m'; CYAN='\033[0;36m'; NC='\033[0m'
log_info() { echo -e "${CYAN}[INFO]${NC} $*"; }
log_ok()   { echo -e "${GREEN}[OK]${NC} $*"; }
log_err()  { echo -e "${RED}[ERR]${NC} $*"; }

CURSOR_BASE="${CURSOR_PATH:-/Applications/Cursor.app/Contents/Resources/app}"
WORKBENCH_DIR="${CURSOR_BASE}/out/vs/code/electron-sandbox/workbench"
WORKBENCH_HTML="${WORKBENCH_DIR}/workbench.html"
PRODUCT_JSON="${CURSOR_BASE}/product.json"

if pgrep -x Cursor &>/dev/null; then
    log_info "关闭 Cursor..."
    pkill -x Cursor 2>/dev/null || true
    sleep 2
fi

# 恢复 workbench.html
if [[ -f "${WORKBENCH_HTML}.bak" ]]; then
    cp "${WORKBENCH_HTML}.bak" "${WORKBENCH_HTML}"
    log_ok "已恢复 workbench.html"
else
    log_err "未找到 workbench.html.bak 备份文件"
fi

# 恢复 product.json
if [[ -f "${PRODUCT_JSON}.bak" ]]; then
    cp "${PRODUCT_JSON}.bak" "${PRODUCT_JSON}"
    log_ok "已恢复 product.json"
else
    log_err "未找到 product.json.bak 备份文件"
fi

# 删除翻译脚本
if [[ -f "${WORKBENCH_DIR}/cursor_hanhua.js" ]]; then
    rm "${WORKBENCH_DIR}/cursor_hanhua.js"
    log_ok "已删除 cursor_hanhua.js"
fi

log_ok "已恢复英文原版，重启 Cursor 生效"
