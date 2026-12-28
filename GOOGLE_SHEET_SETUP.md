# Google Sheet 題庫與即時排名串接指南

本遊戲已內建「學生登入（班級／姓名／方言別）」、「教師密碼保護題庫管理」以及「Google Sheet 同步與即時排名」。

## 教師密碼設定
- 教師密碼不開放於遊戲介面更改或儲存，也不會在畫面顯示提示。
- 如需修改教師密碼，請直接編輯 [js/sheet_sync.js](js/sheet_sync.js) 的 `TEACHER_PW` 與 [tools/google_apps_script.gs](tools/google_apps_script.gs) 的 `DEFAULT_TEACHER_PASSWORD`（兩處保持一致）。

---

## 串接 Google Sheet 步驟（約 3 分鐘）

1. **建立 Google 試算表**
   - 前往 [Google Sheets](https://sheets.google.com) 新增一份試算表（例如命名為 `qavay 排灣語題庫與成績`）。

2. **貼上 Apps Script 程式碼**
   - 點選試算表上方選單 **「擴充功能」→「Apps Script」**。
   - 刪除編輯器內預設內容，將專案中的 [tools/google_apps_script.gs](tools/google_apps_script.gs) 完整複製貼上，按 **Ctrl+S / Cmd+S** 儲存。

3. **部署為網頁應用程式**
   - 點右上角 **「部署」→「新增部署作業」**。
   - 類型選擇 **「網頁應用程式（Web app）」**：
     - **執行身分**：`我`（您的 Google 帳號）
     - **誰可以存取**：`所有人`（讓學生在 GitHub Pages 上可直接讀取題庫與上傳成績）
   - 按 **「部署」** 並完成 Google 授權，複製產生的 **`https://script.google.com/macros/s/.../exec`** 網址。

4. **填入遊戲設定**
   - 打開遊戲首頁左下角 **「🔐 教師管理」** → 輸入密碼 `qavay2026`。
   - 將剛才複製的網址貼入 **「Google Apps Script 網頁應用程式網址」**，即可：
     - 依 **「南排灣／北排灣／東排灣／中排灣」** 置換、匯入與儲存題庫至試算表的 `題庫` 分頁。
     - 學生過關時自動上傳成績至試算表的 `成績` 分頁，並即時顯示該方言別的排名與前 5 名排行榜！
