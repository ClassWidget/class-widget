# Class Widget — 開發規則

規格：[PLAN.md](PLAN.md)　進度：[TODO.md](TODO.md)　語言：回覆一律繁體中文

## 開工前
- 每次實作前確認使用者已**暫停 OneDrive 同步**（專案位於 OneDrive 資料夾內）。
- 只做使用者核准的階段；做完一個階段給使用者驗收，再進下一階段。

## 分工（省時、省 token）
| 角色 | 模型 | 負責 |
|---|---|---|
| 企劃/調度 | Opus（主對話） | 拆解任務、寫任務規格、架構與安全設計（加密、Rules）、整合、更新 TODO.md |
| 實作 | Sonnet 子代理（`general-purpose`, model `sonnet`） | 依規格寫程式與測試 |
| 搜尋/定位 | Haiku 子代理（`Explore`, model `haiku`） | 找程式碼位置、查套件文件與版本、查授權 |
| 驗證 | 另開 Sonnet 子代理（不可是寫程式的同一個） | 跑 lint / typecheck / test / build，對照規格檢查 diff |

**任務規格必備**：目標、要改/新增的檔案路徑、介面定義、驗收條件、不要碰的範圍。
**回報格式**：只回報「改了哪些檔案 + 測試結果 + 未完成或疑慮」，不貼完整程式碼。
**省 token**：
- 檔案不重疊的任務並行派發。
- 小任務合併成一個代理執行。
- Opus 不重讀子代理已驗證過的檔案。
- 加密、Security Rules、金流相關程式由 Opus 親自審查。

## Skill 使用原則
1. 只用**已安裝**的 skill；要安裝新 skill，先審查來源與內容（SKILL.md、腳本），經使用者同意後才裝。
2. 只在對應階段**需要時**才載入，不預先套用。
3. 不得讓流程變繁瑣：同一件事只用一個 skill；能用一般做法完成的就不用 skill。

| 階段 | 時機 | Skill |
|---|---|---|
| P1 | 實作 Google 登入 | `firebase-auth-basics` |
| P1 | 建立資料模型與查詢 | `firebase-firestore` |
| P1 | 撰寫 Security Rules | `firestore-rules-creation` |
| P1 部署前 | 檢查 Rules 安全性 | `firebase-security-rules-auditor` |
| P2+ | 設計大屏與教師端介面 | `interface-design` |
| P2+ | 抽籤、計時、加分的儀式感動畫 | `animate` |
| P4 | 座位表拖拉與旋轉 | `gestures` |
| P7 | 撰寫兩端連動 E2E 測試 | `playwright-best-practices` |
| 階段完成 | 審查程式碼 | `/code-review`（由使用者觸發，或 Opus 判斷涉及安全時） |

## 程式碼規範
- TypeScript strict；UI 字串一律走 i18n（`zh-TW`、`en`），不寫死在元件裡。
- 個資只能經過 `src/crypto/` 存取；方案限制集中在 `src/plan/limits.ts`。
- 任何金鑰、service account、`.env*` 都不准 commit（repo 是公開的）。
- Repo 公開但保留所有權利：不加開源 LICENSE。
