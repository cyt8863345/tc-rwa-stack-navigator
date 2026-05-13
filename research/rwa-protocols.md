# RWA Protocol Research
**jelly-researcher output** | May 2025 | Needs live TVL verification

---

## Research Schema

Each protocol is evaluated across:
- **Category**: What type of RWA does it tokenize?
- **Chains**: Where does it operate?
- **TVL / AUM**: Total value locked (⚠️ = needs live verification)
- **Asset Types**: What real-world assets?
- **Compliance Layer**: How does it handle KYC/AML/accreditation?
- **Yield Range**: Approximate APY for holders
- **Target Users**: Who is the primary customer?
- **Token Standard**: ERC-20, ERC-1400, etc.
- **Custody**: Who holds the underlying?
- **Key Differentiator**: What makes it distinctive?
- **Risks**: Main risks to flag

---

## 1. Ondo Finance

| Field | Data |
|-------|------|
| Category | Tokenized US Treasuries / Money Markets |
| Chains | Ethereum, Mantle, Solana, Polygon, Arbitrum |
| TVL | ~$700M+ ⚠️ |
| Asset Types | US Treasuries, Short-term Bonds (OUSG), Yield-bearing stablecoin (USDY) |
| Compliance | Whitelisted addresses, KYC via Ondo (accredited investors for OUSG; USDY more open) |
| Yield | ~4.5–5.2% APY (tracks Fed rate) |
| Target Users | Institutional, DeFi protocols, DAOs, accredited investors |
| Token Standard | ERC-20 (with transfer restrictions) |
| Custody | BlackRock, Clear Street |
| Key Differentiator | Deepest DeFi integrations (OUSG as collateral in Flux, Morpho etc.); USDY is permissionless |
| Risks | Regulatory change, redemption queue in stress events |

---

## 2. BlackRock BUIDL

| Field | Data |
|-------|------|
| Category | Tokenized Money Market Fund |
| Chains | Ethereum (via Securitize) |
| TVL | ~$500M+ ⚠️ |
| Asset Types | US Treasuries, repo agreements, cash |
| Compliance | Securitize KYC, accredited/qualified investors only, whitelisted wallets |
| Yield | ~4.8–5.0% APY |
| Target Users | Institutional only (min $5M) |
| Token Standard | ERC-1400 / restricted ERC-20 |
| Custody | BNY Mellon |
| Key Differentiator | BlackRock brand, largest TradFi institution in DeFi; highest trust signal |
| Risks | Very high minimum, Ethereum-only, slow composability |

---

## 3. Franklin Templeton BENJI (FOBXX)

| Field | Data |
|-------|------|
| Category | Tokenized Money Market Fund |
| Chains | Stellar, Polygon, Arbitrum, Aptos, Base |
| TVL | ~$400M+ ⚠️ |
| Asset Types | US government securities, repurchase agreements |
| Compliance | Franklin account KYC, US accredited investors |
| Yield | ~4.8–5.1% APY |
| Target Users | Institutional, accredited investors |
| Token Standard | Proprietary (Stellar), ERC-20 (EVM chains) |
| Custody | Franklin Templeton (self-custodied fund) |
| Key Differentiator | Most multi-chain TradFi fund; Stellar integration for low-cost transfers; first SEC-registered fund on blockchain |
| Risks | US investor focus limits global reach |

---

## 4. Maple Finance

| Field | Data |
|-------|------|
| Category | Institutional Credit / Private Lending |
| Chains | Ethereum, Solana |
| TVL | ~$200M+ ⚠️ |
| Asset Types | Institutional loans, US Treasuries (cash management), crypto-native credit |
| Compliance | KYB/KYC for lenders, borrowers are vetted institutions |
| Yield | 7–12% APY (credit pools); ~4.5% (cash management) |
| Target Users | Institutional lenders, market makers, crypto-native firms |
| Token Standard | ERC-20 (pool tokens) |
| Custody | Maple protocol + borrower agreements |
| Key Differentiator | Fixed-rate institutional loans; survived the 2022 credit crisis with reformed underwriting |
| Risks | Credit default risk, borrower concentration |

---

## 5. Centrifuge

