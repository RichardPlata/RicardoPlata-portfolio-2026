# Financial Intelligence: asset manifest

Source: the Financial Intelligence demo, built from `RichardPlata/financial-intelligence` (`main`, commit `123bb56`), served locally and captured with Playwright (Chromium). Real screens and data from the demo, nothing fabricated.

## Screenshots (PNG, 2× scale of a 1440 px wide layout)

| File | Resolution | Size | Shows |
|---|---|---|---|
| `01-overview-light.png` | 2880×3404 | 638 KB | Overview, full dashboard: KPIs, Financial evolution chart, Key insights, Recent transactions. |
| `02-transactions-light.png` | 2880×1956 | 449 KB | Transactions: search, Category/Type filters, ledger table with status. |
| `03-income-expenses-light.png` | 2880×3160 | 523 KB | Income & Expenses: weekly bars (partial period hatched), period comparison, category breakdowns. |
| `04-cash-flow-light.png` | 2880×2418 | 500 KB | Cash Flow: balance history + 30-day projection with Estimate labels, assumptions, related links. |
| `05-insights-detail-light.png` | 2368×770 | 195 KB | Closer view of the three Key insights cards with their evidence figures and links to the supporting screens. |
| `06-overview-dark.png` | 2880×3404 | 642 KB | Overview in the dark theme. |
| `07-cash-flow-dark.png` | 2880×2418 | 502 KB | Cash Flow in the dark theme, with the Estimate badges. |
| `08-insights-light.png` | 2880×3904 | 836 KB | Extra: Insights screen (filters, evidence, why it matters, actions). |

Theme: Light via `?theme=light`, Dark via `?theme=dark` (the app's own theme setting). Each full-screen capture uses the full page height at a 1440 px width.

## Video

| File | Resolution | Duration | Format |
|---|---|---|---|
| `financial-intelligence-walkthrough.mp4` | 1920×1080 | ~42 s | MP4 (H.264), 30 fps, no audio |

Sequence: Overview, KPIs, scroll to Key insights, open "View cash flow estimate" (Cash Flow), Transactions (Category filter opened), Income & Expenses (scroll), Cash Flow, Settings, Appearance, Dark, back to Overview in dark. All interactions are real app behavior. A visible cursor is drawn by the capture script because browser recordings do not include the system cursor.

## Capture notes and limitations

- Captured from a local build, not from the Vercel URL (the capture environment has no internet). The local build compiles the same `src/` with esbuild. Tailwind was not available, so the build adds a standard CSS reset and the `sr-only` utility; the app's own CSS is unchanged. Check one capture against the deployed site before publishing.
- Fonts: Inter is the locally installed Inter, not the Figma-hosted file the app references.
- The 1080p video is recorded at a 133% zoom on a 1920×1080 viewport (equivalent to a 1440 px layout), because at 1920 px layout width the line charts do not fill their cards.
- Not captured: the New transaction drawer, row detail, and the Light/Dark interaction states other than the final theme switch.

## Data inconsistencies visible in the captures (for you to review)

- Overview shows Balance **$73,440** but the third insight says "today's **$72,690**".
- The third Insight card shows Projected **$90,355** and Lowest **$58,829 (Dec 3)**, while Cash Flow shows **$91,105** and Lowest **$59,579 (Dec 3)**.
