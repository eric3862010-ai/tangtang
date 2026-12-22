---
title: "《雨の街で》完整歌曲創作過程：歌詞、節奏、音調"
slug: "song-production-failed-versions"
date: "2026-12-22"
order: 10
category: "音樂製作"
tags: ["歌曲製作", "YuE2", "SeedVC", "heartlib", "MuLaCover", "失敗紀錄"]
cover: "assets/images/song-final-making-cover-1600.webp"
coverAlt: "《雨の街で》歌曲製作全紀錄的波形封面：38 小時 35 分、US$1.03 DSH、本地模型 HK$0 credits。"
summary: "由粵語原詞改寫日文歌詞、99→68 BPM、E major 308 音旋律；最終女聲原來由 YuE2 生成，不是真人；再試盡失敗版本。完整歌曲創作過程與 9 個音檔。"
topicCost: "約 HK$8"
topicCostDetail: "DSH 586 replies ≈ US$1.03；本地 GPU、0 credits；時間 12-08 15:48→12-10 06:23（38 小時 35 分）"
topicCostTip: "最省錢：先做 30 秒 A/B 聲音 test，唔好一晚花 38 小時才發現旋律轉譜錯。先驗 F0／melody，再驗唱法，最後才跑全曲；呢次全用本地模型，無 paid credits。"
seoTitle: "《雨の街で》完整歌曲創作過程：歌詞、節奏、音調｜糖糖教室"
faq:
  - q: "最後真正用邊個版本？"
    a: "《雨の街で》 MV 用 song/full/FULL_jp.mp3，3 分 53.72 秒。這是 YuE2 在 12-08 生成的日文女聲版。它唔係最初計劃的 Aya 日文＋Jun 粵語＋Rap 對唱，也沒有 Pre-Chorus、Bridge 和 Rap；但係 12-10 00:26 真正開始拍 MV 時，放上時間線的就是這一條。"
  - q: "邊個方法證明條路唔得？"
    a: "SoulX-SVC 用講話 ref 會把講話質感一齊搬去唱歌，出嚟似講嘢；SoulX-SVS 用自製音符／音素，音節對唔準，出嚟亂唱；heartlib 唔支援 reference audio，只會生成新旋律，所以 90% 唔似原唱；MuLaCover 唱得返原詞，但 SheetSage2 轉譜有一半旋律錯，跟錯譜就點都唔似。"
  - q: "今次用了幾多錢和時間？"
    a: "由 12-08 15:48 第一句要求到 12-10 06:23 最後一次改動，牆上時間 38 小時 35 分；兩個主 session 共 586 個 DSH 回覆，按 deepseek-flash 官方 token 價計 US$1.03≈HK$8.0。所有聲音模型（YuE2、SeedVC、SoulX、heartlib、MuLaCover、SheetSage2）都係本地 GPU，無用 Higgsfield credits；未計電費和硬件。這是在 12-10 00:07 全站成本起計之前，所以唔包在 HK$4,700 內。"
  - q: "如果要我再試，最值得試邊條？"
    a: "用 F0 直接追原唱人聲重寫的旋律：±1 半音命中率由 SheetSage2 的 48.1% 升到 84.4%，F0 相關系數 0.348→0.985。12-10 06:23 已經開咗新 render，但未等到結果就已開始 MV，所以沒有成為 final。呢條係最有根據的下一版。"
  - q: "有無用過 Suno 或其他 AI 音樂做其他風格？"
    a: "冇用過 Suno、Udio 等線上服務：Suno 只係原 YouTube 教學提及；2026-12-08 有列過『用 Suno 生成新 R＆B instrumental』做選項，但最後揀咗本地方案。RVC 有考慮，但得約 60 秒人聲，未夠 5–10 分鐘訓練，所以冇 train，改用 zero-shot SeedVC。實際 run 過的本地 AI 音樂路線係 SoulX-Singer、YuE2、SeedVC、HeartMuLa、MuLaCover、SheetSage2、Demucs、Rubberband 同 F0。Rap、對唱、粵語、原速、更慢等風格都係這些模型做，最後都因為唔好聽／太過改編／九唔搭八而沒有選。"
  - q: "最終女聲係邊個唱？"
    a: "唔係真人錄音：係 YuE2 在 2026-12-08 17:48 的 full_jp 生成。當時 style 寫『intimate female vocal』、seed 42，冇任何 voice reference；它由歌詞＋ABC 旋律自己唱出女聲。Aya 的 9.14 秒日文 reference 只用在 SeedVC 實驗，冇入 final；原唱林子祥亦只係原旋律來源。詳見文末『最後：最終女聲從何而來？』。"
  - q: "我自己想試，最省時間的順序是？"
    a: "先 30 秒：Demucs 抽人聲 → 用 SeedVC 的 f0-condition 驗聲音；用 F0／旋律檢查有沒有跟對原唱；再跑 1 段完整 verse 的歌詞。呢三關都過，才跑全首 3–5 分鐘。唔好一開波就 render 全曲，然後才發現風格或 melody 錯。"
---

> **最後上線嘅《雨の街で》音軌：`song/full/FULL_jp.mp3`，3:53.72。**
> 佢唔係最初計劃嘅「Aya 日文＋Jun 粵語＋Rap 對唱」，亦唔係 4:55 原曲完整結構。佢係試完一輪又一輪之後，12-10 00:26 真正開始拍 MV 時放上時間線的版本。

