---
title: "《雨の街で》最終歌曲係點煉成？失敗版本逐個聽"
slug: "song-production-failed-versions"
date: "2026-12-22"
order: 10
category: "音樂製作"
tags: ["歌曲製作", "YuE2", "SeedVC", "heartlib", "MuLaCover", "失敗紀錄"]
cover: "assets/images/song-final-making-cover-1600.webp"
coverAlt: "《雨の街で》歌曲製作全紀錄的波形封面：38 小時 35 分、US$1.03 DSH、本地模型 HK$0 credits。"
summary: "一首 3 分 53.7 秒的歌，背後是 SoulX-Singer、YuE2、SeedVC、heartlib、MuLaCover 等一連串失敗和半完成品：哪個唱到？哪個似講嘢？哪個跟錯旋律？38 小時、US$1.03 DSH、0 credits，逐個版本聽。"
topicCost: "約 HK$8"
topicCostDetail: "DSH 586 replies ≈ US$1.03；本地 GPU、0 credits；時間 12-08 15:48→12-10 06:23（38 小時 35 分）"
topicCostTip: "最省錢：先做 30 秒 A/B 聲音 test，唔好一晚花 38 小時才發現旋律轉譜錯。先驗 F0／melody，再驗唱法，最後才跑全曲；呢次全用本地模型，無 paid credits。"
seoTitle: "《雨の街で》最終歌曲係點煉成？失敗版本逐個聽｜糖糖教室"
faq:
  - q: "最後真正用邊個版本？"
    a: "《雨の街で》 MV 用 song/full/FULL_jp.mp3，3 分 53.72 秒。這是 YuE2 在 12-08 生成的日文女聲版。它唔係最初計劃的 Aya 日文＋Jun 粵語＋Rap 對唱，也沒有 Pre-Chorus、Bridge 和 Rap；但係 12-10 00:26 真正開始拍 MV 時，放上時間線的就是這一條。"
  - q: "邊個方法證明條路唔得？"
    a: "SoulX-SVC 用講話 ref 會把講話質感一齊搬去唱歌，出嚟似講嘢；SoulX-SVS 用自製音符／音素，音節對唔準，出嚟亂唱；heartlib 唔支援 reference audio，只會生成新旋律，所以 90% 唔似原唱；MuLaCover 唱得返原詞，但 SheetSage2 轉譜有一半旋律錯，跟錯譜就點都唔似。"
  - q: "今次用了幾多錢和時間？"
    a: "由 12-08 15:48 第一句要求到 12-10 06:23 最後一次改動，牆上時間 38 小時 35 分；兩個主 session 共 586 個 DSH 回覆，按 deepseek-flash 官方 token 價計 US$1.03≈HK$8.0。所有聲音模型（YuE2、SeedVC、SoulX、heartlib、MuLaCover、SheetSage2）都係本地 GPU，無用 Higgsfield credits；未計電費和硬件。這是在 12-10 00:07 全站成本起計之前，所以唔包在 HK$4,700 內。"
  - q: "如果要我再試，最值得試邊條？"
    a: "用 F0 直接追原唱人聲重寫的旋律：±1 半音命中率由 SheetSage2 的 48.1% 升到 84.4%，F0 相關系數 0.348→0.985。12-10 06:23 已經開咗新 render，但未等到結果就已開始 MV，所以沒有成為 final。呢條係最有根據的下一版。"
  - q: "我自己想試，最省時間的順序是？"
    a: "先 30 秒：Demucs 抽人聲 → 用 SeedVC 的 f0-condition 驗聲音；用 F0／旋律檢查有沒有跟對原唱；再跑 1 段完整 verse 的歌詞。呢三關都過，才跑全首 3–5 分鐘。唔好一開波就 render 全曲，然後才發現風格或 melody 錯。"
---

> **最後上線嘅《雨の街で》音軌：`song/full/FULL_jp.mp3`，3:53.72。**
> 佢唔係最初計劃嘅「Aya 日文＋Jun 粵語＋Rap 對唱」，亦唔係 4:55 原曲完整結構。佢係試完一輪又一輪之後，12-10 00:26 真正開始拍 MV 時放上時間線的版本。

這篇是一個「失敗版本展覽」：由 12 月 8 日 15:48 第一次講「用 aya 同 jun 把首歌改成慢版 R&B」，到 12 月 10 日 06:23 最後一次改動，中間用過 8 個方法、做過 6 個以上半成品。**所有 demo 都可以播放**，唔好淨係睇結論。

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
2. 原始方向：**99 BPM 港式流行 → 68–72 BPM 慢版 R&B**；加 808、half-time snare、電鋼琴、雨聲；最後副歌前加 Rap R&B。
3. 第一次 30 秒測試 `PILOT_RB_30s` 是用 Demucs 分軌 + 拉慢，再做一個 43.85 秒 demo。方向可行，但只係「改編」；人聲音色、完整歌詞、Rap 全部未解決。
4. **第一個關鍵決定：唔可以一次過改太多。** 之後每次只試一樣：先換聲 → 再對歌詞 → 再對節奏 → 再對結構。

## 二、失敗版本逐個聽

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

## 三、時間／成本：38 小時 35 分，HK$8 DSH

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

## 四、如果讀者想自己試：最省錢的 step-by-step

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

[看《雨の街で》52 鏡初稿的完整製作](../rainy-street-mv-breakdown/) · [看 8 段生成 prompt](../rainy-street-generation-prompts/) · [全站製作成本公開](../site-production-costs/) · [點樣用 DSH 做 previz](../previz-blender-threejs-dsh/)