| Field | Data |
|-------|------|
| Category | Real-World Credit / Trade Finance |
| Chains | Ethereum, Centrifuge Chain (Substrate/Polkadot parachain) |
| TVL | ~$250M+ ⚠️ |
| Asset Types | Invoices, trade receivables, consumer loans, mortgage loans, structured credit |
| Compliance | Pool-level KYC via issuers; tranched pools (senior/junior) |
| Yield | 5–15% APY (varies by pool and tranche) |
| Target Users | Institutional investors seeking private credit exposure; SME borrowers |
| Token Standard | ERC-20 (DROP/TIN tranches) |
| Custody | SPV structure per pool, legal agreements with originators |
| Key Differentiator | Largest diversity of real-world credit types; MakerDAO integration; own chain for cheap settlement |
| Risks | Originator credit risk, liquidity risk in junior tranches, legal enforcement complexity |

---

## 6. Superstate

| Field | Data |
|-------|------|
| Category | Tokenized US Treasuries |
| Chains | Ethereum |
| TVL | ~$400M+ ⚠️ |
| Asset Types | US Treasuries (USTB), Short Duration Bond Fund |
| Compliance | KYC via Superstate, US persons restricted from some products |
| Yield | ~4.8–5.1% APY |
| Target Users | DeFi protocols, institutional, accredited investors |
| Token Standard | ERC-20 (restricted) |
| Custody | US Bank |
| Key Differentiator | Founded by Compound's Robert Leshner; strong DeFi-native positioning; fast redemptions (T+0 in some cases) |
| Risks | Ethereum-only, US regulatory focus |

---

## 7. MIDAS

| Field | Data |
|-------|------|
| Category | Tokenized T-bills / Yield-bearing Stablecoins |
| Chains | Ethereum, Base |
| TVL | ~$150M+ ⚠️ |
| Asset Types | US T-bills (mTBILL), basis trade strategy (mBASIS) |
| Compliance | KYC required, accredited investors; institutional onboarding |
| Yield | ~4.5–5.0% (mTBILL), ~15–20% (mBASIS, higher risk) |
| Target Users | DeFi protocols, institutional, global investors |
| Token Standard | ERC-20 |
| Custody | Third-party custodians (DZ Bank partnership) |
| Key Differentiator | European regulatory approach (MiCA-ready); mBASIS offers basis trade exposure on-chain |
| Risks | mBASIS is high-risk (funding rate strategy), regulatory gray area in some markets |

---

## 8. Backed Finance

| Field | Data |
|-------|------|
| Category | Tokenized ETFs & Bonds |
| Chains | Ethereum, Gnosis, Polygon, Base |
| TVL | ~$50M+ ⚠️ |
| Asset Types | Tokenized ETFs (bCSPX = S&P 500), bonds, T-bills |
| Compliance | KYC required, non-US investors (US persons excluded) |
| Yield | Tracks underlying ETF/bond performance |
| Target Users | Non-US institutional and retail investors |
| Token Standard | ERC-20 |
| Custody | Interactive Brokers (underlying) |
| Key Differentiator | Broadest range of traditional ETF exposure on-chain; Swiss regulatory framework; non-US focus gives global reach |
| Risks | No US distribution, liquidity depends on Backed redemption |

---

## 9. Goldfinch

| Field | Data |
|-------|------|
| Category | Emerging Market Private Credit |
| Chains | Ethereum |
| TVL | ~$80M+ ⚠️ |
| Asset Types | EM loans (Africa, Asia, LatAm), fintech credit |
| Compliance | UID (Unique Identity) system, KYC on-chain |
| Yield | 10–17% APY |
| Target Users | Yield-seeking investors, impact investors, accredited |
| Token Standard | ERC-20 (FIDU, Backer tokens) |
| Custody | Goldfinch protocol + legal agreements |
| Key Differentiator | Highest yield in the RWA space; real EM credit exposure; auditor-backed underwriting |
| Risks | High default risk (EM credit), illiquidity, protocol has had defaults |

---

## 10. Clearpool

| Field | Data |
|-------|------|
| Category | Permissionless Institutional Credit |
| Chains | Ethereum, Polygon, Optimism, Base |
| TVL | ~$60M+ ⚠️ |
| Asset Types | Unsecured loans to institutional borrowers |
| Compliance | KYB/KYC for borrowers; lender onboarding |
| Yield | 7–14% APY (variable, rate is dynamic) |
| Target Users | Yield-seeking lenders, institutional borrowers |
| Token Standard | ERC-20 (cpTokens) |
| Custody | Protocol (unsecured) |
| Key Differentiator | Permissionless pool creation; dynamic interest rates; borrower reputation scoring on-chain |
| Risks | Unsecured = full default risk, borrower concentration |

---