這篇是一個「失敗版本展覽」：由 12 月 8 日 15:48 第一次講「用 aya 同 jun 把首歌改成慢版 R＆B」，到 12 月 10 日 06:23 最後一次改動，中間用過 8 個方法、做過 6 個以上半成品。**所有 demo 都可以播放**，唔好淨係睇結論。

## 最終版先聽：3:53.72 日文女聲

<figure class="song-demo song-demo--win">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">最終上線</span>
    <strong class="song-demo__title">FULL_jp.mp3 — 《雨の街で》</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-08 17:48 · 233.72 秒 · 日文女聲 · 48kHz stereo · 5.4 MB</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-06-final-full-jp.mp3" aria-label="《雨の街で》最終日文版，3 分 53.72 秒"></audio>
  <p class="song-demo__note">真係 MV 用嘅音軌。<a href="../../assets/audio/songdemo-06-final-full-jp.mp3">下載 MP3</a>。最終版係「保留骨架、換走血肉」：有 Verse 1／Chorus 1／Verse 2／Chorus 2，但冇 Pre-Chorus ×2、冇 Bridge、冇 Rap、冇 Jun 粵語對唱。</p>
</figure>

**最終版歌詞（開頭）：**「雨の街で／君を待ってた／ガラス越しに／目が濡れてた」。呢六句係實際唱咗出來嘅，唔係最初譯稿。

## 最終版成功咗幾多？

| 項目 | 最終上線版 |
|---|---|
| 長度 | **3:53.72**（233.72 秒） |
| 語言／聲音 | 日文，糖糖女聲獨唱 |
| 出處 | YuE2，12-08 17:48 的 `FULL_jp` |
| 結構 | Intro 約 24 秒 → V1 → C1 → V2 → C2 → 副歌尾段 reprise |
| 成功 | 唱得完、歌詞大部分正確、時間軸夠長，可以剪成 MV；時間表全部對齊 |
| 未做到 | **冇 Pre-Chorus、冇 Bridge、冇 Rap、冇 Jun 粵語**；有啲歌詞係改寫／改咗意思 |
| 結論 | **唔係最完美，係最後有上線嘅版本。** |

同原曲比：副歌 8 句有 6 句近直譯，最貼原詞；Verse 2 改動較大；刪走嘅 16 句係為咗由 4:55 縮到 3:53。

## 一、第一步：拆聲、慢版 R＆B、試 30 秒

1. **Demucs (`htdemucs_ft`)** 把原曲分成 drums／bass／other／vocals 四軌——之後才有得改節奏、改編曲和人聲。
2. 原始方向：**99 BPM 港式流行 → 68–72 BPM 慢版 R＆B**；加 808、half-time snare、電鋼琴、雨聲；最後副歌前加 Rap R＆B。
3. 第一次 30 秒測試 `PILOT_RB_30s` 是用 Demucs 分軌 + 拉慢，再做一個 43.85 秒 demo。方向可行，但只係「改編」；人聲音色、完整歌詞、Rap 全部未解決。
4. **第一個關鍵決定：唔可以一次過改太多。** 之後每次只試一樣：先換聲 → 再對歌詞 → 再對節奏 → 再對結構。

## 二、創作拆解：歌詞、節奏、音調

### 歌詞：唔係逐字譯，係跟住旋律重寫

原曲嘅粵語詞由潘偉源填寫；最終上線係日文女聲版本。我先寫咗一份完整「Aya 日文＋Jun 粵語＋Rap」設計稿，副歌以日文直譯為主，Verse 就保留畫面、改掉字面意思，再將句子長度校到可以唱。最常見嘅 4 個手法：

- **保留畫面**：「隔片沙玻璃」→「ガラス越しに」；「交通燈邊的我」→「信号の下で」。
- **壓縮／改寫**：「聽呼吸聲 確已急速到死」→「このままでいて」（留在這一刻）。
- **副歌直球**：「狂抱擁」→「抱きしめて」；「不需呼吸空氣」→「息もできない」；「剩下獨是我跟你」→「残るのは君と僕」。
- **新 hook**：「この夜だけ」係新寫嘅，令副歌有一個可記住嘅句尾。

| 粵語原詞 | 日文版（設計稿／最終） | 點樣寫 |
|---|---|---|
| 街邊焦急的我 | 雨の街で | 改成「雨街」，做全首歌名 |
| 餐廳憂鬱的你 | 君を待ってた | 場景改成「等你」 |
| 隔片沙玻璃 | ガラス越しに | 保留畫面、直譯 |
| 兩眼帶些傷悲 | 目が濡れてた | 「眼濕」代替「傷悲」 |
| 交通燈邊的我 | 信号の下で | 保留畫面、直譯 |
| 聽呼吸聲 確已急速到死 | このままでいて | 改成「留在這一刻」 |
| 狂抱擁 | 抱きしめて | 副歌 hook 直譯 |
| 不需呼吸空氣 | 息もできない | 直譯 |
| 微雨中 身邊車輛飛過 | 小雨の中では／車が水を跳ねて | 一句拆兩句 |
| （原詞冇） | この夜だけ | 新寫的句尾 |

**要數 mora，不是數字數。** 設計稿每句日文後面都有 mora 數（日文節奏單位）：`抱きしめて（5）`、`休めないキス（7）`、`息もできない（7）`、`残るのは君と僕（8）`；Pre-Chorus 例子係 `冷たい雨が降る（9）`。太多字會吞字，太少字要拉長；所以先對旋律嘅音數，再定每個字放邊一拍。

