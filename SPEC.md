# TC-RWA Stack Navigator — Product Spec
**jelly-articulator output** | May 2025 | Status: APPROVED FOR BUILD

---

## One-liner
The fastest way to compare, filter, and understand every major RWA protocol stack — tokenization layer, compliance approach, yield, chains, and access requirements — in one place.

## Problem
DeFi allocators, protocol teams, and crypto-native PMs waste hours manually comparing Ondo, Maple, Centrifuge, MIDAS, and 10+ other RWA protocols. There is no single structured reference that covers the full stack (not just TVL). Existing resources are either too shallow (CoinGecko tags) or too deep (protocol whitepapers).

## Target Users
1. **DeFi allocators** — deciding where to put treasury or personal capital in RWA yield
2. **Protocol PMs / BizDev** — competitive landscape, positioning, integration research
3. **Crypto-native investors** — building a diversified RWA position across yield, credit, and equity exposure
4. **Asian market** — YT's ZH/EN distribution edge, underserved by EN-only tools

## Monetization (path to $20K MRR)
| Tier | Price | What's included | Target |
|------|-------|-----------------|--------|
| Free | $0 | 5 protocols, basic filters, no export | Acquisition |
| Pro | $29/mo | All 15+ protocols, all filters, CSV export, weekly data refresh | Individual allocators |
| Team | $149/mo | API access, Slack/Discord webhook alerts on protocol changes, custom comparisons | Protocol teams, funds |

Path to $20K MRR: ~70 Pro + 10 Team accounts. Realistic in 3–6 months with focused DeFi community distribution.

---

## Core Features (MVP)

### 1. Protocol Cards
Each protocol has a structured card with:
- Name, logo, one-liner
- Category (T-bills / Private Credit / MMF / ETFs / EM Credit)
- TVL (live from DeFiLlama)
- Chains (with icons)
- Yield range (updated weekly via Perplexity)
- Minimum investment
- Access type (permissionless / KYC / accredited only / institutional)
- Compliance flag (US persons allowed? Non-US friendly? MiCA-ready?)
- DeFi composability score (✅ high / ⚠️ limited / ❌ none)
- Link to protocol + docs

### 2. Filter + Compare
- Filter by: category, chain, yield range, access type, TVL range, compliance flag
- Select 2–4 protocols → side-by-side comparison table
- Export comparison as CSV (Pro)

### 3. Stack Builder
- User inputs: investment amount, risk tolerance, jurisdiction, goal (yield / collateral / equity exposure)
- Navigator suggests an allocation across protocols
- "Your RWA stack" shareable link

### 4. Change Alerts (Team tier)
- Weekly diff: which protocols changed yield, access requirements, added chains
- Delivered via Discord webhook or email

### 5. Multilingual
- EN + ZH-TW launch simultaneously (YT's edge for Asian distribution)

---

## Data Model

```
Protocol {
  id: string (slug)
  name: string
  logo_url: string
  category: enum [tbills, mmf, private_credit, etf, em_credit, trade_finance]
  chains: string[]
  tvl_usd: number (live, DeFiLlama)
  tvl_updated_at: timestamp
  yield_min: number
  yield_max: number
  yield_note: string
  yield_updated_at: timestamp
  min_investment_usd: number | null
  access_type: enum [open, kyc, accredited, institutional]
  us_persons: boolean
  non_us_friendly: boolean
  mica_ready: boolean
  defi_composable: enum [high, limited, none]
  custody: string
  underlying_assets: string[]
  protocol_url: string
  docs_url: string
  defillama_slug: string
  notes: string
  last_reviewed: date
}
```

---

## Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Next.js 14 (App Router) | Fast, SEO-friendly, easy Vercel deploy |
| Styling | Tailwind CSS | Rapid UI, no design system needed |
| Data | JSON files + weekly cron refresh | Simple, no DB needed for MVP |
| Live TVL | DeFiLlama API | Free, reliable |
| Yield refresh | Perplexity API via cron | Weekly, automated |
| Auth + payments | Clerk + Stripe | Fast integration, well-documented |
| Deployment | Vercel (sin1 region) | Asia-optimized, auto from GitHub |
| i18n | next-intl | EN + ZH-TW from day 1 |

---

## MVP Scope (2-week build)

**Week 1:**
- [ ] Protocol data JSON for 13 protocols (from research/rwa-protocols.md)
- [ ] Protocol cards UI (grid + list view)
- [ ] Filter bar (category, chain, access type)
- [ ] Protocol detail page
- [ ] DeFiLlama TVL integration (live)
- [ ] EN + ZH-TW i18n skeleton

**Week 2:**
- [ ] Comparison table (select 2–4)
- [ ] Stack Builder (basic allocation suggester)
- [ ] Stripe + Clerk (free/Pro gating)
- [ ] CSV export (Pro)
- [ ] Deploy to Vercel production
- [ ] Landing page + SEO metadata

**Post-MVP (Month 2):**
- Change alerts webhook (Team tier)
- API endpoint for Team subscribers
- More protocols (15 → 25)
- ZH-TW content pass by native speaker

---

## Distribution Plan

**Week of launch:**
1. Reddit: r/defi, r/ethfinance, r/RealWorldAssets — "I built a tool to compare every RWA protocol stack"
2. Xiaohongshu (ZH): "一张图看懂所有RWA协议" (understand all RWA protocols in one table)
3. Twitter/X: thread comparing 5 T-bill protocols with data from the navigator
4. Discord: Ondo, Maple, Centrifuge, Goldfinch community servers — "added your protocol to the navigator"
5. DM to 20 DeFi allocators in YT's network with direct link

**Ongoing:**
- Weekly "RWA protocol update" post using data from the navigator itself
- Protocol teams paying for Team tier as a distribution tool for their project

---

## Success Metrics (30 days post-launch)
- 500 unique visitors
- 50 free signups
- 5 Pro conversions ($145 MRR)
- 1 Team conversion ($149 MRR)
- Total: ~$300 MRR in month 1

---

## What This Is NOT (non-goals for MVP)
- Not a price tracker (not competing with CoinGecko)
- Not investment advice
- Not a yield aggregator (not deploying capital)
- Not covering every DeFi protocol (RWA focus only)
