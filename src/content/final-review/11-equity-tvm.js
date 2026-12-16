import { t } from '../../lib/tag.js';

export const equity = {
  id: 'equity',
  title: '11. Equity & DDM',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**Two-stage DDM calculation, new in December 2025** (Q5(c), 10 marks). The dividend growth model is also half of every WACC cost-of-equity calculation.`,
        t`2020 Q1(a) asked why firms watch their **share price** (see Section 9). The rest of Lecture 6 (raising equity, IPOs, preference shares, comparables) has **never** been examined: know it at definition level.`,
      ],
    },
    {
      heading: 'Raising equity (Lecture 6; S&S 16.1)',
      list: [
        t`**Private equity:** yourself, friends and family, **angel investors** (wealthy individuals funding the earliest stages), **corporate venturers** (firms such as Intel or J&J funding young companies), **venture capital** (a subset of private equity) and private equity funds.`,
        t`**Going public:** an **IPO** (initial public offering: the first public issue, which turns a private company into a listed one, with extra reporting requirements and costs; e.g. **Spotify**, NYSE 2018) or later an **SEO** (seasoned equity offering by a listed firm). Investment banks act as **underwriters** (a syndicate), run a **roadshow**, publish a **prospectus**, and sell on a **firm-commitment** or **best-efforts** basis. Issues come in waves: **hot** and **cold** markets.`,
        t`**IPO examples:** **LinkedIn** (2011) priced at USD 45, opened at 83 and closed day two at 94.25 (+109%). **Facebook** (2012) priced at USD 38 (P/E 85) and fell to 26.81 within a week.`,
        t`**Rights issue:** existing shareholders get the right to buy new shares at a **discount**, so they can avoid **dilution**; the rights are often tradable. Used when capital is needed fast.`,
        t`**Why issue equity anyway (Roell, 1996):** fund investments and acquisitions; let founders exit; reduce leverage; improve share liquidity; publicity; share-based pay for staff; exploit overvaluation. **Disadvantages:** high costs and disclosure; loss of control.`,
      ],
    },
    {
      heading: 'Common vs preference shares',
      table: {
        columns: ['Common (ordinary) shares', 'Preference shares'],
        rows: [
          ['**Voting rights** (elect the board)', 'Generally **no voting rights**'],
          ['Dividends **not contractual**', 'A **stated dividend** that must be paid **before** common dividends, but it can be **deferred indefinitely**'],
          ['**Residual claim**: paid last', '**More senior** than common stock (but junior to debt)'],
        ],
      },
      list: [
        t`**Dividends** are not a liability until declared, so a firm cannot go bankrupt for not declaring one; and they are **not tax-deductible**.`,
        t`**Three equity values:** **book** (balance sheet), **market** (share price × shares), **liquidation** (what the assets would fetch if sold; relevant in financial distress). Market exceeds book because of **future earnings expectations, intangible assets and the value of future investments**.`,
        t`**Growth vs income stocks:** high P/E and M/B signal expected growth (growth stock); low ratios and high dividends suggest an income stock.`,
      ],
    },
    {
      heading: 'Valuing shares by comparables (relative or multiples valuation)',
      list: [
        t`Value a firm from the multiples of comparable companies: e.g. its **P/E** vs the industry average (price = EPS × peer P/E). **EV/EBITDA** is used more often because it **corrects for leverage** (and for tax and depreciation differences); equity = EV − net debt. **P/B** (market-to-book) is another option, but market values can be very volatile.`,
        t`**Problems:** it is hard to find a truly comparable company or industry, and the comparables may themselves be **overvalued**: multiples inherit the market's mistakes (S&S 9.3).`,
      ],
    },
    {
      heading: 'The dividend discount model (DDM)',
      paras: [t`A share's price is the **present value of all expected future dividends** (you earn from dividends and from selling, and the sale price itself reflects later dividends). Three cases:`],
      formula: t`\text{Zero growth: } P_0 = \frac{D_1}{r} \qquad \text{Constant growth (Gordon): } P_0 = \frac{D_1}{r - g},\ \ D_1 = D_0(1+g) \qquad \text{Non-constant: } P_0 = \sum_{t=1}^{H}\frac{D_t}{(1+r)^t} + \frac{P_H}{(1+r)^H},\ \ P_H = \frac{D_{H+1}}{r - g}`,
      list: [
        t`**Zero growth:** €5 a share forever at 10% → **€50**.`,
        t`**Constant growth:** €4 **next year**, g 5%, r 10% → $4/0.05 = $ **€80**. Company X **just paid** €0.50, g 2%, r 15% → $D_1 = 0.51$, $P_0 = 0.51/0.13 = $ **€3.92**. Company Y €2 next year, g 5%, r 20% → **€13.33**. Needs $g < r$.`,
        t`**The most common mistake:** using the dividend already paid. The formula needs the **next** dividend, $D_1$.`,
        t`**Non-constant (lecture):** last dividend €1, growth 20% then 15%, then 5% forever, r 20%: $D_1 = 1.20$, $D_2 = 1.38$, $D_3 = 1.45$, $P_2 = 1.45/(0.20 - 0.05) = 9.67$, $P_0 = 1.20/1.2 + (1.38 + 9.67)/1.2^2 = $ **€8.65**. Another: €2 next year growing 8% to year 4, then 6%, r 10% → **€52.69**.`,
      ],
    },
    {
      heading: 'Worked example: December 2025 Q5(c), two-stage DDM',
      paras: [t`Just paid €4; growth 5% for 3 years, then 3% forever; r = 11%.`],
      list: [
        t`**Stage 1:** $D_1 = 4.20$, $D_2 = 4.41$, $D_3 = 4.6305$.`,
        t`**Terminal value at year 3:** $D_4 = 4.6305 \times 1.03 = 4.7694$; $P_3 = 4.7694/(0.11 - 0.03) = €59.62$.`,
        t`**Discount everything:** $P_0 = \frac{4.20}{1.11} + \frac{4.41}{1.11^2} + \frac{4.6305 + 59.62}{1.11^3} = 3.78 + 3.58 + 46.98 = $ **€54.34**.`,
        t`**Traps:** the terminal value uses $D_{N+1}$, not $D_N$; and it must be discounted back **N** years, not N+1.`,
      ],
    },
    {
      heading: 'Intrinsic value, expected return and growth',
      list: [
        t`**Intrinsic value** $P_0$ (from the DDM) vs **market price** $M_0$: $P_0 > M_0$ → **undervalued**, buy; $P_0 < M_0$ → **overvalued**, avoid, sell or short; equal → fairly priced (equilibrium).`,
        t`**Expected return = dividend yield + capital gains yield:** $r = D_1/P_0 + g$. Example: €2 expected dividend, g 8%, price €60 → $3.33\% + 8\% = $ **11.33%**. Holding-period return: $r = \frac{D_1 + P_1 - P_0}{P_0}$.`,
        t`**Growth from reinvestment:** $g = $ plowback × ROE. Reinvest only if ROE beats investors' required return.`,
        t`**Non-payers:** all firms are expected to pay dividends at some stage; for now, value them with free cash flow or comparables (Amazon pays none; eBay began 2019; Apple reintroduced 2012).`,
        t`**Limits of the DDM:** hard for non-payers; **extremely sensitive to g** (and to $r - g$); ignores buybacks. **(S&S 9.2)** The better ladder: dividends → total payouts (dividends + buybacks) → **free cash flow (DCF)**, which values the whole enterprise.`,
        t`**(S&S 9.4) Sustainability** enters valuation through the same **value drivers**: sales growth, margins, capital needs and the cost of capital ("value driver adjustments"). Only **material** issues matter.`,
      ],
    },
  ],
};