<details class="song-lyrics">
<summary>完整《FULL_jp》最終日文歌詞（點開）</summary>
<div lang="ja">
<p><strong>Verse 1</strong><br>雨の街で<br>君を待ってた<br>ガラス越しに<br>目が濡れてた<br>信号の下で<br>息が止まる<br>このままでいて</p>
<p><strong>Chorus 1</strong><br>抱きしめて<br>休めないキス<br>息もできない<br>誰も見てない<br>小雨の中では<br>車が水を跳ねて<br>残るのは君と僕<br>この夜だけ</p>
<p><strong>Verse 2</strong><br>傘を捨てて<br>君に触れた<br>濡れた指先<br>震えてた<br>冷たい雨が<br>頬を伝う<br>離さないで</p>
<p><strong>Chorus 2</strong><br>抱きしめて<br>休めないキス<br>息もできない<br>誰も見てない<br>小雨の中では<br>車が水を跳ねて<br>残るのは君と僕<br>この夜だけ</p>
<p><strong>尾段（3:01–3:20）</strong><br>小雨の中では<br>車が水を跳ねて<br>残るのは君と僕<br>この夜だけ</p>
</div>
</details>

最後 `FULL_jp` 有 **7＋8＋7＋8＋4 句**。原本設計稿嘅 Pre-Chorus（×2）同 Bridge 沒有出現在最終版，所以 Verse 1 同 Chorus 1 之間留低咗約 1.2 秒空白（0:54.8–0:57.0）。完整 4 段歌詞係「副歌重唱，尾段再唱最後四句」；設計稿有日文 Pre-Chorus 8 句及 Bridge 4 句，寫好但冇用。

### 節奏：99.4 → 68 BPM，4/4 慢版 R＆B

| 項目 | 數值 |
|---|---|
| 原曲速度 | 約 **99.4 BPM** |
| 目標 | 68–72 BPM 愛情慢歌、中間 R＆B |
| 最終 ABC | **68 BPM**（`Q:1/4=68`） |
| 拍號／解析度 | **4/4**；`L:1/16` |
| 一拍 | 60 ÷ 68 = **0.88 秒** |
| 一個小節 | 等於 4 拍 ≈ **3.53 秒** |
| 慢咗 | 比原速慢約 **31.6%** |

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">速度：原曲 99.4 BPM → 最終 68 BPM<span class="data-chart__sub">BPM（每分鐘拍數）；最終數字來自 <code>full/jp.abc</code> 的 Q:1/4=68。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="99.4" style="--bar:100.00%"><span class="data-chart__label">原曲 ~99.4 BPM</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">99.4 BPM</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="68" style="--bar:68.41%"><span class="data-chart__label">最終《雨の街で》68 BPM</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">68 BPM</span></div>
  </div>
  <p class="data-chart__note">原曲每拍約 0.60 秒，最終版每拍 0.88 秒；同一個 4 拍小節由約 2.41 秒拉長到 3.53 秒。</p>
</figure>

**慢版 R＆B 嘅設計**：先用 Demucs 拆出 drums／bass／other／vocals，把 `other` 用 rubberband 拉慢（保留 formant），丟掉原本鼓同 bass，再用 numpy 合成 **808 sub、half-time snare、8 分音符 hat、snap layer、雨聲 foley**。這就是 43.85 秒 `PILOT_RB_30s` 的改編示範（<a href="#pilot-rb-30s">下面可以播放</a>）：一個 30 秒原曲段落變成慢版 R＆B，證明「改節奏」呢一步可行。最後 ship 嘅 `FULL_jp` 則是用 ABC 譜成首交俾 YuE2 生成的 68 BPM 版本；這個手砌 arrangement 冇取代 final。

<figure class="song-demo" id="pilot-rb-30s">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">PILOT</span>
    <strong class="song-demo__title">PILOT_RB_30s.mp3 — 30 秒原曲 → 43.85 秒慢版 R＆B</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-08 16:16 · 43.85 秒 · 68 BPM · 原曲 ×1.4618 · 24 kHz · 含 Jun 粵語 SVC 人聲</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-09-pilot-rb-30s.mp3" aria-label="PILOT_RB_30s：30 秒原曲拉慢成 43.85 秒的慢版 R＆B，含 Jun 廣東話人聲"></audio>
  <p class="song-demo__note">這個是第一個「proof of concept」：30 秒原曲、43.85 秒 demo、只有 Jun 粵語（未有 Aya 日文）。<a href="../../assets/audio/songdemo-09-pilot-rb-30s.mp3">下載 MP3</a>。下方時間線就是它的 13 小節 layer 分佈。</p>
</figure>

