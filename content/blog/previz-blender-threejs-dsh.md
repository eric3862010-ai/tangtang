---
title: "Previz 點做？Blender vs three.js 時間、成本＋DSH 設定全紀錄"
slug: "previz-blender-threejs-dsh"
date: "2026-12-22"
order: 9
category: "鏡頭設計"
tags: ["Previz", "Blender", "three.js", "DSH", "MCP", "成本"]
cover: "assets/images/previz-blender-threejs-cover-1600.webp"
coverAlt: "左邊是 Blender 做的 12 秒 café previz，右邊是 three.js 做的霓虹街 A0 previz，比較首次時間及 DSH 成本。"
summary: "一鏡到底要由 previz 開始：用平價 3D 替身試真鏡頭、真時間、真走位。實測 Blender 首次 17分12秒（≈HK$1.5）、three.js 首次 27分06秒（≈HK$1.3）；附 DSH 操控 Blender MCP 同 three.js render 設定。"
topicCost: "約 HK$3"
topicCostDetail: "首次兩個 previz 的 DSH 成本：Blender ≈HK$1.5 ＋ three.js ≈HK$1.3；Blender／three.js 軟件費 HK$0"
topicCostTip: "最省錢：先用免費 Blender 或 three.js 做 previz，唔好未試機位就出 30 秒 4K（840 credits≈HK$280）。先用 480p 30 秒（≈HK$30）試生成，確認時間、走位、接位才放大。"
seoTitle: "Previz 點做？Blender vs three.js 成本＋DSH 設定｜糖糖教室"
faq:
  - q: "Previz 係唔係只係華麗嘅 preview？"
    a: "不是。它是給 video model 的 video reference：交代鏡頭點行、速度快慢、人物走位、一秒對一秒的時間。這些都是 prompting 好難講清楚的東西。最重要的是它讓你用低成本先發現接位、機位和節奏問題，之後才付款生成。"
  - q: "Blender 定 three.js 好？"
    a: "不是同類比賽。Blender 適合短鏡、需要真實 3D 物件／角色姿勢的 shot；three.js 適合 8–16 段連續時間表、鏡頭曲線、大量重 render。今次 Blender 是 12 秒單鏡，three.js 是 207.7 秒 16 段；我們用『每 1 秒 previz 片需要幾多分鐘』來比較首次投入，但不能說哪個工具一定較快。"
  - q: "今次做 previz 用了幾多錢？"
    a: "兩條首次預視的 DSH token 成本合計約 US$0.35＝HK$2.73；Blender、three.js、Puppeteer 和本機 render 都是 HK$0。之後的反覆修改用了更多 DSH token，全站同期 DSH 成本約 HK$287，已計入全站製作成本公開的 HK$4,700 總額；不是另外再加。"
  - q: "DSH 控制 Blender 要裝什麼？"
    a: "Blender 安裝 MCP for Blender 的 legacy add-on，開 N 面板 → Start MCP Server（127.0.0.1:9876）；DSH profile 用 @deepseek-ai/dsh-mcp-client 經 uvx 啟動 mcp-for-blender，serverName: blender。工具就會以 mcp__blender__* 出現。唔好同時開 Higgsfield 的 MCP Control，它也是同一 port。"
  - q: "DSH 控制 three.js 要 MCP 嗎？"
    a: "不用。three.js 只是一個 local folder：npm install three puppeteer-core，DSH 用正常的 bash 工具寫 scene.js／timeline.js，開 local HTTP server，再用 Chrome headless take frame、ffmpeg 合片。最關鍵是 window.setTime(t) 要可以由外面逐格 deterministic 設定。"
---

> **Previz 不是靚的畫面；它是一條用低成本買時間、買機位、買走位的 video reference。** 先用 3D 替身試錯，確認才花錢生成。

《雨の街で》完成版由 00:26 起一鏡到底。睇起來是一個鏡頭，但背後是 16 段、207.7 秒的 three.js previz 交去 Seedance 做 video reference，再抽換成最終畫面。這頁不講抽象理論：直接拆我實際做過的兩條路——**Blender**（12 月 1 日，12 秒 café 單鏡）同 **three.js**（12 月 11 日起，一鏡到底街景）——時間、錢，以及 DSH 的設定。

