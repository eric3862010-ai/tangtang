---
title: "製作成本公開：這個網站所有內容，大約花了 HK$4,570"
slug: "site-production-costs"
date: "2026-12-22"
order: 8
category: "製作紀錄"
tags: ["製作成本", "Higgsfield", "Credits", "透明度", "香港"]
cover: "assets/images/film-poster-1600.webp"
coverAlt: "《雨の街で》完成版劇照：糖糖撐著透明傘，在雨夜抬起頭；本頁公開全站製作成本。"
summary: "截至 2026-12-22：全站用咗約 13,235 Higgsfield credits（HK$4,412）＋ DSH／DeepSeek API 約 HK$157（3.42B tokens），合計約 HK$4,570。逐項說明文字、Blog、影片、圖片同 previz 的製作費。"
topicCost: "約 HK$4,570"
topicCostDetail: "Higgsfield 13,235 credits≈HK$4,412 + DSH≈HK$157 · 全站（包括試錯）"
topicCostTip: "你只需要記 3 個省錢數字：480p 30 秒 90 credits≈HK$30；Starlight 4K +99≈HK$33；1080p 480 credits≈HK$160。試完 prompt 才加大 resolution。"
seoTitle: "製作成本公開：全站內容約 HK$4,570｜糖糖教室"
faq:
  - q: "係唔係即係我真係用銀行過咗 HK$4,570？"
    a: "不是銀行帳單。HK$4,570 是估算：Higgsfield credits 約 HK$4,412（由 2026-12-10 至 12-22 的帳戶結餘差額、實際 job 收費重建），加上 DSH／DeepSeek API token 約 HK$157（3.42B tokens，按官方 peak/off-peak 價逐筆計）。期內 Higgsfield 入帳約 HK$5,200，已用約 HK$4,570，其餘 2,628.48 credits 留在帳戶。"
  - q: "有冇計 DSH 成本？有冇計人工、時間或電腦電費？"
    a: "DSH 成本有計：2026-12-10 00:00 至 12-22 01:27 的 DeepSeek API token 用量，按官方 deepseek-flash 價目重算約 US$20.17＝HK$157.35，已加入總額。沒有計 Adobe、CapCut 其他月費、人工、時間、硬件、稅、匯率及信用卡手續費，也沒有計開工前或 2026-12-22 01:27 之後的支出。"
  - q: "點解文字、Blog 同圖片寫 HK$0？"
    a: "意思不是它們沒有價值，而是沒有另外以件計的 Higgsfield generation 費。文字與 Blog 的 DSH token 成本已經計入上面的 HK$157；大部份圖片是完成版影片抽格、縮圖或本地程式的版面。已包含在內或沒有另外付款的，就會標 HK$0 新增或『已包』。"
  - q: "點解唔可以逐項加出一條精確的 HK$ 數？"
    a: "因為同一個 credits pool 同時支付多個 resolution、多次重試和失敗的 take，官方記錄不是按每段 final 片段分開出單。我哋用實際結餘差額計總數，再列明沒獨立收費的類別；不會假稱有精確的逐件 invoice。"
---

> 這個網站所有內容——文字、Blog、影片、圖片——加埋，截至 **2026-12-22 01:27 HKT**，大約用了 **HK$4,570**：Higgsfield 約 HK$4,412 ＋ DSH（DeepSeek Harness）背後的 DeepSeek API token 約 HK$157。

> **每篇文章頂部都有「本篇主題成本」**：該篇教學涉及的實驗花了幾多 HK$、credits 同最省錢做法。嗰個是該主題的參考數字，會同全站總額重疊；唔可以逐篇相加。各篇卡片未分攤 DSH；DSH 已在全站總額用一筆 HK$157 計。

## 一句話答案

| 項目 | Credits | 約 HK$ |
|---|---:|---:|
| 期初結餘（2026-12-10 00:07） | 321.98 | 約 HK$107 |
| 期內入帳（4 次結餘增加） | +15,541.77 | 約 HK$5,181 |
| 期內用咗（影片／圖片 generation） | −13,235.27 | **約 HK$4,412** |
| 期末結餘（2026-12-22 01:27） | 2,628.48 | 約 HK$876 |