<figure class="rb-timeline" id="pilot-rb-timeline">
  <figcaption class="rb-timeline__head">
    <span class="rb-timeline__kicker">PILOT_RB_30s · ARRANGEMENT TIMELINE</span>
    <strong class="rb-timeline__title">一條時間線：原曲 30 秒 → 13 小節慢版 R＆B</strong>
    <span class="rb-timeline__meta">68 BPM · 4/4 · 每格一小節 ≈3.53 秒 · 最後一格 1.50 秒 · 原速 99.4 BPM</span>
  </figcaption>
  <p class="visually-hidden">時間線由 0.00 秒到 43.85 秒，共 13 小節。和弦依次是 Bm、E、E、A、E、B、E、A、E、D、D、A、E。全段有 other、Jun 人聲、808 sub、kick、half-time snare、8 分 hats、snap 和雨聲；808 在第 4、8、12 小節尾有 slide。原曲的鼓和 bass 已逐走。</p>
  <div class="rb-timeline__scroll" tabindex="0" role="group" aria-label="PILOT_RB_30s 編曲時間線，共 13 小節，可按左右鍵捲動">
    <div class="rb-timeline__inner">
      <div class="rb-timeline__row rb-timeline__row--chord">
        <div class="rb-timeline__label"><b>和弦</b><small>chroma 偵測 · 每格一小節</small></div>
        <ol class="rb-timeline__chords" aria-hidden="true"><li style="flex:3.53 1 0"><span aria-hidden="true">1</span><strong>Bm</strong><small>0.00s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">2</span><strong>E</strong><small>3.53s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">3</span><strong>E</strong><small>7.06s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">4</span><strong>A</strong><small>10.59s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">5</span><strong>E</strong><small>14.12s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">6</span><strong>B</strong><small>17.65s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">7</span><strong>E</strong><small>21.18s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">8</span><strong>A</strong><small>24.71s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">9</span><strong>E</strong><small>28.24s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">10</span><strong>D</strong><small>31.76s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">11</span><strong>D</strong><small>35.29s</small></li><li style="flex:3.53 1 0"><span aria-hidden="true">12</span><strong>A</strong><small>38.82s</small></li><li style="flex:1.5 1 0"><span aria-hidden="true">13</span><strong>E</strong><small>42.35s</small></li></ol>
      </div>
      <div class="rb-timeline__row ">
        <div class="rb-timeline__label"><b>other · 琴／結他</b><small>rubberband 拉慢 · 保 formant · 全段</small></div>
        <div class="rb-timeline__track" aria-hidden="true"><span class="rb-timeline__band rb-timeline__band--other"></span></div>
      </div>
      <div class="rb-timeline__row ">
        <div class="rb-timeline__label"><b>Jun 人聲</b><small>SVC · 同拉至 68 BPM · 全段</small></div>
        <div class="rb-timeline__track" aria-hidden="true"><span class="rb-timeline__band rb-timeline__band--vocal"></span></div>
      </div>
      <div class="rb-timeline__row ">
        <div class="rb-timeline__label"><b>808 sub</b><small>每小節根音 · 第4／8／12小節尾 slide</small></div>
        <div class="rb-timeline__track" aria-hidden="true"><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:0.000%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:8.048%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:16.097%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:24.145%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:32.193%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:40.241%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:48.290%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:56.338%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:64.386%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:72.435%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:80.483%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:88.531%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:96.579%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:30.181%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:62.374%"></i><i class="rb-timeline__mark rb-timeline__mark--sub" style="left:94.567%"></i></div>
      </div>
      <div class="rb-timeline__row ">
        <div class="rb-timeline__label"><b>kick</b><small>第1拍 · 隔小節 +3.5拍</small></div>
        <div class="rb-timeline__track" aria-hidden="true"><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:0.000%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:8.048%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:16.097%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:24.145%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:32.193%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:40.241%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:48.290%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:56.338%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:64.386%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:72.435%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:80.483%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:88.531%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:96.579%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:13.078%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:29.175%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:45.272%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:61.368%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:77.465%"></i><i class="rb-timeline__mark rb-timeline__mark--kick" style="left:93.561%"></i></div>
      </div>
      <div class="rb-timeline__row ">
        <div class="rb-timeline__label"><b>half-time snare</b><small>第3拍 · ghost 3.75 拍</small></div>
        <div class="rb-timeline__track" aria-hidden="true"><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:4.024%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:12.072%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:20.121%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:28.169%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:36.217%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:44.266%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:52.314%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:60.362%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:68.410%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:76.459%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:84.507%"></i><i class="rb-timeline__mark rb-timeline__mark--snare" style="left:92.555%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:7.545%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:15.594%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:23.642%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:31.690%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:39.738%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:47.787%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:55.835%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:63.883%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:71.932%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:79.980%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:88.028%"></i><i class="rb-timeline__mark rb-timeline__mark--snare rb-timeline__mark--ghost" style="left:96.076%"></i></div>
      </div>
      <div class="rb-timeline__row ">
        <div class="rb-timeline__label"><b>8分 hats</b><small>每小節8粒 · swing · 3.5拍 open</small></div>
        <div class="rb-timeline__track" aria-hidden="true"><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:0.000%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:1.127%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:2.012%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:3.139%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:4.024%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:5.151%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:6.036%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:7.163%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:8.048%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:9.175%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:10.060%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:11.187%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:12.072%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:13.199%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:14.085%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:15.211%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:16.097%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:17.223%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:18.109%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:19.235%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:20.121%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:21.247%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:22.133%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:23.260%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:24.145%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:25.272%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:26.157%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:27.284%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:28.169%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:29.296%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:30.181%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:31.308%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:32.193%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:33.320%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:34.205%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:35.332%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:36.217%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:37.344%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:38.229%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:39.356%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:40.241%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:41.368%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:42.254%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:43.380%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:44.266%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:45.392%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:46.278%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:47.404%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:48.290%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:49.416%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:50.302%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:51.429%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:52.314%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:53.441%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:54.326%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:55.453%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:56.338%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:57.465%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:58.350%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:59.477%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:60.362%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:61.489%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:62.374%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:63.501%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:64.386%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:65.513%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:66.398%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:67.525%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:68.410%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:69.537%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:70.423%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:71.549%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:72.435%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:73.561%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:74.447%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:75.573%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:76.459%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:77.585%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:78.471%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:79.598%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:80.483%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:81.610%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:82.495%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:83.622%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:84.507%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:85.634%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:86.519%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:87.646%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:88.531%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:89.658%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:90.543%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:91.670%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:92.555%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:93.682%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:94.567%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:95.694%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:96.579%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:97.706%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:98.592%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:99.718%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:7.042%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:15.091%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:23.139%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:31.187%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:39.235%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:47.284%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:55.332%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:63.380%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:71.429%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:79.477%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:87.525%"></i><i class="rb-timeline__mark rb-timeline__mark--hat" style="left:95.573%"></i></div>
      </div>
      <div class="rb-timeline__row ">
        <div class="rb-timeline__label"><b>snap</b><small>第1、3拍</small></div>
        <div class="rb-timeline__track" aria-hidden="true"><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:2.012%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:10.060%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:18.109%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:26.157%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:34.205%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:42.254%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:50.302%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:58.350%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:66.398%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:74.447%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:82.495%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:90.543%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:98.592%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:6.036%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:14.085%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:22.133%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:30.181%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:38.229%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:46.278%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:54.326%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:62.374%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:70.423%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:78.471%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:86.519%"></i><i class="rb-timeline__mark rb-timeline__mark--snap" style="left:94.567%"></i></div>
      </div>
      <div class="rb-timeline__row ">
        <div class="rb-timeline__label"><b>雨聲 foley</b><small>全段 43.85 秒</small></div>
        <div class="rb-timeline__track" aria-hidden="true"><span class="rb-timeline__band rb-timeline__band--rain"></span></div>
      </div>
    </div>
  </div>
  <p class="rb-timeline__foot">原曲 drums／bass 刻意逐走；第 4／8／12 小節 808 尾音有 slide。這個 draft 的版權與限制：只有 30 秒、只有 Jun，未夠做 verse→chorus 的完整鋪排，最後亦沒有用在 <code>FULL_jp</code>。</p>
