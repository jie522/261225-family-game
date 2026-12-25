# Gemini 產圖 prompt

先產「主視覺」，選定後每張圖都附上它當參考，畫風才會一致。
道具用純洋紅色背景，方便去背。去背後存成 PNG，放進 `art/`，再到 `config.js` 填檔名。

## 1. 主視覺
```
Create an original cozy life-simulation game key art. A small island village in the sea where all residents are chubby, round cats standing on two legs. A cat family of four (father, mother, two kittens) stands in front of a cottage with a cat-ear-shaped roof. Around them: a vegetable garden, a fishing pier, fish-shaped lanterns, paw-print stepping stones, round fluffy trees. Style: soft 3D clay-like render, matte texture, rounded shapes, pastel palette of cream, peach, mint and sky blue, warm morning sunlight, gentle shadows. Original character designs. No text, no logo, no watermark. Aspect ratio 16:9.
```

## 2. 單一道具（可直接換進遊戲）
把 `[ ]` 換成下表的英文，一次產一個。
```
Using the attached image as the style reference, create one game item icon: [a red apple with a small stem]. Single object, centered, filling 85% of the frame, front view, soft light from the upper left. Plain solid magenta background (#FF00FF), no cast shadow, no text. Aspect ratio 1:1.
```

| 代號 | 道具 | 填入 |
|---|---|---|
| `apple` | 蘋果 | a red apple with a small stem |
| `peach` | 桃子 | a pink peach with one leaf |
| `sardine` | 沙丁魚 | a small silver-blue sardine facing left |
| `bream` | 鯛魚（已換） | a coral-red sea bream facing left |
| `puffer` | 河豚 | a round yellow pufferfish facing left |
| `octopus` | 章魚 | a cute pink octopus |
| `koi` | 黃金錦鯉 | a shiny golden koi fish facing left |
| `boot` | 舊靴子 | an old brown boot |
| `radish` | 紅蘿蔔（已換） | an orange carrot with green leaves |
| `tomato` | 番茄 | a ripe tomato |
| `pumpkin` | 南瓜 | a round orange pumpkin |
| `s_radish` | 紅蘿蔔種子 | a paper seed packet with a carrot picture |
| `s_tomato` | 番茄種子 | a paper seed packet with a tomato picture |
| `s_pumpkin` | 南瓜種子 | a paper seed packet with a pumpkin picture |
| `d_flower` | 花圃 | a wooden planter box with three flowers |
| `d_lamp` | 小魚燈籠 | a wooden post with a hanging fish-shaped lantern |
| `d_bench` | 木長椅 | a small wooden garden bench |
| `d_chair` | 貓耳木椅（已換） | a wooden chair with a cat-ear backrest |
| `d_yarn` | 大毛線球（已換） | a big ball of peach and cream yarn |
| `d_snow` | 喵雪人 | a cat-shaped snowman with a red scarf |
| `d_flag` | 鯉魚旗 | a pole with two carp streamers |
| `d_tower` | 貓跳台 | a wooden cat tower with a hanging ball |

## 3. 建築和風景（可直接換進遊戲）
```
Using the attached image as the style reference, create one game building asset: [填下表]. Three-quarter view from slightly above, entire object visible, centered. Plain solid magenta background (#FF00FF), no ground, no smoke, no cast shadow, no characters, no text. Aspect ratio 1:1.
```

| 代號 | 用在哪 | 填入 |
|---|---|---|
| `shop` | 商店（已換） | a fish shop with a fish-shaped roof and a striped awning |
| `house` | 兩間房子 | a cozy cottage with an orange tiled roof with cat ears, half-timbered walls and a round-window door |
| `tree` | 果樹，不要畫水果 | a round fluffy green tree with a short trunk, no fruit |
| `fountain` | 噴水池 | a three-tier stone fountain surrounded by flower pots |
| `lighthouse` | 燈塔 | a red and white striped lighthouse with a cat-ear roof |
| `balloon` | 熱氣球 | a pink hot air balloon with a white cat paw print and a wicker basket |
| `board` | 島嶼計畫公告欄 | a wooden notice board with a small tiled roof and blank paper notes |

## 4. 家人角色（可直接加進遊戲）
每人一張，附上爸爸貓的圖，比例才會一樣。
```
Using the attached cat as the exact style and proportion reference, design a different cat for the same game: [填下面]. Character turnaround sheet with three full-body views in this order: front, left side, back. Same outfit and colors in every view, large head, short limbs, neutral standing pose, wide even spacing between views. Plain solid magenta background (#FF00FF), no cast shadow, no text. Aspect ratio 16:9.
```
- 媽媽：`calico mother cat, straw hat, floral dress, cheerful gardener`
- 哥哥：`grey tabby boy kitten, blue overalls, tiny backpack, adventurous`
- 妹妹：`white girl kitten, yellow raincoat, red boots, curious`
- 阿公：`elderly black-and-white cat, knitted vest, holding nothing, calm`
- 阿嬤：`elderly siamese cat, purple cardigan, small round glasses, warm smile`
