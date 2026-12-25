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

  // 道具、建築的圖。檔案放進 art/，代號列在 PROMPTS.md。沒寫的會用內建圖。
  art: {
    bream: "art/fish.webp",
    radish: "art/carrot.webp",
    d_chair: "art/chair.webp",
    d_yarn: "art/yarn.webp",
    shop: "art/shop.webp",
    rod: "art/rod.webp",
    can: "art/can.webp",
    coin: "art/coin.webp"
  },

  // 可選的特別角色。side 要面向左邊。順序不要更動，新角色加在最後。
  skins: [
    { name: "圍裙爸爸", front: "art/dad_front.webp", side: "art/dad_side.webp", back: "art/dad_back.webp" }
  ]
};