</figure>


### 音調與旋律：E major、308 個音、E4–C#6

最終 `full/jp.abc` 寫明：

- **Key：E major**（`K:E`，四個 sharp：F#、C#、G#、D#）。
- **Vocal melody：308 個音符**；由 E4 到 C#6，跨約 **20 個 semitone**。
- 開頭動機是下行階梯：`A4 – G#4 – G#4 – F#4 – F#4 – E4`，下一句再來一次；副歌最高去 C#6。
- 旋律並非「靚旋律靈感」一下子寫出：是從原唱人聲抽取。第一步 SheetSage2 轉譜，交咗 **122 小節、628 個音（510 個 vocal）**；後來才發現只有 48.1% 同原唱 ±1 半音內。用 F0 直接追原唱重寫後變成 272 個音，準確度 84.4%，相關系數 0.348→0.985。
- **但要老實：最終上線嘅 `FULL_jp` 係用早期 SheetSage2 旋律，唔係後來 84.4% 的 F0 旋律。** 新旋律 render 喺 12-10 06:23 才開始，當時 MV 已開工；它沒有進入 final。這就是「為何 final 嘅音高唔完全似原唱」的技術原因。

**和弦與調性**：起初用 chroma 重建和弦是 F major 的 `F–C–Dm–Bb`；後來更正時間基準（0.125 秒／16th）同調性，改為 E major 的 `A–E–C#m–B–E`。這些是為 MuLaCover 修正的和弦；`FULL_jp` 是 YuE2 直接用 ABC 生成的伴奏，所以最終唔係我手動逐個 chord 彈出來。

**音高操作（嘗試過）**：SeedVC 用 `--f0-condition True` 保留原唱歌手音高；為 Aya 測試過 +5／+7／+12 semitone，Jun 則試過 −5、−11 semitone。最後 ship 的 `FULL_jp` 是 YuE2 日文女聲原檔，不是這些 SVC 版本。

### 結構：4:55 → 3:53.7，刪走 61 秒

| 時間 | 段落 | 句數／內容 |
|---|---|---:|
| 0:00–0:24 | 前奏 | 雨聲、琴 |
| 0:24–0:55 | Verse 1 | 7 句 |
| 0:57–1:24 | Chorus 1 | 8 句 |
| 1:26–1:54 | Chorus 1 重唱 | 8 句 |
| 1:54–2:04 | 間奏 | |
| 2:04–2:31 | Verse 2 | 7 句 |
| 2:33–3:01 | Chorus 2 | 8 句 |
| 3:01–3:20 | 尾段 | 重唱最後 4 句 |
| 3:20–3:53.7 | 尾奏 | fade／片名卡位 |

原曲 4:55；最終 3:53.72。**短咗 61 秒**，刪走兩段 Pre-Chorus 同 Bridge，一共 16 句。原定仲有 Aya×Jun 對唱、日文×粵語合唱、約 25.6 秒 Rap R＆B：全部有試，最後因為唔好聽／太過改編／九唔搭八而否決（下面「同場加映」有 demo）。

**混音／響度**：最終檔案係 `FULL_jp.mp3`（48 kHz stereo，233.72 秒）。以 ffmpeg ebur128 量到 **−16.3 LUFS integrated、LRA 8.9 LU、true peak −0.4 dBFS**。我冇再另做手動 mastering 把呢個檔案換走；之後有冇用 EQ／剪接嘅版本都已唔係這次 MV 用的原檔。

## 三、失敗版本逐個聽

### 01｜SoulX-Singer 3 分鐘版：似講嘢，唔係唱