## 11. Matrixdock (by Matrixport)

| Field | Data |
|-------|------|
| Category | Tokenized T-bills |
| Chains | Ethereum |
| TVL | ~$100M+ ⚠️ |
| Asset Types | US Short-Term Treasury Bills (STBT) |
| Compliance | KYC/KYB, accredited/institutional investors |
| Yield | ~4.5–5.0% APY |
| Target Users | Asian institutional investors, crypto-native firms |
| Token Standard | ERC-1400 |
| Custody | Matrixport custody |
| Key Differentiator | Asian distribution network (Matrixport); strong in Singapore/HK markets; bridging Asian capital to US T-bills |
| Risks | Concentrated in one custodian (Matrixport), limited DeFi composability |

---

## 12. OpenTrade

| Field | Data |
|-------|------|
| Category | Trade Finance / T-bills |
| Chains | Ethereum |
| TVL | ~$30M+ ⚠️ |
| Asset Types | Trade finance, US T-bills |
| Compliance | Full institutional KYC, Aave Arc integration |
| Yield | ~5–8% APY |
| Target Users | Institutional, Aave protocol users |
| Token Standard | ERC-20 |
| Custody | Third-party |
| Key Differentiator | Built for Aave Arc (permissioned DeFi); deep protocol integration |
| Risks | Small TVL, dependent on Aave Arc adoption |

---

## 13. TrueFi

| Field | Data |
|-------|------|
| Category | Uncollateralized Institutional Lending |
| Chains | Ethereum, Optimism, Polygon, Arbitrum |
| TVL | ~$40M+ ⚠️ |
| Asset Types | Institutional loans, structured credit portfolios |
| Compliance | KYC for lenders; borrower credit assessment |
| Yield | 7–12% APY |
| Target Users | Institutional lenders, crypto-native borrowers |
| Token Standard | ERC-20 |
| Custody | Protocol |
| Key Differentiator | Portfolio financing (entire loan books, not single loans); Archblock partnership for managed credit |
| Risks | Uncollateralized exposure, had defaults in 2022 |

---

## Summary Comparison Matrix

| Protocol | Category | Min Access | Yield | DeFi Composable | Non-US Friendly | Best For |
|----------|----------|-----------|-------|-----------------|-----------------|---------|
| Ondo | T-bills | Permissioned (OUSG) / Open (USDY) | 4.5–5.2% | ✅ High | ✅ (USDY) | DeFi collateral |
| BlackRock BUIDL | MMF | Institutional ($5M+) | 4.8–5.0% | ⚠️ Limited | ❌ | Institutional only |
| Franklin BENJI | MMF | Accredited | 4.8–5.1% | ⚠️ | ❌ US focus | Multi-chain institutional |
| Maple | Credit | Institutional | 7–12% | ⚠️ | ✅ | Institutional credit |
| Centrifuge | Private Credit | Institutional | 5–15% | ✅ | ✅ | Diversified credit |
| Superstate | T-bills | Accredited | 4.8–5.1% | ✅ | ⚠️ | DeFi-native institutional |
| MIDAS | T-bills + Basis | Accredited | 4.5–20% | ✅ | ✅ (MiCA) | European, basis traders |
| Backed | ETFs/Bonds | Non-US | Tracks ETF | ⚠️ | ✅✅ | Non-US equity exposure |
| Goldfinch | EM Credit | Accredited | 10–17% | ⚠️ | ✅ | Impact/yield hunters |
| Clearpool | Credit | Institutional | 7–14% | ✅ | ✅ | Dynamic rate borrowing |
| Matrixdock | T-bills | Institutional | 4.5–5.0% | ❌ | ✅ (Asia) | Asian distribution |
| OpenTrade | Trade/T-bills | Institutional | 5–8% | ✅ Aave | ✅ | Aave Arc users |
| TrueFi | Credit | Institutional | 7–12% | ✅ | ✅ | Portfolio lending |

---

## Data Quality Notes

⚠️ **TVL figures**: Based on knowledge cutoff May 2025. Verify live at:
- https://defillama.com/protocols/RWA
- https://app.rwa.xyz

⚠️ **Yield figures**: Track the Fed funds rate. As of May 2025, Fed rate ~4.25–4.5% so T-bill yields likely in 4.3–5.0% range.

⚠️ **Chain support**: Protocols are rapidly expanding to new chains — verify current deployment list on each protocol's docs.

---

*Research by jelly-researcher | Next: jelly-articulator → product schema + UI spec*