## 先講結論：錢同時間大約係這樣

| 項目 | Blender 5.3 | three.js r169 |
|---|---:|---:|
| 首次任務 | 12 秒 café 單鏡 | **207.7 秒・16 段**街景 |
| 由要求到第一條可播 | 19:28:14 → 19:45:26 | 04:23:56 → 04:51:02 |
| 實測 wall-clock | **17 分 12 秒** | **27 分 06 秒** |
| 每 1 秒 previz 成片需時 | 1.43 分鐘／秒 | **0.13 分鐘／秒** |
| 首次 DSH token 成本 | US$0.19 ≈ **HK$1.5** | US$0.16 ≈ **HK$1.3** |
| 軟件／render 費 | **HK$0** | **HK$0** |
| 之後 | 12 秒 v1 → 24 秒 3 鏡 | A0 一段改到 v25；folder 77 個 previz 檔案 |

**兩者不是同等份量**：Blender 第一條是 12 秒、一個 shot；three.js 第一條已經是 16 段、207.7 秒的完整時間表。所以唔可以直接話「three.js 快過 Blender」；要比較的是**每 1 秒 previz 成片要用幾多分鐘首次投入**。用這個口徑，今次 three.js 嘅首次投入約少 11 倍，但也要留意場景複雜度、角色動作和是否由零起。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">每 1 秒 previz 成片，需要幾多分鐘？<span class="data-chart__sub">首次實測 wall-clock ÷ 成片秒數。Blender = 12s；three.js = 207.7s・16 段。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="1.43" style="--bar:100.00%"><span class="data-chart__label">Blender（1 shot，12s）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">1.43 分鐘／秒</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="0.13" style="--bar:9.09%"><span class="data-chart__label">three.js（16 段，207.7s）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">0.13 分鐘／秒</span></div>
  </div>
  <p class="data-chart__note">17 分 12 秒 ÷ 12 秒 = 1.43；27 分 06 秒 ÷ 207.7 秒 = 0.13。兩者範圍不同、不是受控 benchmark；只用作理解「首次由零建立」的成本。</p>
</figure>

## 為什麼 previz 值錢：其實是減少你燒錢

Seedance 2.5 的價錢（30 秒）：480p 90 credits（≈HK$30）；1080p 480 credits（≈HK$160）；4K 840 credits（≈HK$280）。你用自然語言寫「鏡頭由背面慢慢繞到正面」，模型可以有無限種理解。Previz 把答案變成影片：

- **鏡頭運動**：邊一秒正面、邊一秒背面、何時升高、何時拉遠。
- **時間**：對住原曲，逐秒對上；哪一句歌詞要幾秒。
- **走位／blocking**：她在街中間行幾快、可否在終點接下一格。
- **接位**：上一段最後一格是否接得上下段第一格。
- **情緒節奏**：幾時近、幾時遠、幾時停；不用等到 AI 出了 4K 才發現太慢。

最重要的是：**改一個 3D camera 是免費的，錯一條 4K 生成是 HK$280。** 第一次 Blender 的 DSH 成本只是約 HK$1.5，等於一次 4K 生成價錢的約 0.5%。先做 previz，不是額外工序；是用很小成本買一份「唔好亂花錢」的保險。

可以直接對照[8 段 previz vs 完成版](../shot-consistency-previz-vs-final/)；你見到左邊的白模（機位、走位、時間）就是 video reference，右邊才是 Seedance 最終畫面。

## 兩次實測：時間是怎樣計出來