export const tvm = {
  id: 'tvm',
  title: '12. Time value & inflation',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**December 2025 Q5(a) (10 marks): "Why might high inflation and deflation be considered destabilising for an economy?"** (new in 2025). Time value of money itself has **never** been examined as a topic, but it is inside every NPV, bond and DDM.`,
      ],
    },
    {
      heading: 'The essentials (Lectures 2–3; BMM Chapter 5)',
      list: [
        t`**Why money has a time value:** a euro today can be invested to earn interest, so it is worth more than a euro tomorrow. The interest rate is the "exchange rate" between earlier and later money: the **opportunity cost** of money. Would you take €100 now or €105 in a year? At 4%, take the €105 (PV €100.96); at 6%, take the €100 (PV €99.06).`,
        t`**Compounding** finds future values; **discounting** finds present values. **Never add cash flows from different dates** until they are all expressed at the same point in time.`,
        t`**Two relationships:** the **longer** the wait, the **lower** the PV (€500 at 10%: €310 in 5 years, €193 in 10); the **higher** the rate, the **lower** the PV (€500 in 5 years: €310 at 10%, €249 at 15%).`,
        t`**Examples:** €10,000 at 5% → €10,500 → **€11,025**. €10,000 needed in 1 year at 7% → PV **€9,345.79**. €50,000 in 17 years at 4% → **€25,669**. €200 now vs €300 in 5 years → indifferent at **8.44%**.`,
      ],
      formula: t`FV = PV(1+r)^t \qquad PV = \frac{FV}{(1+r)^t}`,
    },
    {
      heading: 'Annuities and perpetuities',
      formula: t`PV_{annuity} = C\,\frac{1-(1+r)^{-t}}{r} \quad FV_{annuity} = C\,\frac{(1+r)^t - 1}{r} \quad PV_{due} = PV_{annuity}(1+r) \quad PV_{perp} = \frac{C}{r} \quad PV_{growing} = \frac{C_1}{r - g}`,
      list: [
        t`**Annuity:** a finite series of equal, regular payments. **Ordinary annuity:** first payment at the **end** of the period; **annuity due:** at the **beginning**. **Perpetuity:** equal payments forever; **growing perpetuity:** growing at g (the basis of the Gordon model and terminal values).`,
        t`**Uses:** a bond = an annuity (coupons) + a final repayment; the DDM = a (growing) perpetuity; pensions and loans.`,
      ],
    },
    {
      heading: 'Compounding frequency and EAR',
      formula: t`FV = PV\left(1 + \frac{r}{m}\right)^{mt} \qquad EAR = \left(1 + \frac{APR}{m}\right)^m - 1 \qquad \text{continuous: } FV = PV\,e^{rt}`,
      paras: [t`Savers want interest compounded **as often as possible**; borrowers do not. €1,000 at 6% for a year: annually €1,060; semi-annually €1,060.90; quarterly €1,061.36; monthly €1,061.68; daily €1,061.83; continuously €1,061.84.`],
    },
    {
      heading: 'Real vs nominal rates (the Fisher equation)',
      formula: t`(1 + R) = (1 + r)(1 + h) \qquad r \approx R - h`,
      list: [
        t`$R$ = nominal rate (how fast money grows), $r$ = real rate (how fast purchasing power grows), $h$ = expected inflation. A 6% nominal rate with 6% inflation gives a **0% real** return.`,
        t`**Discount nominal cash flows at nominal rates, real at real.**`,
        t`**Inflation is good for borrowers and bad for savers** (debts and savings shrink in real terms). **Deflation is bad for borrowers and good for savers.** Jane, 30, with a mortgage gains from inflation; John, 70, living on pension savings loses.`,
      ],
    },
    {
      heading: 'Why high inflation and deflation are destabilising (2025)',
      table: {
        columns: ['High inflation', 'Deflation'],
        rows: [
          ['Erodes **purchasing power** and the real value of **savings**, fixed incomes and pensions (hurts savers, retirees, wage earners whose pay lags)', 'Increases the **real burden of debt**: borrowers (households, firms, governments) struggle, defaults rise'],
          ['**Uncertainty** makes long-term planning, contracts and investment harder; **relative prices** become noisy signals', 'Consumers **delay spending** (prices will be lower), so demand falls → lower output, profits, wages → more falling prices: a **deflationary spiral**'],
          ['Pushes up **interest rates** and bond **yields** → bond and share **prices fall**, cost of capital rises', 'Central banks cannot cut rates much below **zero**, so monetary policy loses power (Japan\'s "lost decades")'],
          ['Redistributes wealth arbitrarily from savers and lenders to borrowers; can feed wage-price spirals and social unrest (Argentina **53.8%** in 2019)', 'Falling asset prices and wages; unemployment; Ireland and the eurozone feared deflation in **2014** (inflation 0.3%)'],
        ],
      },
      paras: [t`**Context from the slides:** inflation in rich economies hit a 25-year high in January 2022; by August 2024 euro inflation expectations were the lowest since 2022. Central banks target low, stable inflation (about 2%) to avoid both extremes.`],
    },
  ],
};