<figure class="song-demo">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">FAILED</span>
    <strong class="song-demo__title">FINAL_DYNAMIC_3MIN.mp3 — 3 分鐘動態版</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-08 19:35 · 180.00 秒 · SoulX-Singer / SVC 路線</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-01-soulx-3min.mp3" aria-label="SoulX-Singer 3分鐘版：聽起來似講嘢，不是唱歌"></audio>
  <p class="song-demo__note">用戶原話：「聽到的是錄音的人聲不是唱歌。還有整首歌不是完整的原曲。」<a href="../../assets/audio/songdemo-01-soulx-3min.mp3">下載 MP3</a></p>
</figure>

**點解會似講嘢？** 我哋用 SoulX-SVC 做零-shot 音色轉換，但 SVC 係「**Timbre and Style Transfer**」——唔止換聲，仲會把 ref 的唱法一齊轉移。Jun 的 reference 是一段 **講話錄音**，所以模型把「講嘢感」搬去唱歌；再加上 YuE2 本身的唱法偏 talk-sung。兩個效應疊加，結果「歌詞有唱到，但唔係唱」。

期間試過 **SoulX-SVS**（直接跟音符唱）：用 SheetSage2 的旋律，再自己砌音素 metadata，一句歌詞塞入 96 個音，音節對唔準，最後只聽到「畢畢畢／彬彬彬」— 呢條路唔可靠。也試過把完整原曲砌成 5:01 粵語版；但 F2 整段副歌唱成「啊啊啊」，F5 部分唔清。**最後冇用。**

### 02｜SeedVC：第一次似唱歌，不再似講話

<figure class="song-demo">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">突破</span>
    <strong class="song-demo__title">SeedVC A/B：原唱 → Aya → Jun</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-09 19:40 · 31.19 秒 · SeedVC f0-condition</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-02-seedvc-ab.mp3" aria-label="SeedVC A/B 對比：原唱、Aya 日文、Jun 粵語"></audio>
  <p class="song-demo__note">SeedVC 用內容 + F0（原唱音高曲線）換聲，唔會搬講話的唱法過去。<a href="../../assets/audio/songdemo-02-seedvc-ab.mp3">下載 MP3</a></p>
</figure>

**點解呢條成功？** SeedVC 專做 singing voice conversion，`--f0-condition True` 強制保留原唱的音高曲線；即使 reference 是講話錄音，都會跟住原唱音符唱。這就繞過「SoulX-SVC 一轉就似講嘢」的死結。之後用 SeedVC 做出 `FULL_JUN_OFFICIAL.mp3`——5:01、跟完整官方歌詞；F1／F3／F4 三段唱對，F2 副歌失敗（變成「啊啊啊」），F5 只部分成功，所以只算半成品。

<figure class="song-demo">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">半成品</span>
    <strong class="song-demo__title">FULL_JUN_OFFICIAL.mp3 — 5:01 全首粵語</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-09 20:45 · 301.92 秒 · SeedVC（Jun）＋ YuE2 重編</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-05-full-jun-official.mp3" aria-label="5分01秒全首粵語官方歌詞版，部分段落唱錯"></audio>
  <p class="song-demo__note">1:02–1:30 的 F2 副歌變成「啊啊啊」；F5 尾副歌亦只部分成功。<a href="../../assets/audio/songdemo-05-full-jun-official.mp3">下載 MP3</a></p>
</figure>

### 03｜heartlib：唱得好好聽，但「唔似原唱」

<figure class="song-demo">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">FAILED</span>
    <strong class="song-demo__title">MEDLEY — Jun 粵語 → Aya 日文（heartlib 新旋律）</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-09 21:48 · 215.54 秒 · HeartMuLa / heartlib</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-03-heartlib-medley.mp3" aria-label="heartlib 日粵 Medley：新旋律，90% 不似原唱"></audio>
  <p class="song-demo__note">用戶評語：「聽了全部，完全有自己風格，90% 不相似原唱。我要似 60% 原唱。」<a href="../../assets/audio/songdemo-03-heartlib-medley.mp3">下載 MP3</a></p>
</figure>

**heartlib 係咩？** HeartMuLa 3B 是「歌詞＋tags → 生成全新歌」的 model，**唔支援 reference audio**；所以它只會生成新旋律，根本無法 cover《敢愛敢做》。它一分鐘的生成要幾分鐘，45 秒 demo 都超過 40 分鐘；就算 7 分鐘出了一首完整粵語（2:40）、3:04 日文版，因為旋律唔同，用戶直接否決。呢個係「模型好，但用錯場景」。

### 04｜MuLaCover：今次係「跟錯譜」，唔係模型唔得

<figure class="song-demo">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">FAILED</span>
    <strong class="song-demo__title">MuLaCover 慢版 — 4:55（同原曲速度）</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-10 06:21 · 294.86 秒 · MuLaCover＋SeedVC（Jun）＋Rubberband</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-04-mulacover-4m55.mp3" aria-label="MuLaCover 慢版 4分55秒：跟錯旋律，不像原唱"></audio>
  <p class="song-demo__note">它唱得返原詞，但音高旋律跟原唱唔對。<a href="../../assets/audio/songdemo-04-mulacover-4m55.mp3">下載 MP3</a></p>
</figure>

