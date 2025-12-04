import http.server
import socketserver
import webbrowser
import os

# 设置端口
PORT = 8000

# 切换到当前目录
os.chdir(os.path.dirname(os.path.abspath(__file__)))

# 创建服务器
Handler = http.server.SimpleHTTPRequestHandler
httpd = socketserver.TCPServer(("", PORT), Handler)

print(f"服务器启动在 http://localhost:{PORT}")

# 自动打开浏览器
webbrowser.open(f"http://localhost:{PORT}/complete_app.html")

# 启动服务器
try:
    httpd.serve_forever()
except KeyboardInterrupt:
    print("服务器已停止")
    httpd.server_close()