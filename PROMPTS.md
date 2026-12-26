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

## 房間和家具
這 13 種家具和 4 種房間都換好了。想要新的家具或房間時，改掉裡面的東西再產，附上房子或貓跳台的圖當參考。

### 地上的家具（一張 9 個）
```
Using the attached image as the style reference, create a game item sheet with exactly 9 separate pieces of cat-themed furniture in a 3 x 3 grid, in this order. Row 1: a cozy single bed with a wooden cat-ear headboard and pink paw-print blanket seen from the foot end, a mint green sofa with cat ears and a small cushion, a small round wooden table with a cup of cocoa. Row 2: a wooden bookcase with cat ears full of books and small toys, a leafy potted plant in a terracotta pot with a paw print, a standing floor lamp with a cat-ear lampshade. Row 3: a small retro television with cat ears on a wooden cabinet, a mint blue fridge with cat ears and a cute face, an oval pink rug with a big paw print lying flat on the floor. Each one is seen straight from the front and slightly from above, soft light from the upper left, centered in its own cell with wide empty space around it. They must not touch each other. Plain solid magenta background (#FF00FF), no cast shadow, no text, no grid lines. Aspect ratio 1:1.
```

### 牆上的裝飾（一張 4 個）
```
Using the attached image as the style reference, create a game item sheet with exactly 4 separate wall decorations in a 2 x 2 grid, in this order. Row 1: a wooden window with open cream curtains and a sunny meadow outside, a framed painting of an orange fish. Row 2: a round orange cat-face wall clock with cat ears, a string of colorful pastel bunting flags. Each one is seen perfectly flat from the front, centered in its own cell with wide empty space around it. They must not touch each other. Plain solid magenta background (#FF00FF), no cast shadow, no text, no numbers, no grid lines. Aspect ratio 1:1.
```

### 空房間（一次一張）
把 `[ ]` 換掉可以產不同風格，例如 `mint green wallpaper with small leaves, light oak floor`、`pale pink wallpaper with white dots, cream wood floor`、`night blue wallpaper with golden stars, warm brown wood floor`。
```
Using the attached image as the style reference, create the background of an empty cozy room for a game: [cream striped wallpaper, honey-colored wood floor]. Seen straight from the front and slightly from above. The back wall fills exactly the top 28 percent of the picture, ending in a white baseboard that is one perfectly straight horizontal line. The wooden floor fills everything below it, down to the bottom edge, with horizontal planks. No side walls, no ceiling, no perspective lines. Completely empty: no furniture, no window, no door, no rug, no characters. Soft even light. No text. Aspect ratio 3:4.
```

## 節日擺飾（一張 9 個）
9 個都換好了。想要別的節日擺飾時，改掉裡面的東西再產，附上貓跳台或大毛線球的圖當參考。春聯上的字由程式寫，圖裡不要有字。
```
Using the attached image as the style reference, create a game item sheet with exactly 9 separate cat-themed Lunar New Year items in a 3 x 3 grid, in this order. Row 1: a pink gift box with a big yellow bow, a closed red envelope with a golden paw-print seal, a round red paper lantern hanging on a short wooden stand. Row 2: a small round kumquat tree full of orange fruit in a red pot, a white lucky cat statue with one raised paw and a golden bell, a cute red and gold lion-dance head with big eyes. Row 3: a red festival drum with a cream drumhead and golden studs on short wooden legs, a hanging string of red firecrackers on a wooden stand, a pair of blank vertical red paper strips with a blank red diamond paper between them. Each one is seen straight from the front, soft light from the upper left, centered in its own cell with wide empty space around it. They must not touch each other. Plain solid magenta background (#FF00FF), no cast shadow, absolutely no text or letters, no grid lines. Aspect ratio 1:1.
```

