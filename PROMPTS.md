# Gemini 產圖 prompt

先產「主視覺」，選定後每張圖都附上它當參考，畫風才會一致。
道具用純洋紅色背景，方便去背。去背後存成 WebP，放進 `art/`，檔名用代號（看 `art/` 裡的檔名），例如 `apple.webp`，蓋掉原本的檔案就會換圖。

## 1. 主視覺
```
Create an original cozy life-simulation game key art. A small island village in the sea where all residents are chubby, round cats standing on two legs. A cat family of four (father, mother, two kittens) stands in front of a cottage with a cat-ear-shaped roof. Around them: a vegetable garden, a fishing pier, fish-shaped lanterns, paw-print stepping stones, round fluffy trees. Style: soft 3D clay-like render, matte texture, rounded shapes, pastel palette of cream, peach, mint and sky blue, warm morning sunlight, gentle shadows. Original character designs. No text, no logo, no watermark. Aspect ratio 16:9.
```

## 2. 單一道具（可直接換進遊戲）
把 `[ ]` 換成想要的東西，一次產一個。
```
Using the attached image as the style reference, create one game item icon: [a red apple with a small stem]. Single object, centered, filling 85% of the frame, front view, soft light from the upper left. Plain solid magenta background (#FF00FF), no cast shadow, no text. Aspect ratio 1:1.
```

道具全部都換好了。想新增道具時再用這段。

## 3. 建築
燈塔、熱氣球、房子和樹都已經換成你產的圖，不用再產。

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

以上都做好了，另外還有條紋睡衣、聖誕毛衣、廚師服、金魚浴衣。

## 5. 走路動畫
已經有走路圖：圍裙（側面、正面、背面）、吊帶褲、雨衣、背心（側面）。想讓其他衣服或方向也有，**附上那套衣服的三視圖**，用這段：
```
Use the attached character sheet as the exact reference. Create a walk cycle sprite sheet of the same cat in the same clothes, walking to the left, side view: 4 columns x 2 rows, 8 frames, same scale, same head position and same ground line in every frame, arms and legs swinging, tail swaying. Large open round eyes, no glasses. Keep the outfit, colors and line style identical. Plain solid magenta background (#FF00FF), no cast shadow, no text, no grid lines. Aspect ratio 2:1.
```