- **Blender**：12 月 1 日 19:28:14 收到要求「用 Blender 起 3D 環境、角色、動作片，再做 Seedance reference」；同日 **19:45:26** 第一條完成：12.0 秒、1280×720、24fps、288 幀。即 **17 分 12 秒**。之後用現有場景再出 24 秒三鏡，20:10:39 → 20:17:23 = 6 分 44 秒。
- **three.js**：12 月 11 日 **04:23:56** 收到要求，要把全部 MV 改成同一個街景、用 three.js 造 previz；同日 **04:51:02** 第一條完成：207.7 秒、16 段完整 timeline、960×540。即 **27 分 06 秒**。後來到 12 月 17 日 21:19:33，A0 一段改到 **v25**，由第一次要求計共 **6 日 16 小時 55 分**（日曆時間，不是純工作時間）。
- 上述時間全是實際 session log 的 message timestamp，包括了 DSH 思考、寫 script、render、睇圖微調，**不是**只計 render。兩次都係首次起場景，所以唔係一個嚴格 controlled experiment；對你來說，重點是「首次投入 + 之後點迭代」。

### 錢：首次加埋大約 HK$3

- Blender：112 個 DSH usage record、26,157,636 tokens → US$0.19 ≈ **HK$1.5**。
- three.js：86 個 usage record、37,622,444 tokens → US$0.16 ≈ **HK$1.3**。
- 兩個工具：Blender 5.3 開源免費；three.js（MIT）＋ Puppeteer＋本機 Chrome 免費；**0 credits、HK$0**。
- 之後的反覆修改當然會用多啲 DSH tokens。以上只是「第一次由零到第一條」的數字，不是整個 project 的全部成本。全站同期 DSH 成本約 HK$287，已計入[全站製作成本公開](../site-production-costs/) 的 HK$4,700 總額。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">首次 previz 的 DSH token 成本<span class="data-chart__sub">由要求到第一條可播：Blender 17m12s / three.js 27m06s。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="1.47" style="--bar:100.00%"><span class="data-chart__label">Blender（12 秒單鏡）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">US$0.19 ≈ HK$1.5</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="1.26" style="--bar:85.71%"><span class="data-chart__label">three.js（207.7 秒・16 段）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">US$0.16 ≈ HK$1.3</span></div>
  </div>
  <p class="data-chart__note">軟件及本地 render = HK$0。兩條加埋 ≈HK$2.73。DeepSeek API 以官方 deepseek-flash peak／off-peak 價，按實際 usage record 的 timestamp 計。</p>
</figure>

**最貴的是時間，不是 API。** three.js 的 first-pass 只有 27 分鐘，但之後還有 6 日 16 小時的來回：A0 一個 shot 由 v1 改到 v25；whole previz folder 最後有 79 個 previz 檔案。這些迭代大部分不是 render 慢，而是「睇完片後改機位、改時間、改走向」。所以: **Previz 的價值是把這些改動放在便宜的 3D 階段，不是放在付費生成之後。**

## DSH 怎樣控制 Blender：MCP 設定

一句話：**Blender 開 MCP server → DSH 用 MCP client 連上去 → DSH 用 `mcp__blender__execute_blender_code` 跑 `bpy`。**

### 1. Blender 那一邊

1. 在 Blender 安裝 **MCP for Blender** add-on（`mcp-for-blender`）。
2. `Preferences → Add-ons → Interface: MCP for Blender` 啟用。
3. 在 3D View 按 **N**，開 **MCP Server → Start MCP Server**。它要 listening on **127.0.0.1:9876**。
4. **不要同時開 Higgsfield 的 MCP Control**：它也用同一個 port，但用另一套 HMAC secret；我們這個 client 連線會 fail。

### 2. DSH 那一邊：profile 加 MCP client

在 DSH profile 的 `cordis.patch.yml` 加入以下（這是今次實際用的設定；`uvx` 路徑用 `which uvx` 換成你的）：

```yaml
- insert:
    - id: mcp-blender
      name: '@deepseek-ai/dsh-mcp-client'
      config:
        serverName: blender
        transport: stdio
        command: /Users/wingkanchan/.local/bin/uvx
        args: ['mcp-for-blender']
        startupTimeoutMs: 120000
        toolCallTimeoutMs: 180000
        failOnStartupError: false
        reconnect:
          enabled: true
          maxAttempts: 10
```

### 3. 怎樣用

