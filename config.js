// 喵喵島設定檔。設定方法請看 README.md。
window.MEOW = {
  // 貼上 Firebase 的設定。留 null 就是單機模式。
  // 例：{ apiKey: "...", databaseURL: "https://xxx.firebasedatabase.app", projectId: "..." }
  firebase: null,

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
