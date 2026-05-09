#!/usr/bin/env bash
# Cursor-ZH — Cursor IDE 全界面汉化安装脚本
# 支持 macOS / Linux
# License: CC BY-NC-SA 4.0

set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

log_info()  { echo -e "${CYAN}[INFO]${NC} $*"; }
log_ok()    { echo -e "${GREEN}[OK]${NC} $*"; }
log_warn()  { echo -e "${YELLOW}[WARN]${NC} $*"; }
log_err()   { echo -e "${RED}[ERR]${NC} $*"; }

# ============================================================
# 检测 Cursor 安装路径
# ============================================================
detect_cursor_path() {
    local path=""

    if [[ "$(uname)" == "Darwin" ]]; then
        # macOS
        path="/Applications/Cursor.app/Contents/Resources/app"
    elif [[ "$(uname)" == "Linux" ]]; then
        # Linux — 常见安装路径
        if [[ -d "$HOME/.local/share/cursor" ]]; then
            path="$HOME/.local/share/cursor"
        elif [[ -d "/usr/share/cursor" ]]; then
            path="/usr/share/cursor"
        elif [[ -d "/opt/cursor" ]]; then
            path="/opt/cursor"
        fi
    fi

    if [[ -z "$path" ]] || [[ ! -d "$path" ]]; then
        log_err "未找到 Cursor 安装目录，请手动指定"
        log_err "用法: CURSOR_PATH=/path/to/cursor $0"
        exit 1
    fi

    echo "$path"
}

# ============================================================
# 计算 SHA256 (适配 macOS 和 Linux)
# ============================================================
calc_sha256() {
    local file="$1"
    if command -v shasum &>/dev/null; then
        shasum -a 256 "$file" | cut -d' ' -f1 | xxd -r -p | base64 | tr -d '='
    else
        sha256sum "$file" | cut -d' ' -f1 | xxd -r -p | base64 | tr -d '='
    fi
}

# ============================================================
# 主流程
# ============================================================
main() {
    echo ""
    echo "  ╔══════════════════════════════════╗"
    echo "  ║   Cursor-ZH  🀄  全界面汉化工具   ║"
    echo "  ╚══════════════════════════════════╝"
    echo ""

    # 1. 检测 Cursor 路径
    local cursor_base="${CURSOR_PATH:-$(detect_cursor_path)}"
    log_info "Cursor 安装路径: ${cursor_base}"

    local workbench_dir="${cursor_base}/out/vs/code/electron-sandbox/workbench"
    local workbench_html="${workbench_dir}/workbench.html"
    local product_json="${cursor_base}/product.json"

    if [[ ! -f "${workbench_html}" ]]; then
        log_err "未找到 workbench.html: ${workbench_html}"
        log_err "请确认 Cursor 已正确安装"
        exit 1
    fi

    # 2. 关闭 Cursor
    if pgrep -x Cursor &>/dev/null; then
        log_warn "检测到 Cursor 正在运行，正在关闭..."
        pkill -x Cursor 2>/dev/null || true
        sleep 2
    fi

    # 3. 备份
    local script_dir="$(cd "$(dirname "$0")" && pwd)"
    local js_source="${script_dir}/cursor_hanhua.js"

    if [[ ! -f "${js_source}" ]]; then
        # 如果同目录没有，尝试从当前工作目录查找
        js_source="$(pwd)/cursor_hanhua.js"
    fi

    if [[ ! -f "${js_source}" ]]; then
        log_err "未找到 cursor_hanhua.js，请确保该文件与本脚本在同一目录"
        exit 1
    fi

    # 备份 workbench.html
    if [[ ! -f "${workbench_html}.bak" ]]; then
        cp "${workbench_html}" "${workbench_html}.bak"
        log_ok "已备份 workbench.html -> workbench.html.bak"
    else
        log_info "workbench.html 备份已存在，跳过"
    fi

    # 备份 product.json
    if [[ ! -f "${product_json}.bak" ]]; then
        cp "${product_json}" "${product_json}.bak"
        log_ok "已备份 product.json -> product.json.bak"
    else
        log_info "product.json 备份已存在，跳过"
    fi

    # 4. 复制翻译脚本
    cp "${js_source}" "${workbench_dir}/cursor_hanhua.js"
    log_ok "已安装 cursor_hanhua.js"

    # 5. 注入 script 标签到 workbench.html
    if grep -q "cursor_hanhua.js" "${workbench_html}"; then
        log_info "workbench.html 已包含注入标记，跳过注入"
    else
        # 在 </body> 之后、<!-- Startup 之前注入
        if [[ "$(uname)" == "Darwin" ]]; then
            sed -i '' 's|</body>|</body>\
\
	<!-- CURSOR_HANHUA_INJECTION -->\
	<script src="./cursor_hanhua.js"></script>\
|' "${workbench_html}"
        else
            sed -i 's|</body>|</body>\n\n\t<!-- CURSOR_HANHUA_INJECTION -->\n\t<script src="./cursor_hanhua.js"></script>\n|' "${workbench_html}"
        fi
        log_ok "已在 workbench.html 中注入脚本引用"
    fi

    # 6. 更新 product.json 校验值
    local new_hash
    new_hash=$(calc_sha256 "${workbench_html}")

    local checksum_key="vs/code/electron-sandbox/workbench/workbench.html"

    if command -v python3 &>/dev/null; then
        python3 -c "
import json, re

with open('${product_json}', 'r') as f:
    content = f.read()

key = '${checksum_key}'
pattern = re.compile(r'(\"' + re.escape(key) + r'\"\s*:\s*\")([^\"]*?)(\")')
match = pattern.search(content)
if match:
    new_content = content[:match.start(2)] + '${new_hash}' + content[match.end(2):]
    with open('${product_json}', 'w') as f:
        f.write(new_content)
    print('checksum updated')
else:
    # Fallback: try JSON approach
    data = json.loads(content)
    if 'checksums' in data:
        data['checksums'][key] = '${new_hash}'
        with open('${product_json}', 'w') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print('checksum updated (JSON)')
    else:
        print('ERROR: checksums key not found')
"
        log_ok "已更新 product.json SHA256 校验值"
    else
        log_warn "未找到 python3，跳过校验值更新（Cursor 可能报 corrupt 警告）"
    fi

    # 7. 完成
    echo ""
    log_ok "🎉 Cursor-ZH 汉化安装完成！"
    echo ""
    log_info "现在可以重新启动 Cursor，界面将显示为中文"
    echo ""
    echo "  恢复英文: 运行 restore.sh 或手动还原备份文件"
    echo "  更新后重装: Cursor 更新后会覆盖文件，重新运行本脚本即可"
    echo ""
}

main "$@"
