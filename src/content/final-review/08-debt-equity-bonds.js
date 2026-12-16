import { t } from '../../lib/tag.js';

export const debtEquity = {
  id: 'debt-equity',
  title: '8. Debt vs equity',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**Each of the last three papers.** 2022 Q1(c) and 2024 Q4(b): "What are the pros and cons of investing in debt and equity **from the investor perspective**, and of issuing debt and equity **from the company's perspective**?" 2025 Q3(a): "pros and cons **for an investor** of investing in equity and bonds, and **why might they decide to invest in a mixture of both**?"`,
        t`**So prepare:** the four boxes below, plus the diversification argument for holding both.`,
      ],
    },
    {
      heading: 'For the firm (the issuer)',
      table: {
        columns: ['', 'Debt', 'Equity'],
        rows: [
          ['**Pros**', '**No change in ownership**, **no voting rights** for lenders; **interest is tax-deductible** (tax shield); usually **cheaper** (lenders bear less risk); disciplines managers (Jensen)', '**No repayment** and no fixed payments (dividends are discretionary); more equity → **less likely to go bankrupt**; financial flexibility; suits risky, early-stage firms'],
          ['**Cons**', '**Must be repaid** with fixed interest whatever happens; **too much debt** brings distress and bankruptcy costs, covenants and rating downgrades', '**Dilutes ownership and control** (new **voting rights**); **no tax advantage** (dividends not deductible); more expensive (higher required return); issues send a **negative signal** (pecking order) and have high issue costs'],
        ],
      },
    },
    {
      heading: 'For the investor',
      table: {
        columns: ['', 'Debt (bonds)', 'Equity (shares)'],
        rows: [
          ['**Pros**', '**Fixed, contractual return**; **safer**: repaid **before** equity in bankruptcy (higher seniority); often secured', '**Higher expected return** (risk premium: equities earned about 10.7% a year 1870–2015 vs 6.1% for bonds, S&S 12.1); **voting rights**; **usually very liquid**; unlimited upside'],
          ['**Cons**', '**Lower return**; **no voting rights**; **can be less liquid**; exposed to interest-rate and inflation risk (prices fall when yields rise)', '**No fixed return**; **risky**: shareholders are the **residual claimants** and **take the first losses**; more volatile (about 22.6% vs 8.9% for bonds)'],
        ],
      },
      paras: [t`Issuer and investor are **two sides of the same deal**: each pro for one is often a con for the other.`],
    },
    {
      heading: 'Why investors hold a mixture of both (2025)',
      list: [
        t`**Diversification** (Lectures 11–12): a portfolio's **return is the weighted average** of the assets' returns, but its **risk is almost always lower** than the weighted average, because the assets do not move perfectly together. Bonds and equities often have **low or negative correlation**, so combining them reduces risk for a given return: one of the few "**free lunches**" in finance.`,
        t`**Different goals and horizons:** equities for long-term growth; bonds for steady income, capital preservation and liquidity needs.`,
        t`**Risk appetite:** a risk-averse investor (or a pension fund near retirement) holds more bonds; a young investor more equity. Lifecycle funds shift from equity to bonds with age.`,
        t`**Rules and liabilities:** pension funds and insurers must match fixed future liabilities with bonds.`,
        t`**Inflation:** equities hedge inflation better over the long run; inflation-linked bonds (TIPS, linkers) protect income.`,
      ],
    },
  ],
};

export const bonds = {
  id: 'bonds',
  title: '9. Bonds',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**3 out of 5 papers, always in words, never a price calculation (yet).** 2020 Q2(a) (20 marks): "What would cause the **coupon of a bond to be lower than its yield**?" 2021 Q1(a): "factors that would cause the **price of a corporate bond** trading in the secondary market **to fall**". 2024 Q5(b): "The **yield** of a bond **fluctuates** throughout its life; explain why and the factors that affect it." 2020 Q1(a): "Why do firms closely monitor the price at which their **shares and bonds** trade in the secondary market?"`,
        t`**Bonds also appear inside every WACC question** (a bond at 91 → coupon below yield).`,
      ],
    },
    {
      heading: 'What a bond is',
      list: [
        t`A **coupon bond** pays a fixed **coupon** (interest) each period and repays the **par (face) value** (usually 100 or 1,000) at the **maturity date**. Prices are quoted **as a % of par**. It is "fixed income" because its cash flows are set at the start.`,
        t`**Issuers:** governments (alternative: taxes), companies and banks (alternative: equity). **Buyers:** pension funds, insurers, banks, corporations, large private investors.`,
        t`**Primary market:** bought directly from the issuer when first issued. **Secondary market:** traded between investors afterwards. "Bond prices" and "yields" always mean the **secondary market**.`,
        t`**Secured bonds** are backed by specific assets (collateral); **unsecured bonds (debentures)** only by the issuer's general credit. **Seniority** = order of repayment in bankruptcy. **Covenants** = promises limiting what the borrower can do (S&S).`,
        t`**Fixed-rate** (coupon set for life) vs **floating-rate** (benchmark rate + spread, e.g. Treasury rate or the old LIBOR; or linked to inflation: UK **inflation-linked gilts**, US **TIPS**).`,
        t`**New classes:** **green bonds** and **social bonds** (proceeds go to green or social projects, otherwise identical), **sustainability bonds**, and **sustainability-linked bonds**, whose coupon depends on the company's sustainability KPIs. **(S&S 8.6)** Use-of-proceeds labels **do not change the issuer's credit risk** (the money is not ring-fenced), so S&S see sustainability-linked bonds as "the way forward".`,
        t`**Bank loan or bond?** Bonds suit large borrowers (cheaper at scale, many investors, longer maturities, tradable); bank loans suit smaller firms (flexible, private, renegotiable).`,
      ],
    },
    {
      heading: 'Pricing a bond: an annuity plus a final repayment',
      formula: t`P = \sum_{t=1}^{N}\frac{C}{(1+y)^t} + \frac{F}{(1+y)^N} = C\times\frac{1-(1+y)^{-N}}{y} + \frac{F}{(1+y)^N}`,
      list: [
        t`**Lecture example:** €100 par, 4 years, 8% coupon, 6% interest rate: $P = 8 \times 3.4651 + 100/1.06^4 = 27.72 + 79.21 = $ **€106.93**. The coupon (8%) is above the market rate (6%), so the bond trades **above par**.`,
        t`**Yield to maturity (YTM):** the return if you buy the bond now and hold it to maturity: the discount rate that makes the PV of its payments equal to its price. Solved by trial and error or Excel: a 10-year 5.30% semi-annual bond at **110** has YTM **4.07%**.`,
        t`**Prices and yields move inversely.** We observe prices in the market and calculate yields from them, because yields can be compared across bonds of different coupons and maturities.`,
        t`**Pull to par:** without default, a bond's price returns to 100 at maturity.`,
        t`**Duration (S&S):** the sensitivity of a bond's price to interest-rate changes; longer maturity → higher duration → bigger price swings.`,
      ],
    },
    {
      heading: 'What sets the coupon, and what moves the yield (the same three factors)',
      table: {
        columns: ['Factor', 'Effect', 'Lecture comparison'],
        rows: [
          ['**1. Prevailing "risk-free" interest rates** (which embed **expected inflation**)', 'Higher rates or inflation expectations → higher yields → **lower prices**. Central banks raising rates pushes all yields up', 'A 10-year **Irish** bond issued in **1996** (high rates) has a much higher coupon than one issued today'],
          ['**2. Credit (default) risk** of the borrower', 'Worse credit (downgrade, losses, more debt) → investors demand more → yield up, price down', 'Newly issued 10-year **Italian** bond pays more than a **German** one'],
          ['**3. Time to maturity**', 'Longer maturity → more uncertainty → usually higher yield (**term/maturity premium**); also more price sensitivity', 'A **10-year** US bond usually pays more than a **2-year** one'],
        ],
      },
      list: [
        t`**Also:** **liquidity** (hard-to-trade bonds pay a liquidity spread), supply and demand, and market sentiment (flight to safety).`,
        t`**Credit ratings:** AAA (prime) to D (default). **Investment grade = BBB− and above** (Moody's Baa3); **junk / high-yield = below BBB−**. Cost of debt jumps at the boundary, because many funds may only hold investment grade.`,
        t`**Credit spread:** the difference in yield between two bonds of similar maturity and currency (e.g. a corporate bond vs a government bond). **(S&S 8.3)** Credit spread = **expected credit losses + a credit risk premium**; total **yield spread = credit spread + liquidity spread**.`,
        t`**Yield curve (term structure):** yields plotted against maturity. Normally **upward-sloping** (term premium); an **inverted** curve signals expected recession and rate cuts.`,
      ],
    },
    {
      heading: 'Coupon vs yield vs price: the key slide (Lecture 5)',
      list: [
        t`**The coupon reflects the issuer's historic borrowing cost**, fixed at issue by the three factors **at that time**. **The yield reflects the current borrowing cost** (what the issuer would pay on a new bond today).`,
        t`If one of the three factors changes significantly after issue, the coupon becomes too high or too low, and the **price adjusts**: **coupon = yield → price 100**; **coupon too low (coupon < yield) → price below par**; **coupon too high (coupon > yield) → price above par**.`,
        t`**So "why would the coupon be lower than the yield?"** Because since issue, **risk-free rates or inflation expectations have risen**, **the issuer's credit risk has worsened** (downgrade, more debt, bad results; e.g. Italian spreads in the euro crisis, Greece's 2011 default), or the market demands a higher **term or liquidity premium**. The bond then trades **at a discount**, giving buyers a capital gain to maturity that tops the coupon up to the yield. A bond issued at a discount (or a zero-coupon bond) also has coupon < yield from the start.`,
        t`**Why do German bonds trade at a higher price despite a lower coupon?** Lower credit risk → lower required yield → higher price for any given coupon.`,
      ],
    },
    {
      heading: 'Why do firms monitor the secondary-market prices of their shares and bonds? (2020)',
      paras: [t`The firm receives no cash from secondary trades, but prices matter because:`],
      list: [
        t`**Cost of new capital:** bond yields tell the firm what **new debt** would cost today; the share price sets how many shares it must issue to raise money (a higher price → fewer shares → **less dilution**).`,
        t`**Takeover threat:** a low share price can make the firm a **takeover target**.`,
        t`**A signal of health:** profits push prices up, too much debt pushes them down; a falling price makes it harder to **get credit, attract investors and build partnerships**.`,
        t`**Employees:** staff holding **options** or in share plans lose morale when the price falls; managers' pay may be linked to it.`,
        t`**Ratings and covenants:** falling bond prices can foreshadow downgrades, which raise borrowing costs.`,
      ],
    },
    {
      heading: 'Inflation and bonds',
      list: [
        t`Fixed coupons lose real value when inflation rises, so **higher inflation → higher yields → lower bond prices** ("Higher inflation is coming and it will hit bondholders", FT 2021). Inflation-linked bonds protect investors.`,
        t`**Real return (S&S 8.6–8.7):** $1 + r_{real} = \frac{1 + r}{1 + i}$, approximately $r - i$.`,
      ],
    },
  ],
};
