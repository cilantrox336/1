# 设置端口
$PORT = 8000

# 获取当前脚本所在目录
$SCRIPT_DIR = Split-Path -Parent $MyInvocation.MyCommand.Definition

# 切换到脚本所在目录
Set-Location $SCRIPT_DIR

# 启动Python HTTP服务器
Write-Host "正在启动服务器，端口: $PORT"
Write-Host "服务器地址: http://localhost:$PORT"
Write-Host "按 Ctrl+C 停止服务器"

# 尝试启动Python服务器
try {
    python -m http.server $PORT --bind 127.0.0.1
}
catch {
    Write-Host "启动服务器时出错: $_" -ForegroundColor Red
    Read-Host "按任意键退出"
}