- 連上後 DSH 的工具會以 **`mcp__blender__*`** 出現：`get_addon_status`、`get_scene_info`、`execute_blender_code`、`look` 等。
- 第一句叫 DSH：**「先用 `get_scene_info` 睇現有 scene；開一個新 scene `PREVIZ_TEST`，唔好改我現有 scene」**。
- 之後叫它砌 primitive、camera、animation，再 `execute_blender_code` 跑 `bpy`。最後 `save_as_mainfile` + set frame range 24fps + Workbench render。
- `failOnStartupError: false`：Blender 未開 DSH 一樣可以 boot，但 tool 會 fail；開返 Blender 後 reconnect。
- ⚠️ DSH 動嘅係你**正在開住個 scene**；改之前先 save／用新 scene。DSH 的改動並唔係一個普通 undo。

## DSH 怎樣控制 three.js：唔需要 MCP

three.js 是 local 的 code project；DSH 用一般 **bash** 工具就可以完全控制，唔使 plugin。實際 folder：

```
mv/v2/previz/
  package.json
  index.html      # importmap three.js
  scene.js        # 3D 街景、角色、燈光
  timeline.js     # 16 段：時間、camera、走位、事件
  render.mjs      # Chrome headless -> frames
```

### 1. 安裝及啟動

```bash
cd mv/v2/previz
npm init -y
npm install three puppeteer-core
python3 -m http.server 8123      # 另一個 terminal / DSH background job
```

`index.html` 要有 importmap（避免 bundler）：

```html
<script type="importmap">
  { "imports": { "three": "./node_modules/three/build/three.module.js" } }
</script>
<script type="module" src="./scene.js"></script>
```

### 2. 做一個 deterministic 的 `window.setTime(t)`

**不要用 requestAnimationFrame 實時錄。** 由 DSH 控制時間：當 `setTime(t)` 被叫，直接把 camera、角色、雨勢、傘和事件 set 去第 `t` 秒的狀態。

```js
window.setTime = (t) => {
  // 例：由 timeline.js 的 SEGMENTS 找 t 所屬的 shot
  // 用 smoothstep 在 cam.a 和 cam.b 之間 interpolate
  // 再 set 主角位置、雨量、表情、走位
};
window.ready = true;   // DSH 等待這個才開始 render
```

`timeline.js` 是唯一真相：每段寫 `t0`、`t1`、camera 角度/距離/高度、走路速度、傘、雨、事件。所有改動都是改這個檔。

### 3. Chrome headless 逐格 render

```js
// render.mjs（重點）
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--no-sandbox', '--use-angle=metal', '--enable-webgl',
         '--ignore-gpu-blocklist', '--window-size=960,540'],
  defaultViewport: { width: 960, height: 540, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.goto('http://127.0.0.1:8123/index.html', { waitUntil: 'networkidle0' });
await page.waitForFunction('window.ready === true');
for (let i = 0; i < n; i++) {
  await page.evaluate((t) => window.setTime(t), T0 + i / FPS);
  await page.screenshot({ path: `frames/f${String(i).padStart(5,'0')}.jpg`, type: 'jpeg', quality: 88 });
}
```

```bash
FPS=24 T0=26 T1=233.75 node render.mjs frames
ffmpeg -framerate 24 -i frames/f%05d.jpg -i ../audio/song.wav \
  -c:v libx264 -pix_fmt yuv420p -shortest out.mp4
```

- **DSH 的 loop**：寫 `scene.js` / `timeline.js` → 背景跑 `node render.mjs frames` → 睇 `look` / contact sheet → 糾正燈光、距離、角度 → render 一條 → 等你確認。
- `preserveDrawingBuffer: true`（scene.js 的 WebGLRenderer）可以避免 headless screenshot 空白。
- Chrome 用 `--use-angle=metal`（Mac）開 WebGL；`window.ready` + `waitForFunction` 才可以安全開始捉格。
- 207.7 秒 24fps 的 4985 格，24fps 全片 render log 係 **208.9 秒**。真正的時間成本是寫 timeline、改機位和逐輪 review。

## 親眼睇：兩條 original previz