## 貝殼和昆蟲
11 張都換好了，不用再產。想重畫時再用這段。
```
Using the attached image as the style reference, create one sheet of 11 separate cozy game item icons in a clean grid, 4 columns by 3 rows, last cell empty. Order, left to right, top to bottom: pink scallop shell, orange starfish, cream spiral conch shell, pink coral branch on a small rock, open blue shell with a large pearl, white butterfly seen from above, yellow swallowtail butterfly seen from above, red ladybug seen from above, blue-green dragonfly seen from above, firefly with a glowing yellow tail, brown rhinoceros beetle seen from above. Same soft painted style, same brown outline and same upper-left light on every icon. Each icon centered in its cell with wide empty space around it. Plain solid magenta background (#FF00FF), no cast shadows, no text, no grid lines. Aspect ratio 4:3.
```

## 新島的景物（一張 9 個）
9 張都換好了，不用再產。想重畫時再用這段，附上村莊那張圖當參考。
```
Using the attached image as the style reference, create one sheet of 9 separate cozy island scenery sprites in a clean 3 by 3 grid. Row 1: a tall coconut palm tree with a slightly curved trunk and no coconuts, a cluster of three red mushrooms with cream spots, a short fallen mossy log seen from the side. Row 2: a round campfire with a ring of stones and crossed logs and warm flames, a small mossy stone garden lantern with a glowing window, a coral and cream striped beach parasol standing over a rolled beach mat. Row 3: a small cream canvas camping tent with coral trim and a fish-tail bow on top, a rounded grey boulder with moss, a wooden signpost with a blank board. Same soft painted style, same brown outline, same slightly-from-above view and same upper-left light on every sprite. Each one centered in its own cell with wide empty space around it, not touching each other. Plain solid magenta background (#FF00FF), no cast shadows, absolutely no text or letters, no grid lines. Aspect ratio 1:1.
```

## 料理和寶物（一張 10 個）
10 張都換好了，不用再產。想重畫時再用這段，附上村莊那張圖當參考。
```
Using the attached image as the style reference, create one sheet of 10 separate cozy game item icons in a clean grid, 4 columns by 3 rows, last two cells empty. Order, left to right, top to bottom: a brown coconut with an open white half, a whole grilled fish on a wooden skewer with a lemon wedge, a round apple pie with a lattice crust on a plate, a bowl of tomato soup with a basil leaf, two scoops of coconut ice cream in a coconut shell with a peach slice, a blue pot of seafood stew, a slice of pumpkin pie with cream, an old golden coin with a square hole and no writing, a spiral ammonite fossil in stone, a sparkling blue sapphire. Same soft painted style, same brown outline and same upper-left light on every icon. Each icon centered in its cell with wide empty space around it. Plain solid magenta background (#FF00FF), no cast shadows, no text, no grid lines. Aspect ratio 4:3.
```

## 遊樂園和豪華貓屋（一張 12 個）
遊戲裡已經換成用這段產的圖。想重畫時再用，附上村莊那張圖當參考。招牌上的字由程式寫，圖裡不要有字。
```
Using the attached image as the style reference, create one high-resolution sheet of exactly 12 separate cozy cat-themed amusement park game sprites in a clean grid, 4 columns by 3 rows, in this order.
Row 1: (1) a round ferris wheel rim with spokes, coral and cream, small light bulbs around the edge and a golden hub with a paw print, perfectly circular, seen exactly from the front, with no cabins and no stand; (2) a light blue A-shaped ferris wheel support stand on a wooden platform, with no wheel; (3) one small coral ferris wheel cabin with a cat-ear roof, a wide open empty window you can see through, and a paw print on the front, no character inside; (4) a carousel canopy roof only, coral and cream stripes, scalloped edge, light bulbs and a small flag on top, no poles.
Row 2: (5) an empty round carousel platform only, wooden floor and a coral rim with light bulbs, seen slightly from above; (6) a wooden pirate swing ship with a sleepy orange cat face at the left end and a curled cat tail at the right end, empty, no mast and no frame; (7) a tall wooden A-shaped swing frame with a golden paw medallion at the top, no ship; (8) one small red roller coaster car with a cat face at the front, seen from the side facing right, open top, empty.
Row 3: (9) a wooden fairground game booth with a blue and cream striped awning, an empty dark interior and a blank cream sign on top; (10) a pink snack cart with two wheels, a striped awning, cotton candy and popcorn on the counter and a blank sign; (11) a wide entrance arch with red and cream candy-striped posts, a blank blue curved sign with cat ears and light bulbs, open and see-through in the middle; (12) a large luxurious two-storey cat mansion with orange roof tiles, two cat ears on the roof, a round tower, a wooden porch, flower boxes and a red front door.
Same soft hand-painted style, same brown outline, same warm colors and same upper-left light on every sprite. Each one is complete, centered in its own cell with wide empty space around it, not touching each other and not cropped. Every opening and gap shows the background color. Plain solid magenta background (#FF00FF), no cast shadows, no characters, absolutely no text or letters, no grid lines. Aspect ratio 4:3, highest resolution.
```

