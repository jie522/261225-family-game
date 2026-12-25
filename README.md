# 喵喵島

全家人用各自的手機，一起在貓咪小島上釣魚、種菜、佈置自己的房間、互相拜訪、比小遊戲的網頁遊戲。
不用安裝，也不用註冊帳號，輸入同一組「小島密碼」就能一起玩。

## 讓全家連線（第一次設定）

### 1. 建立 Firebase 資料庫
1. 到 https://console.firebase.google.com 用 Google 帳號登入，新增一個專案。不需要開啟 Analytics。
2. 在左側選單找到 **Realtime Database**，按「建立資料庫」。地區選離家近的，規則選「鎖定模式」。
3. 打開「規則」分頁，把內容全部換成本專案 `database.rules.json` 的內容，按「發布」。
4. 到「專案設定 → 一般 → 你的應用程式」，新增一個**網頁應用程式**，會看到一段 `firebaseConfig`。

### 2. 填進 `config.js`
把 `firebase: null` 換成那段設定，一定要有 `databaseURL`：
```js
firebase: {
  apiKey: "...",
  databaseURL: "https://你的專案.firebasedatabase.app",
  projectId: "..."
},
```
Firebase 的網頁設定本來就會公開在網頁裡，放在公開的 repo 沒有問題。**小島密碼不要寫進任何檔案。**

### 3. 開啟網站
GitHub 專案的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main` 和 `/ (root)`，按 Save。
幾分鐘後網址會是 `https://jie522.github.io/261225-family-game/`。

### 4. 全家上島
第一個人輸入新密碼，按「建立新的小島」。其他人打開同一個網址，輸入同樣的密碼。

## 節日
跨年（12/25～1/3）和過年（初一前 10 天～元宵）會自動開始，倒數看的是手機的時間。
想先看看那天的樣子，在網址後面加上時間，例如 `?day=2027-02-05T23:59:40`。只有自己看得到，但花掉和拿到的東西是真的。

## 安全
- 知道密碼的人就能進島，也能改島上的資料。請用不好猜的密碼，只告訴家人。
- 貓咪名字建議用暱稱，不要用本名。

## 換成自己的圖
圖片去背後存成 `代號.webp`，蓋掉 `art/` 裡同名的檔案就好。產圖 prompt 和代號在 `PROMPTS.md`。

## 檔案
| 檔案 | 用途 |
|---|---|
| `index.html` | 遊戲本體 |
| `config.js` | Firebase 設定、自訂圖片和角色 |
| `art/` | 所有圖片：Gemini 產的圖，以及由它們衍生的毛色、衣服和道具 |
| `net.js` | 小島密碼和多人連線 |
| `database.rules.json` | Firebase 資料庫規則 |
| `vendor/` | Firebase 12.0.0 程式庫（Apache-2.0） |

在自己電腦上試：在這個資料夾執行 `python3 -m http.server`，再打開 http://localhost:8000 。
