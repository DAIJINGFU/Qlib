# Qlib 项目

## 本地运行

1. **启动后端（默认 8100 端口）**

   ```powershell
   cd backend
   C:/Users/DJF/AppData/Local/Programs/Python/Python313/python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8100
   ```

   - 如需自定义前端地址，可通过环境变量 `FRONTEND_ORIGINS` 追加 CORS 白名单，多个地址以逗号分隔。

2. **启动前端（默认 5300 端口）**
   ```powershell
   cd frontend
   copy .env.example .env  # 如已存在可跳过
   npm install
   npm run dev -- --host
   ```
   - 如果后端端口不是 8100，编辑 `.env` 中的 `VITE_API_BASE_URL` 使其指向新的 API 地址，例如 `http://localhost:9000/api`。

若与其他项目端口冲突，可在启动命令中修改 `--port`，同时更新 `.env` 与 `FRONTEND_ORIGINS` 即可保持联通。