- 起計：**2026-12-10 00:07 HKT**（《雨の街で》MV 開工）至 **2026-12-22 01:27 HKT**。
- 換算：**75 credits ≈ HK$25**（1 credit ≈ HK$0.333）——用家之前實際用過的估算，亦和 Higgsfield Ultra 約 US$129／3,000 credits 嘅每 credit 價位大致相符。
- 「期內入帳」是從帳戶結餘差額重建（4 次上升），不是信用卡月結單。未計稅、外幣手續費、優惠、退款和其他工具月費。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">Credits 帳：入帳、用咗、剩返<span class="data-chart__sub">同一條比例尺，Credits。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="321.98" style="--bar:2.07%"><span class="data-chart__label">期初結餘（12-10）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">321.98</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="15541.77" style="--bar:100.00%"><span class="data-chart__label">期內入帳（4 次）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">15,541.77</span></div>
    <div class="data-chart__row" data-value="13235.27" style="--bar:85.16%"><span class="data-chart__label">期內用咗</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">13,235.27</span></div>
    <div class="data-chart__row" data-value="2628.48" style="--bar:16.91%"><span class="data-chart__label">期末結餘（12-22）</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">2,628.48</span></div>
  </div>
  <p class="data-chart__note">期內用咗約等於入帳 85%；期末仍有 2,628.48 credits 未用。換算：75 credits ≈ HK$25，即約 HK$4,412 已用。</p>
</figure>

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">30 秒單價：邊個 resolution 最貴？<span class="data-chart__sub">Credits per 30 秒（Seedance 2.5）；Topaz upscale 與 4K native 分開睇。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="90" style="--bar:10.71%"><span class="data-chart__label">480p</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">90 credits ≈ HK$30</span></div>
    <div class="data-chart__row" data-value="480" style="--bar:57.14%"><span class="data-chart__label">1080p</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">480 credits ≈ HK$160</span></div>
    <div class="data-chart__row" data-value="840" style="--bar:100.00%"><span class="data-chart__label">4K native</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">840 credits ≈ HK$280</span></div>
    <div class="data-chart__row" data-value="99" style="--bar:11.79%"><span class="data-chart__label">Starlight 2.5 upscale</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">99 credits ≈ HK$33</span></div>
    <div class="data-chart__row" data-value="16" style="--bar:1.90%"><span class="data-chart__label">Topaz Video standard</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">16 credits ≈ HK$5</span></div>
  </div>
  <p class="data-chart__note">同一條片、同一個 30 秒：4K native 係 480p 的 9.3 倍 credits；Starlight upscale 只需 99 credits。</p>
</figure>

## 第二筆 AI 成本：DSH／DeepSeek API，約 HK$157

上面的 HK$4,412 只是 Higgsfield credits。全站還有一筆 **DSH（DeepSeek Harness）背後的 `deepseek-flash` API token 成本**。用同一個期間（2026-12-10 00:00–2026-12-22 01:27）的 session usage，按官方價逐個 assistant 回覆計：

| DSH 用量 | 數值 |
|---|---:|
| assistant usage records | 8,388 |
| uncached input tokens | 19,225,559 |
| cache read tokens | 3,390,795,646 |
| output tokens | 6,468,938 |
| 總 tokens | 3,416,490,143 |
| peak / off-peak records | 1,600 / 6,788 |
| 估算成本 | **US$20.17 ≈ HK$157.35** |

- 官方 `deepseek-flash` 價（USD／1M tokens）：cache hit 0.003（off-peak）／0.006（peak）；cache miss 0.15／0.30；output 0.60／1.20。
- Peak = 星期一至五 09:00–12:00、14:00–18:00 HKT；其他時間（包括周末）off-peak。按每條 usage record 的時間分類。
- 成本構成：cache read US$11.78 ＋ cache-miss input US$3.55 ＋ output US$4.84 ＝ US$20.17。cache 佔 prompt tokens 99.44%。
- 這是按實際 usage 和官方價目重算的估算，不是銀行或 DeepSeek 的正式帳單；未計任何 bonus／折扣。

<figure class="data-chart" data-chart>
  <figcaption class="data-chart__title">全站主要 AI 成本：Higgsfield vs DSH<span class="data-chart__sub">同一期間、同一條 HK$ 比例尺。</span></figcaption>
  <div class="data-chart__bars">
    <div class="data-chart__row" data-value="4411.76" style="--bar:100.00%"><span class="data-chart__label">Higgsfield credits</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">約 HK$4,412</span></div>
    <div class="data-chart__row data-chart__row--alt" data-value="157.35" style="--bar:3.57%"><span class="data-chart__label">DSH／DeepSeek API</span><span class="data-chart__track" aria-hidden="true"><span class="data-chart__fill"></span></span><span class="data-chart__value">約 HK$157</span></div>
  </div>
  <p class="data-chart__note">DSH 成本約等於全站總額的 3.4%。兩筆合計：HK$4,411.76 ＋ HK$157.35 ＝ <strong>約 HK$4,569</strong>（圓整做約 HK$4,570）。</p>
</figure>

### Previz 製作成本：HK$0 工具費