## 寵物、花、星星和服裝（一張 24 個）
遊戲裡已經換成用這段產的圖。想重畫時再用，附上村莊那張圖當參考。其他花色、花苞、流星、小窩、側面披風和披風的顏色由這張衍生；頭飾、蝴蝶翅膀、龍翅膀、望遠鏡、旗子和星空地毯在下一段。
```
Using the attached image as the style reference, create one high-resolution sheet of exactly 24 separate cozy cat-island game sprites in a clean grid, 6 columns by 4 rows, in this order.
Row 1, six baby animals standing still, each seen from the side and facing right: (1) a cream and orange shiba puppy with a red collar and a curled tail; (2) a white bunny with upright ears and a round tail; (3) a round yellow chick; (4) a white duckling with a small teal scarf; (5) a brown hedgehog carrying a tiny red apple on its back; (6) a pink piglet with a small blue bow on one ear.
Row 2: the same six animals in the same order, same size, same colors, still facing right, now in the middle of a walking step with the legs apart; the bunny is in mid hop.
Row 3: the same six animals in the same order, same size, same colors, still facing right, now lying down asleep with closed eyes.
Row 4: (19) one white tulip with a green stem and two leaves; (20) a standing wooden lamp with a big glowing smiling star on top; (21) a crescent moon shaped rocking chair with a purple cushion; (22) one single white feathered angel wing, the right wing, attached side on the left and spread out to the right; (23) a red hero cape seen flat from behind, narrow at the top and wide at the bottom, gold trim and a golden paw print, no character; (24) a small cottage with a green cat-ear roof, a round paw print sign, an open door and flower boxes.
Same soft hand-painted style, same brown outline, same warm colors and same upper-left light on every sprite. The animals are cute with big heads and short legs. Each sprite is complete, centered in its own cell with wide empty space around it, not touching each other and not cropped. Plain solid magenta background (#FF00FF), no cast shadows, no cats, no people, absolutely no text or letters, no grid lines. Aspect ratio 3:2, highest resolution.
```
代號：`pt_dog0`～`pt_pig2`（0 站、1 走、2 睡）、`fl_*`、`d_star`、`h_moon`、`lx_wing1`、`lx_cape1`、`g_pets`。

