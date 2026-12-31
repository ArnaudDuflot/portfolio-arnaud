# Arnaud Duflot : Executive Portfolio Deck (Source Markdown)

Master editable content for [deck-arnaud-duflot.html](file:///Users/arnaud/Desktop/portfolio-arnaud/deck/deck-arnaud-duflot.html) -> exported to [deck-arnaud-duflot.pdf](file:///Users/arnaud/Desktop/portfolio-arnaud/assets/deck-arnaud-duflot.pdf) (`16:9` widescreen, Warm Oat Paper + Forest Ink, `$0` tooling, zero Gamma dependency).

Last synced: Q1 2027 (cross-audited 1:1 with `https://arnaudduflot.com/`, CV PDF, and LinkedIn).

---

## Slide 1 : Cover
- **Title:** I take 50-minute manual processes and turn them into one-command pipelines.
- **Role:** AI Product Manager, AI Product Builder & Product Operations
- **Summary:** Product Builder & Founding Product Ops inside the 5-person core team at HelloBible (OpenAI consumer app: voice AI, memory chat, camera vision; `<2K` to `10K+` peak DAU, `45K` MAU). I combine BigQuery SQL analytics, production AI workflows, and deterministic evaluation systems.
- **Proof pills:** HelloBible AI-Native · 45K MAU · 901,413 BigQuery User Records · Local LLM Eval Harness ($0/tok) · Paris · Remote EU/US · Switzerland
- **Links:** `https://arnaudduflot.com/` · `duflot.arnaud@proton.me` · `linkedin.com/in/arnaudduflot`

## Slide 2 : Executive Snapshot
- **Independent AI Product Builder (Aug 2026 to Present · Paris):** Local Gemma 4 12B sourcing & Gmail sync harness (`$0/tok`, 48 n8n nodes, 30-job Golden Set + 85 unseen audit), solo multi-tenant MVP BienVu (Next.js 16 + MongoDB), 4-band confidence triage prototype, and 2026 Gozem production ML post-mortem.
- **HelloBible (Feb 2025 to Jul 2026 · Core Team of 5):** OpenAI-powered consumer mobile app (`<2K` to `10K+` peak DAU, `45K` MAU, `>50%` WAU/MAU, `~20%` W5). Owned multimodal pre-release QA (`~75` builds gated), paywall margin checks, localization & VoC pipelines, Zendesk support ops, and weekly KPIs.
- **Broke & Abroad (Mar to Sep 2024 · Paris):** Founding PM & Chief of Staff (5 engineers). Authored full product test plan, scoped AI chatbot architecture, monitored GA and Stripe checkout funnels.
- **Gozem (May to Jul 2023 · Cotonou):** Data Scientist Intern, Central Data Team. Extracted `901,413` BigQuery SQL user records, benchmarked 6 Python ML churn models (`0.85` AUC / `0.87` F1 Random Forest), ran Giskard checks.
- **Education:** MSc in Financial Data Intelligence (2023) & Grande École Master in Management (2022), Rennes School of Business · CPGE ECE (2020).

## Slide 3 : Case 1 : HelloBible AI Product Ops (~75 Releases)
- 4 pillars: `01 Pre-Prod & Prompt Ops` (model/voice toggles, prompt rollback backups, tone guardrails) -> `02 Voice, Memory & Camera AI` (voice latency, multi-session memory recall, camera vision chat) -> `03 Model Eval & Paywall Margin` (RevenueCat free-quota paywall QA, Kimi vs. OpenAI eval spec -> stayed on OpenAI on French reliability, OpenAI/AWS/SaaS cost tracking) -> `04 Content QA & Release Gate` (AI audit on `1,200` quiz questions, fallback plan unblocking, 30-path Sheet matrix, `$0` QA SaaS).
- Retention strip: Protected HelloBible's core retention loop (`>50%` WAU/MAU, `~20%` Week-5 retention across `45K` MAU) across `~75` weekly iOS/Android releases.

## Slide 4 : Case 2 : Local AI Job Sourcing Harness & Golden Dataset (2026)
- Architecture: 2 local n8n workflows (`28`-node sourcing + `20`-node Gmail reply sync) running local `Gemma 4 12B` on Apple M4 24 GB (`$0/token`) behind a strict JS verbatim quote gate, selective 30-day rejection cache, and fail-loud alerts.
- 3-model local benchmark on 30 full ATS postings: `Gemma 4 12B v2` (`30/30` JSON, `12/12*` recall, `0` FP) vs `Gemma 4 12B v1` (`28/30`, 2 TO, `42.9%` `6/14*`) vs `Inkling 2 Mini` (`21.4%` `3/14`) vs `Qwen3.5 4B` (`75%` precision, `21.4%` `3/14`). Ground truth corrected `14 -> 12` after auditing 2 listings where v1 was right.
- Unseen reality & impact: 85 live unseen postings surfaced 5 new FP classes; Run 2 dropped `-62%` to `14.3 min` (`124` cached skips); converted 2 of the first 6 targeted applications into HR interviews (consumer social & music-tech scale-ups; `<15h` and Day+2 turnaround).

## Slide 5 : Case 3 : HelloBible Automated Localization Pipeline
- `192` localized reading plans generated (`97` NL, `94` EN, `1` ES pilot; `~128 to 160h` saved, `~50x` faster, `~€40/mo`).
- Standalone Node.js pipeline automating HelloBible's authorized YouVersion Partner Portal workflows (`DeepL Pro` + `Bible.com APIs`) across `103` French source plans with deterministic Scripture placeholders.
- Governance & QA locks: paused bulk submission after human reviewers caught source formatting drift, locked `14` published EN plans against overwrites, patched `80` EN plans (`7/8` tracked live as of June 10, 2026), and added `5` automated HTML/attribution invariants.

## Slide 6 : Case 4 : Voice of Customer AI & $0 Support Triage
- **VoC (`~$2` batch API cost, Python + Claude Haiku):** `3,841`-signal Jan 2026 baseline audit across 4 channels (exposing 4-source tablet/audio convergence, iOS VoiceOver issues, and `125` post-payment sync failures, prioritizing auth & payment reliability), then automated monthly classification of `2,020` verbatims (`1,703` LLM calls) into `27` themes.
- **Support Triage (`$0/mo`, self-hosted n8n + JS):** Gmail-to-Zendesk migration (`2,687+` tickets, `80%` macro-automated) + workflow scanning Zendesk every 12h against a monthly RevenueCat export to auto-tag `383` paying subscribers (`~14%`) into a live Premium Clients queue (`323` active).

## Slide 7 : Case 5 : Gozem Churn Prototype (2023) & 2026 Production Audit
- BigQuery SQL pipeline: `901,413` rows (`900,614` distinct IDs) -> `28,741` Lomé buyers -> `n = 5,749` untouched holdout (`74.64%` majority baseline).
- Canonical holdout benchmark (`gozem-churn-prediction.mdx`): Majority Baseline (`74.6%` / `0.50` / `0.85`), Random Forest (`81.2%` / `0.85` / `0.87`), Tuned Decision Tree (`79.8%` / `n/r` / `n/r`), SVM Poly deg-3 (`75.8%` / `n/r` / `n/r`), Logistic Regression (`70.4%` / `0.78` / `0.77`).
- 4 production fixes audited in 2026: Point-in-time freeze (never zero-fill missing cancellation dates), overfitting & SMOTE leakage removal (`99%` train vs `81%` test), probability calibration, causal uplift A/B test.

## Slide 8 : Case 6 : Solo 0-to-1 Velocity & R&D Prototype
- **BienVu (Next.js 16, MongoDB, Vercel, n8n):** Solo 0-to-1 full-stack velocity (4 views, 10 screens, `938 ms` spam-filtered quote alerts, live pre-pilot, 0 paying clients yet).
- **Feedback Triage Engine (R&D Prototype, Not Live):** 4 explicit confidence routing bands (`<0.60` human review + eval dataset feed; `0.60 to 0.79` standard queue; `>=0.80` P1/P2 standard queue; `>=0.80` P0 auto-escalate Linear in `<250 ms` benchmark).

## Slide 9 : How I Operate & Core Stack
- `01 Deterministic Code for Accuracy, AI for Messy Edges`
- `02 Evaluate on Real Data & Golden Sets First`
- `03 Full Loop Ownership: Insight to Shipped Tool` (ship a lean Week-1 prototype to de-risk scope before committing engineering sprints)
- Stack: Product & Analytics · AI, Code & Automation · Data & Quantitative ML.

## Slide 10 : Contact
- `Let's talk about your next AI Product & Ops hire.`
- Paris-based (CET/CEST · daily US East overlap), fluent English & French, available immediately for full-time roles (Paris, Remote EU/US, or Switzerland) and international contractor engagements.
- Clickable links: `https://arnaudduflot.com/` · `https://arnaudduflot.com/assets/cv-arnaud-duflot.pdf` · `duflot.arnaud@proton.me` · `linkedin.com/in/arnaudduflot`