<figure class="shot-compare">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-blender-12s-poster-960.webp" width="1280" height="720" aria-label="Blender 做的 12 秒咖啡店 previz：白模糖糖在 cafe 內走動，鏡頭跟住她。">
    <source src="../../assets/video/previz-blender-12s.mp4" type="video/mp4" />
    <p><a href="../../assets/video/previz-blender-12s.mp4">下載 Blender previz MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">01 · BLENDER · 12.0s · 1280×720 · 24fps · 無聲</span>
    <strong class="shot-compare__title">Blender 5.3 previz：café 行走鏡（首次完成）</strong>
    <span class="shot-compare__note">由 user request 到這條：17 分 12 秒。DSH token ≈HK$1.5；Blender = HK$0。目標是試鏡頭／時間，不是最終畫質。</span>
  </figcaption>
</figure>

<figure class="shot-compare">
  <video controls playsinline preload="metadata" poster="../../assets/images/previz-threejs-a0-v25-poster-960.webp" width="960" height="540" aria-label="three.js 做的 A0 30 秒 previz：由高空俯視霓虹街，慢慢下降，最後到糖糖身邊。">
    <source src="../../assets/video/previz-threejs-a0-v25.mp4" type="video/mp4" />
    <p><a href="../../assets/video/previz-threejs-a0-v25.mp4">下載 three.js previz MP4</a></p>
  </video>
  <figcaption>
    <span class="shot-compare__kicker">02 · THREE.JS · 30.0s · 960×540 · 24fps</span>
    <strong class="shot-compare__title">three.js previz：A0 俯視進場（最後 v25）</strong>
    <span class="shot-compare__note">這條是後來的 A0 v25，不是第一版。第一版是 207.7 秒 16 段的完整 locked-street 時間表：27 分 06 秒完成。</span>
  </figcaption>
</figure>

## 今次實戰學到：幾時用邊個

| 你現在要做的 | 比較適合 |
|---|---|
| 1–2 個 shot，要擺人物、物件、姿勢 | **Blender**：直接 3D viewport、有真實 mesh 和 camera |
| 8–16 段長時間表、鏡頭曲線、逐秒動作 | **three.js**：timeline data 可一改全段重 render |
| 想快速試不同 camera 參數 | **three.js**：改一個數字再 render |
| 想直接睇人類動作、舉手、擁抱 | **Blender**：pose/edit 容易 |
| 未有一個好畫面，但想試「一唔一鏡到底接得順」 | **three.js**：先做 16 段 timeline，再逐段換 final |

**最緊要唔好做「太靚」的 previz。** 白模、方塊人、沒有 texture 都可以。它只需要傳遞 motion、timing、blocking。把時間花在鏡頭節奏，不是花在材質；把細節留給 final。

## 你的起手 checklist

- [ ] 先寫時間表：每段 `t0`、`t1`、camera、糖糖走位、event（not 30 個 sentence prompt）
- [ ] 只起低模：街、人、傘、雨量；不需要 texture
- [ ] 用 24fps，把影片長度對齊原曲／對白
- [ ] 輸出 clean version + 有 timecode 的 review version
- [ ] 睇 `look` / contact sheet 確認：鏡頭、時間、接位
- [ ] 確認先用 480p（約 HK$30）試一段，唔好未試就 4K
- [ ] 才把 previz 做 video reference，交給 Seedance prompt 和 references
- [ ] 全程記住：**本地 previz 是 HK$0 credits；錯一次 4K = HK$280。**

**相關文章：** [8 段 previz vs 完成版](../shot-consistency-previz-vs-final/) · [8 段 prompt、references、settings](../rainy-street-generation-prompts/) · [全站製作成本公開](../site-production-costs/)

**DSH 成本點計：** 本文首次 Blender（US$0.19）＋ three.js（US$0.16）四捨五入約 HK$3。計法是用實際 DSH usage tokens，按 [DeepSeek 官方 deepseek-flash 價目](https://api-docs.deepseek.com/quick_start/pricing/) 的 peak／off-peak 價逐條計；全站同期 DSH 成本約 HK$287 已計入總額，這篇的數字是其中一部分，不會重複加。