為了「似 60% 原唱」，改用 MuLaCover（真正跟 melody cover），又修好和弦重建、拉長 melody、換 Jun 聲。**攪咗一晚、render 142 分鐘後**，量 F0 相關系數竟然是 **−0.022**——即係根本冇跟個旋律。原因唔係模型：**SheetSage2 轉出嚟的 `melody_vocal.mid` 只有 48.1% 音符同原唱 ±1 半音內**。後來用 F0 直接追原唱人聲重寫旋律，準確度升到 **84.4%**（相關系數 0.348 → 0.985）。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">「跟原唱旋律」準確度：SheetSage2 轉譜 vs F0 重寫<span class="data-chart__sub">±1 半音內的音符命中率；同一段原唱人聲。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="48.1" style="--bar:57.00%"><span class="data-chart__label">SheetSage2 轉譜（舊）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">48.1%</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="84.4" style="--bar:100.00%"><span class="data-chart__label">F0 直接追原唱（新）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">84.4%</span></div>
  </div>
  <p class="data-chart__note">±1 半音命中率：48.1% → 84.4%；F0 相關：0.348 → 0.985。這是整晚最重要的一個「唔係 model 錯，係 input 錯」的發現。</p>
</figure>

12-10 06:23 用新旋律＋修好的 E major 和弦（`A–E–C#m–B–E`）開咗新 render，但當時已經開始 MV 製作，這個「最有希望」的版本沒有成為 final。

## 四、同場加映：被否決的其他風格同 AI 音樂

除咗上面幾條主線，我們仲試過幾個「唔同風格嘅版本」。最後冇揀佢哋，唔係因為 render 唔到，而係**人聽落唔好聽、太過改編、九唔搭八**。

| 風格／方向 | 用過什麼 AI | 為什麼沒有選 |
|---|---|---|
| 慢版 R＆B | YuE2 → SeedVC | 只有日文單聲版上線 |
| 柔和→激動 | YuE2 → SoulX-SVC | 3:00；依然似講嘢 |
| Rap R＆B | YuE2 → SoulX-SVC | 唱到；唱腔唔自然 |
| Aya×Jun 對唱 | heartlib → SeedVC | 新旋律，90% 唔似原唱 |
| 全首粵語 | SeedVC＋YuE2 | 5:01；F2 副歌「啊啊啊」 |
| 原速／更慢 | MuLaCover | 速度唔啱；4:55 版跟錯譜 |
| 全新歌 | HeartMuLa | 新旋律；太過改編、九唔搭八 |

版本檔名：`FULL_jp`／`FULL_yue`、`FINAL_DYNAMIC_3MIN`、`FINAL_3MIN_RAP`、`對唱版_AyaJun`、`FULL_JUN_OFFICIAL`、`MuLaCover_原速_2m38`／`慢版_4m55`／`更慢_5m47`、heartlib 日文 3:04／粵語 2:40。

仲有幾個 3 分鐘剪法：`FINAL_AyaJun_3min`（3:37）、`FINAL_3min_EXACT`（3:00）、`FINAL_3MIN_RAP`（3:00）、`FINAL_DYNAMIC_3MIN`（3:00）。全部都試過，但都係因為「唔好聽／唔似原唱」冇入 final。

<figure class="song-demo">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">FAILED</span>
    <strong class="song-demo__title">FINAL_3MIN_RAP.mp3 — 加入 Rap R＆B 的 3:00 版</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-08 19:32 · 180.00 秒 · YuE2 → SoulX-SVC · Rap R＆B＋編曲 break</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-07-3min-rap.mp3" aria-label="加入 Rap R＆B 的 3 分鐘版，最後沒有被選用"></audio>
  <p class="song-demo__note">有 Rap、有 break，但全首仍然係同一把 SoulX-SVC 的「講嘢」唱腔。<a href="../../assets/audio/songdemo-07-3min-rap.mp3">下載 MP3</a></p>
</figure>

<figure class="song-demo">
  <figcaption class="song-demo__caption">
    <span class="song-demo__verdict">FAILED</span>
    <strong class="song-demo__title">對唱版_AyaJun.mp3 — Jun 粵語 × Aya 日文</strong>
  </figcaption>
  <span class="song-demo__meta">2026-12-09 21:49 · 159.92 秒 · HeartMuLa／heartlib 新旋律＋SeedVC</span>
  <audio controls preload="metadata" src="../../assets/audio/songdemo-08-duet-aya-jun.mp3" aria-label="Aya 日文與 Jun 粵語對唱版：新旋律，最後沒有選用"></audio>
  <p class="song-demo__note">真正的雙聲合唱，時間軸也對得齊；但旋律係 heartlib 新寫的，用戶評語係「完全有自己風格，90% 不相似原唱」— 太過改編，否決。<a href="../../assets/audio/songdemo-08-duet-aya-jun.mp3">下載 MP3</a></p>
</figure>

### 有用過 vs. 冇用過

- **真正跑過（本地 GPU）**：SoulX-Singer（SVC／SVS）、YuE2、SeedVC、HeartMuLa／heartlib、MuLaCover、SheetSage2、Demucs、Rubberband、F0 音高追蹤。
- **有提過但冇用過**：**Suno** 只係原 YouTube 教學提到，2026-12-08 方案比較時亦只係選項；**Udio** 只係睇過資料。兩個都冇上傳、冇付款、冇生成。
- **有諗過但冇 train**：**RVC** 需要大約 5–10 分鐘乾淨人聲；當時手上只有約 60 秒，所以改用 zero-shot SeedVC。
- **其他 AI 音樂工具**（ACE-Step、MusicGen 等）：冇用過，不在這次實驗之內。

## 五、時間／成本：38 小時 35 分，HK$8 DSH