- **Blender 5.3**：免費開源，本機 Workbench render，0 credits。
- **three.js r169 + Puppeteer + Chrome**：免費／開源，本機 render，0 credits。
- 首次 Blender（12 秒）同 three.js（207.7 秒）previz 的 DSH token 成本 ≈ HK$1.5 ＋ HK$1.3；已經包含在以上 HK$157，不重複加。
- 時間成本另計：首次分別 **17 分 12 秒** 同 **27 分 06 秒**；詳見[〈Previz 點做？Blender vs three.js 時間、成本＋DSH 設定〉](../previz-blender-threejs-dsh/)。

## 這筆錢包括了什麼？

| 內容 | 是否已計入？ | 說明 |
|---|---|---|
| **《雨の街で》16:9 完成版** | 已包在 HK$4,570 內 | 最大支出：8 段 Seedance 2.5、4K native、480p＋Starlight 2.5、多次重試與重新生成。 |
| **初稿（52 鏡・3:53.75）** | 約 HK$300 | 早期約 900 credits 的 HappyWan 1080p 生成；是舊製作紀錄的估算。 |
| **9:16 完整版 MV** | **HK$0 新增** | 由完成版 4K 母片再構圖、剪接；你後期製作，沒有再買 video generation credits。 |
| **75 秒 9:16 精華** | **HK$0 新增** | 由完成版 4K 母片 2:40–3:55 剪出。 |
| **所有 previz／對比片／upscale 測試片** | 已包在 HK$4,570 內 | 剪自已經生成嘅素材；沒有為公開網站另外收費。 |
| **Blender／three.js previz 製作** | **HK$0 工具費** | 兩個工具都免費、本機 render、0 credits；DSH token 已計入上面 HK$157。詳見新文章。 |
| **所有 Blog 圖片、劇照、封面、poster、OG 圖** | **HK$0 新增** | 由完成版影片抽格、縮圖、改 9:16，或用本地程式排版；冇另叫一次 AI 圖。 |
| **角色設定圖、refs、首幀** | 已包在 HK$4,570 內 | 期間用過嘅圖片 generation 一同在 Higgsfield credits 支付，冇逐張出 invoice。 |
| **所有 Blog 文字、網站文案、About、UI 文字、程式** | **已計入 DSH HK$157** | 由 DSH 協助整理、寫作及編程，冇另扣 Higgsfield credits；DSH token 成本已包括。 |
| **網站本身** | **HK$0 平台費** | GitHub Pages 靜態 hosting、Cloudflare；域名等其他費用冇紀錄，不計。 |

> 「HK$0 新增」唔代表免費生產：佢表示嗰件內容**沒有另加一筆**，或者直接包含在上述的總製作費內。這樣列法是為了避免把同一筆 credits 重複計幾次。

## 這筆錢包括多少嘗試、失敗、重試？

好多。**HK$4,570 不是 8 段最終片段的標價**：它還包括幾十個候選 take、4K／1080p／480p 測試、Topaz standard／Starlight 2.5／Lanczos／ReCaVSR 測試、role/setting images、寫字卡同其他最後無用的版本。

幾個實際價錢（30 秒，不含其他手續費）：

| 項目 | Credits | 約 HK$ |
|---|---:|---:|
| Seedance 2.5 480p | 90 | 約 HK$30 |
| Seedance 2.5 1080p | 480 | 約 HK$160 |
| Seedance 2.5 4K | 840 | 約 HK$280 |
| Topaz Video standard upscale | 16 | 約 HK$5 |
| Starlight Precise 2.5 upscale | 99 | 約 HK$33 |
| A0 4K native vs 1080p vs 480p→Starlight 比較（三條） | 840 + 480 + 189 = 1,509 | 約 HK$503 |

## 怎樣計出來？

用 Higgsfield 帳戶 status snapshots 的結餘差額重建：

- 期初 321.98；期內 4 次入帳加總 15,541.77；期末 2,628.48。
- `321.98 + 15,541.77 − 2,628.48 = 13,235.27 credits`
- `13,235.27 × HK$25 ÷ 75 = HK$4,411.76`

資料來源：實際 job 記錄及畫面內的成本 flags（例如 Seedance 2.5 4K 30 秒 = 840 credits、Starlight Precise 2.5 = 99 credits）；Higgsfield 公開價目可作 cross-check。這個頁面的數字是「截至該時間的估算」，不是會計審計報告。

## 未計入

- 稅、信用卡外幣手續費、匯率波動、優惠、退款。
- Adobe 或其他軟件／AI 月費、CapCut、其他工具訂閱——DSH 已計，其他未計。
- 寫作、設計、剪接、重試所花的時間；本地電腦的電費與硬件。
- 2026-12-10 之前或 2026-12-22 01:27 之後的支出。

[4K native 一定最清？A0 質素目視比較](../native-4k-vs-starlight-a0/) · [8 段生成設定](../rainy-street-generation-prompts/) · [完整製作指南](../ai-mv-production-guide/)