## 博物館、寶藏、頭飾和翅膀（一張 24 個）
遊戲裡已經換成用這段產的圖。想重畫時再用，附上村莊那張圖當參考。
```
Using the attached image as the style reference, create one high-resolution sheet of exactly 24 separate cozy cat-island game sprites in a clean grid, 6 columns by 4 rows, in this order.
Row 1: (1) a small cream stone museum building seen from the front, four columns, a blue roof with two cat ears, a round golden paw print sign, a wooden double door and steps; (2) a closed wooden treasure chest with gold bands and a paw print lock; (3) the same treasure chest wide open, full of gold coins and gems; (4) an unrolled old treasure map with a dotted path and a red X; (5) a golden sitting cat statue on a stone base; (6) a wooden framed aquarium with cat ears on top, three small fish, green water plants and coral.
Row 2: (7) a small pile of three snowballs; (8) one single round snowball; (9) a coral red music note; (10) a blue and gold telescope on a wooden tripod, pointing up to the right; (11) a black and white checkered race flag on a cream pole; (12) a golden trophy cup with cat ear handles.
Row 3, headwear seen from the front, with no head and no character: (13) a golden headband with a blue gem and two small white wings; (14) a purple wizard hat with gold stars; (15) a small golden princess tiara with a pink heart gem; (16) a navy blue pirate captain hat with gold trim and a cute cat skull; (17) a thin flower headband with two butterfly antennae; (18) a simple golden halo ring.
Row 4: (19) a golden king crown with colorful gems and red velvet; (20) a golden unicorn horn on a headband with rainbow colored hair tufts; (21) a golden headband with two curved dragon horns; (22) one single blue and purple butterfly wing, the right wing, attached side on the left and spread out to the right; (23) one single golden dragon wing, the right wing, attached side on the left and spread out to the right; (24) an oval dark blue rug with golden stars and a crescent moon, seen from slightly above.
Same soft hand-painted style, same brown outline, same warm colors and same upper-left light on every sprite. Each sprite is complete, centered in its own cell with wide empty space around it, not touching each other and not cropped. Every opening and gap shows the background color. Plain solid magenta background (#FF00FF), no glow, no cast shadows, no characters, absolutely no text or letters, no grid lines. Aspect ratio 3:2, highest resolution.
```
代號：`g_museum`、`n_chest`、`n_open`、`n_map`、`d_statue`、`h_tank`、`n_snow`、`n_ball`、`n_note`、`g_scope`、`g_flag`、`n_cup`、`lx_h1`～`lx_h9`、`lx_wing2`、`lx_wing3`、`h_stars`。

## 鳥（一張 24 個）
遊戲裡已經換成用這段產的圖。想重畫時再用，附上村莊那張圖當參考。
```
Using the attached image as the style reference, create one high-resolution sprite sheet of exactly 24 separate cozy cat-island birds in a clean grid, 6 columns by 4 rows. Every bird is seen from the side and faces right.
Row 1: a plump white seagull with light gray wings, dark gray wing tips, a yellow-orange beak and small orange feet.
Row 2: a small round bluebird with a sky blue back, a cream belly and soft orange cheeks.
Row 3: a tiny chubby yellow songbird with a cream belly and light brown wings.
Row 4: a round brown baby owl with a cream face, big friendly eyes and small ear tufts.
In every row the same bird appears 6 times, with the same size, same colors and same head, in these poses from left to right: (1) flying, both wings raised high above the body; (2) flying, both wings half raised and spread; (3) flying, both wings stretched out level; (4) flying, both wings pushed down below the body; (5) standing still on two feet with folded wings; (6) standing and bending forward to peck the ground.
In the four flying poses the body stays level and at the same height inside its cell, the feet are tucked in, and only the wings change. The wings are thick, soft and rounded, with a few painted layered feathers.
Same soft hand-painted watercolor storybook style, same thin warm brown outline, same warm colors and same upper-left light on every sprite. Cute round bodies, big heads, small beaks. Each bird is complete, centered in its own cell with wide empty space around it, not touching each other and not cropped. Plain solid magenta background (#FF00FF), no cast shadows, no branches, no ground, no other animals, absolutely no text or letters, no grid lines. Aspect ratio 3:2, highest resolution.
```
代號：`bd_g0`～`bd_o5`（g 海鷗、b 藍鳥、y 黃鳥、o 貓頭鷹；0～3 翅膀由高到低、4 站、5 啄）。