| 指標 | 數字 |
|---|---:|
| 由第一句要求到最後一次改動 | 12-08 15:48 → 12-10 06:23（**38 小時 35 分**） |
| DSH 回覆（兩個主 session） | 586 |
| DSH token 成本 | US$1.03 ≈ **HK$8.03** |
| 付費 video/image credits | **HK$0**（本地 GPU） |
| 模型 | SoulX-Singer、YuE2、SeedVC、HeartMuLa／heartlib、MuLaCover、SheetSage2、Demucs、Rubberband |
| 最終用嘅 version | `FULL_jp.mp3`、233.72 秒、12-08 17:48 |

- 時間是實際 session timestamp 的牆上時間，包括 render 等待／睡眠，**唔係有效工時**。
- DSH 以 official `deepseek-flash` peak／off-peak 價重算；本地 GPU 的電費、硬件、時間未計。
- 呢段時間在 12-10 00:07「全站製作成本公開」起計之前，所以 **HK$8 唔包在全站 HK$4,700 內**。全站其後仲有其他 DSH token 成本。
- 數字來自 `song/PLAN.md`、session log 同 audio metadata；demo 檔全部由原檔直接 copy，沒有改聲。

## 六、如果讀者想自己試：最省錢的 step-by-step

1. **先做 30 秒 pilot**：唔好一開波出 4 分鐘全曲。先拿 30–45 秒，驗 2 件事：聲音像不像、唱法是不是一回事。
2. **先分軌**：Demucs `htdemucs_ft` 抽 vocals + no_vocals。
3. **改歌詞後對音符**：日文要用 mora 數對旋律；廣東話要留意音調。唔好將 45 個字平均塞入 100 個音。
4. **選對 SVC**：用 SeedVC 這類 **f0-conditioned** 方法，保留原唱音高；reference 用「唱歌」唔好用講話（SoulX-SVC 的教訓）。
5. **驗證旋律**：跑 SheetSage2 之後，最好用 F0 直接追原唱對一次；唔好盲信轉譜（今次 48.1% → 84.4% 的分別）。
6. **一次只改一個 dimension**：聲音→歌詞→節奏→結構。唔好同時換 model、換編曲、換歌詞——唔會知邊樣出事。
7. **用 ASR / 聽**：每段都要 ASR 驗歌詞 & 你真係聽一次。似講嘢／亂唱，唔好用「之後再修」做理由。
8. **留後手**：寫低 model、seed、F0 shift、BPM、ref、version 時間；今次如果冇記錄，唔會知係轉譜錯。
9. **夠好就停**：最終用咗的 `FULL_jp` 唔完美，但它在 MV 時間表上，而且完整唱到 3:53.7。完美可以再追，shipping 要決斷。

**最重要的一句：** 如果一開始就 follow 錯譜，後面幾多 model、幾多小時都會越好聽越唔似。**先驗 input，再買 GPU 時間。**

<a id="voice-origin"></a>

## 最後：最終女聲從何而來？

一句話：**最終《雨の街で》嗰把女聲，係 YuE2 生成的合成女聲；唔係真人錄音、唔係林子祥原唱改聲，也唔係用 Aya 的 reference 聲線 clone 出嚟。**

| 聲音 | 來源 | final？ |
|---|---|---|
| **final 女聲** | YuE2 `full_jp` | ✅ 就係 `FULL_jp.mp3` |
| Aya 聲線 | `aya1-4.wav` 9.14 秒日文講話 | ❌ SeedVC 實驗 |
| Jun 聲線 | 約 15 秒粵語 reference | ❌ SVC／對唱實驗 |
| 林子祥原唱 | 1987《敢愛敢做》原曲 | ❌ 只係旋律來源 |

Aya 的 reference 原檔是 `stepbystep/v4/audio/aya1-4.wav`（9.14 秒日文講話）；Jun 的 15 秒 reference 是 `jun_dub/jun_ref_dn.wav`。兩個都只在 SVC 實驗出現過，冇入 final。

**點樣生出嚟？** 12-08 17:48 那一次 YuE2 run，我哋將完整日文歌詞 `full_jp.txt` 和整首 ABC 旋律 `full_68.abc` 交給 YuE2；style 寫住：

> Japanese, slow R&B ballad, 68 BPM, Rhodes electric piano, warm sub bass, half-time drums, **intimate female vocal**, rainy night, emotional

命令重點：`--cot melody --low-vram --quantization fp8 --budget 8000 --seed 42`。YuE2 用 **420.9 秒**生成 **233.7 秒**的歌，人聲和伴奏一齊出（`completed 233.7s audio`）。全程**冇任何 voice reference**、冇揀「用某個真人把聲」；女聲只是 style 裡的 `intimate female vocal`，由模型自己生成。這個 17:48 的 `FULL_jp.mp3` 之後沒有再被 SeedVC、SoulX 或其他聲線換走，所以它就是 MV 聽到的那把聲。

**所以「糖糖」的唱歌聲音是什麼？** 在這個 project 裡，她的最終唱歌聲線就是這個 YuE2 女聲；不是另一個配音員或聲庫。注意：AI 模型當然用大量資料訓練，我們不能憑此判斷模型內部模仿了誰，也不能當作任何真人的授權或法律保證；這篇只如實交代**我們輸入過什麼**：歌詞、旋律、style 和 seed。

[看《雨の街で》52 鏡初稿的完整製作](../rainy-street-mv-breakdown/) · [看 8 段生成 prompt](../rainy-street-generation-prompts/) · [全站製作成本公開](../site-production-costs/) · [點樣用 DSH 做 previz](../previz-blender-threejs-dsh/)
