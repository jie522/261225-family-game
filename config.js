// 喵喵島設定檔。設定方法請看 README.md。
window.MEOW = {
  // Firebase 的網頁設定（可以公開）。改成 null 就是單機模式。小島密碼不要寫在這裡。
  firebase: {
    apiKey: "AIzaSyBUlAATRpKNTozS7cIXMXseJFUM_ar3da4",
    authDomain: "family-game-bb84b.firebaseapp.com",
    databaseURL: "https://family-game-bb84b-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "family-game-bb84b",
    appId: "1:718794776360:web:f1c6ec22f3fd8181c8fa1d"
  },

  // 開場背景
  cover: "art/village.webp",

  // 圖片都在 art/，檔名就是代號（代號列在 PROMPTS.md）。
  // 換圖最簡單的方法是用同樣檔名蓋掉。要用別的檔名才需要寫在這裡，例：apple: "art/my-apple.png"
  art: {},

  // 排在最前面的家人造型。數字是第幾個選項，從 0 開始：fur 毛色、cloth 衣服、eye 眼睛、acc 配件。
  // 順序不要更動，新的加在最後。
  skins: [
    { name: "圍裙爸爸", look: { fur: 0, cloth: 3, eye: 2, acc: 2 } }
  ]
};
