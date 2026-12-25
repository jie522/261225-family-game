# Gemini 產圖 prompt

先產「主視覺」，選定後每張圖都附上它當參考，畫風才會一致。
道具用純洋紅色背景，方便去背。去背後存成 WebP，放進 `art/`，檔名用下表的代號，例如 `apple.webp`，蓋掉原本的檔案就會換圖。

## 1. 主視覺
```
Create an original cozy life-simulation game key art. A small island village in the sea where all residents are chubby, round cats standing on two legs. A cat family of four (father, mother, two kittens) stands in front of a cottage with a cat-ear-shaped roof. Around them: a vegetable garden, a fishing pier, fish-shaped lanterns, paw-print stepping stones, round fluffy trees. Style: soft 3D clay-like render, matte texture, rounded shapes, pastel palette of cream, peach, mint and sky blue, warm morning sunlight, gentle shadows. Original character designs. No text, no logo, no watermark. Aspect ratio 16:9.
```

## 2. 單一道具（可直接換進遊戲）
把 `[ ]` 換成下表的英文，一次產一個。這些目前是程式畫的圖，換成 Gemini 的圖會更一致。
```
Using the attached image as the style reference, create one game item icon: [a red apple with a small stem]. Single object, centered, filling 85% of the frame, front view, soft light from the upper left. Plain solid magenta background (#FF00FF), no cast shadow, no text. Aspect ratio 1:1.
```

| 代號 | 道具 | 填入 |
|---|---|---|
| `apple` | 蘋果 | a red apple with a small stem |
| `peach` | 桃子 | a pink peach with one leaf |
| `puffer` | 河豚 | a round yellow pufferfish facing left |
| `octopus` | 章魚 | a cute pink octopus |
| `boot` | 舊靴子 | an old brown boot |
| `tomato` | 番茄 | a ripe tomato |
| `pumpkin` | 南瓜 | a round orange pumpkin |
| `s_radish` | 紅蘿蔔種子 | a paper seed packet with a carrot picture |
| `s_tomato` | 番茄種子 | a paper seed packet with a tomato picture |
| `s_pumpkin` | 南瓜種子 | a paper seed packet with a pumpkin picture |
| `d_flower` | 花圃 | a wooden planter box with three flowers |
| `d_bench` | 木長椅 | a small wooden garden bench |
| `d_snow` | 喵雪人 | a cat-shaped snowman with a red scarf |
| `d_flag` | 鯉魚旗 | a pole with two carp streamers |
| `d_tower` | 貓跳台 | a wooden cat tower with a hanging ball |

## 3. 建築（可直接換進遊戲）
```
Using the attached image as the style reference, create one game building asset: [填下面]. Three-quarter view from slightly above, entire object visible, centered. Plain solid magenta background (#FF00FF), no ground, no smoke, no cast shadow, no characters, no text. Aspect ratio 1:1.
```
- `lighthouse` 燈塔：`a red and white striped lighthouse with a cat-ear roof`
- `balloon` 熱氣球：`a hot air balloon with a cat paw print and a wicker basket`

其他建築和樹已經從你的場景圖取出來用了。

## 4. 全新的服裝造型
遊戲裡的貓都是用「圍裙爸爸」三視圖做的，毛色、衣服、眼睛、配件和表情可以自由搭配。
想要圍裙以外的服裝，**附上圍裙爸爸的三視圖**，用這段：
```
Use the attached character sheet as the exact template. Keep the same cat, the same pose, body proportions, head size, position of every view on the canvas, line style and lighting. Remove the glasses and give it large open round eyes. Replace only the clothes with: [填下面]. Three full-body views in the same order: front, left side, back. Plain solid magenta background (#FF00FF), no cast shadow, no text. Aspect ratio 16:9.
```
- `a floral summer dress with a white collar`
- `blue denim overalls over a striped shirt`
- `a yellow raincoat and red rain boots`
- `a knitted vest over a white shirt`
- `a sailor-style school uniform`

## 5. 真正的走路動畫（選用）
現在的走路是把頭、身體、腳分開移動做出來的。想要逐格手繪動畫，附上三視圖，用這段：
```
Use the attached character sheet as the exact reference. Create a walk cycle sprite sheet of the same cat walking to the left: 4 columns x 2 rows, 8 evenly spaced frames, same scale and same ground line in every frame, arms and legs swinging, tail swaying. Keep the outfit, colors and line style identical. Plain solid magenta background (#FF00FF), no cast shadow, no text, no grid lines. Aspect ratio 2:1.
```
每一格的大小和長相常會不一致，可能要多抽幾次。
