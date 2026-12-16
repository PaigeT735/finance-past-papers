import { t } from '../../lib/tag.js';

export default {
  id: 'payout',
  title: '6. Dividends & buybacks',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**5 out of 5 papers.** 2020: "Why did **Modigliani and Miller** argue dividend policy should be **irrelevant**? Describe in reality the potential considerations…" + "Why would a company **buy back** its own shares, and **how might this be perceived** by the market?" 2021: "factors… when deciding **how to return cash**, and **why do some firms pay no dividends**?" 2022 (30 marks): MM 1961 quote → "Describe…". 2024 (20 marks): "For what reasons may **dividend policy matter**? Describe in detail the factors… when deciding **how to return cash**." 2025 (10 marks): "Although dividends are not contractual, why might it be important to **begin paying, cease paying or cut** dividends?"`,
        t`**So prepare:** MM irrelevance (assumptions + example) → four reasons it matters → dividends vs buybacks (tax, information, flexibility) → why some firms pay nothing → signalling of initiations and cuts with examples.`,
      ],
    },
    {
      heading: 'The two decisions: when, and how (Lectures 18–19)',
      paras: [t`**Payout policy** answers two questions: **when** should the firm return cash to shareholders, and **how** (cash dividends or share buybacks)? **Dividend policy** is the decision to pay out (dividends or buybacks) **versus retain** funds to reinvest.`],
    },
    {
      heading: 'When should a firm return cash? Three questions',
      list: [
        t`**1.** Is the company generating **positive free cash flow after making all positive-NPV investments**, and is this likely to continue?`,
        t`**2.** Is the firm's **debt policy prudent**?`,
        t`**3.** Is its **cash holding a sufficient cushion** for unexpected setbacks?`,
        t`**If all three are yes, the free cash flow is surplus and a payout is called for.** Example: **RWE** (2025) — an activist argued its aggressive US and hydrogen investments should be scaled back and capital returned; it cut €10bn of investment plans but gave no clarity on buybacks.`,
      ],
    },
    {
      heading: 'Key measures',
      formula: t`\text{Dividend yield} = \frac{DPS}{\text{share price}} \qquad \text{Payout ratio} = \frac{DPS}{EPS}\ \ \Big(\text{or } \frac{\text{dividends + buybacks}}{\text{net income}}\Big) \qquad \text{Plowback} = 1 - \text{payout}`,
    },
    {
      heading: 'Cash dividends: the facts',
      list: [
        t`A payment to shareholders, **after interest and tax**. Can only be paid out of **current or retained earnings** (to protect the capital base). **Bond covenants** often restrict dividends when retained earnings fall below a minimum.`,
        t`**Not a liability until declared** by the board, so a firm cannot go bankrupt for not paying one; **not tax-deductible** for the firm.`,
        t`**Types:** **regular** (usually quarterly); **extra** (may not be repeated); **special** (definitely one-off); **liquidating** (some or all of the business has been sold).`,
        t`**Timeline:** **declaration date** (becomes a liability) → **ex-dividend date** (two business days before the record date; buy on or after it and you do **not** get the dividend; the **price drops by about the dividend**) → **date of record** → **payment date**.`,
        t`**Example:** share €50, dividend €2 → **€48** ex-dividend. With a 25% average tax rate on dividends the price drops by the after-tax value, €1.50 → **€48.50**.`,
      ],
    },
    {
      heading: 'Cash dividend vs share buyback: identical in theory',
      paras: [
        t`**Books R Us** (100,000 shares, firm worth €1m, €10 a share) has run out of profitable investments and returns **€100,000**. **A:** a €1 dividend per share → shares fall to €9; shareholders hold **€900,000 of shares + €100,000 cash**. **B:** buy back 10,000 shares at €10 → 90,000 shares still worth €10; selling shareholders get €100,000 cash; **total again €900,000 of shares + €100,000 cash**. With no market imperfections the result is **identical** for the firm and its investors.`,
        t`Buybacks were **illegal in the US before 1982** and in much of Europe until 2000; since then they have grown hugely.`,
      ],
    },
    {
      heading: 'In practice they differ: three factors (Lecture 19)',
      table: {
        columns: ['Factor', 'Dividends', 'Buybacks'],
        rows: [
          ['**1. Taxation**', 'Taxed as **income** (Ireland: 20%/40% marginal rate)', 'Taxed as a **capital gain** (Ireland: 33%), often lower, and only for those who sell. So buybacks often suit taxed investors. Tax-exempt investors (pension funds) are indifferent'],
          ['**2. Information content**', 'Starting, raising or cutting a dividend sends a signal; **dividends are sticky** (firms smooth them and pre-announce cuts)', 'Signal that management thinks the **shares are undervalued**, so the price often **rises** on announcement'],
          ['**3. Flexibility**', 'A **long-term commitment**: cutting is punished', '**One-off or irregular**; no commitment to repeat. Investors **choose** whether to take cash by selling'],
        ],
      },
      list: [
        t`**Other reasons for buybacks:** return surplus cash without raising expectations; **raise EPS** (fewer shares); offset dilution from **employee share options**; adjust capital structure (more leverage). Apple has run the largest buyback programmes.`,
        t`**How the market may perceive a buyback:** positive (undervaluation, confidence, disciplined use of cash) or negative (**no good investment ideas left**; managers boosting EPS-linked bonuses; buying when the price is high destroys value). **Brav et al. (2005): 87% of CFOs admit trying to time repurchases.** S&S APV: buying back USD 300m of shares that are 25% **undervalued** creates +85m (net of 15m costs) for remaining holders; if 20% **overvalued**, −65m.`,
        t`**Criticism:** US airlines spent about USD 200bn on buybacks, then needed **bailouts** in Covid. Firms that loaded up on debt to pay out had to cut abruptly in 2020: "privatising the gains, socialising the losses" (FT). Many European firms cut dividends more readily than executive pay.`,
        t`**DDM after a buyback:** EPS and DPS rise because there are fewer shares; buybacks are hard to predict, so a **DCF of free cash flow ÷ number of shares** is often easier.`,
      ],
    },
    {
      heading: 'Stock dividends and stock splits',
      list: [
        t`**Stock dividend:** extra **shares** instead of cash. Small: under 20–25% (a 10% stock dividend on 100 shares gives 10 more). Large: over 20–25%.`,
        t`**Stock split:** the same thing expressed as a ratio. A **2-for-1 split = a 100% stock dividend**. The **share price falls** proportionally; total value is unchanged. Common reason: to bring the price into a "**more desirable trading range**" (Apple and Tesla, 2020).`,
        t`**Example:** 10m shares at USD 60, **3-for-2 split** → **15m shares**, price **USD 40** (value still USD 600m).`,
      ],
    },
    {
      heading: 'MM (1961) dividend irrelevance',
      paras: [
        t`**Claim:** the **timing** of dividends is **irrelevant to share value**; dividends should be paid only as a **residual** after all attractive (positive-NPV) projects have been accepted. Value comes from **investment policy**, not payout policy. **Assumptions:** no taxes; no transaction costs; all investors can borrow and lend at the same risk-free rate; everyone has free access to all relevant information; investors are **indifferent between dividends and capital gains**.`,
        t`**Illustration:** pay €10,000 now and next year, **or** €9,000 now, reinvest €1,000 at the required 12% and pay **€11,120** next year. PV at 12% is the same (**€16,900.51** for both, discounting at years 1 and 2), because the reinvested €1,000 earns exactly the required return.`,
        t`**Homemade dividends:** an investor who wants more cash can sell some shares; one who wants less can reinvest dividends. So the firm's choice cannot add value.`,
      ],
    },
    {
      heading: 'Why dividend policy may matter in reality (Lecture 20)',
      table: {
        columns: ['Reason', 'Argument', 'Example'],
        rows: [
          ['**1. Resolution of uncertainty** ("bird in the hand")', 'Cash now is more certain than future capital gains or higher future dividends; the market may value near-term dividends more. What matters is **perceived** risk', 'Income investors prefer steady payers'],
          ['**2. Owner control (agency theory)**', 'High payouts take cash away from managers; to invest they must raise outside money and face **scrutiny**. Stops negative-NPV empire building (Jensen\'s free cash flow)', 'Shareholders can refuse to buy new shares if suspicious'],
          ['**3. Information / signalling**', 'Managers know more (information asymmetry). **Increases** signal good long-term prospects; **cuts** signal bad news. It is the change **versus expectations** that moves the price. Earnings fluctuate far more than dividends; firms cut only if a fall in earnings looks permanent', '**Edison Brothers** (1995) cut its dividend "to conserve cash for investment"; the price fell, it cut again, then went bankrupt: the signal was accurate. US tech firms that **started** paying (2000–04) often saw prices **fall**: read as "no more growth opportunities"'],
          ['**4. Clientele effect**', 'Some investors need income (**retirees, pension funds**; some institutions may only hold high payers); others prefer reinvestment (**wealthy middle-aged investors**, for tax). Firms attract a clientele; changing policy upsets it, so policy should be **stable**', 'Tax clienteles (S&S)'],
        ],
      },
      list: [
        t`**Reasons for low dividends:** high payouts raise the **cost of raising external funding**; **debt covenants** may limit payouts.`,
        t`**(S&S 16.2) Catering:** investors like dividends for behavioural reasons: **self-control** (spend the dividend, never touch capital), **mental accounting / hedonic editing** (gains are nicer separately), **regret avoidance** (regret selling too cheaply more than not reinvesting). Firms cater to this: never cut, meet expectations, do not deviate from competitors, keep a good credit rating (Shefrin, 2007).`,
      ],
    },
    {
      heading: 'Why do some firms pay no dividends? (2021)',
      list: [
        t`**Growth opportunities:** positive-NPV projects earn more than shareholders' required return, so reinvesting creates more value (plowback × ROE). **Amazon** pays no dividend.`,
        t`**Pecking order:** retained earnings are the cheapest finance; paying out and then raising new money costs issue fees and sends bad signals.`,
        t`**No profits or cash yet** (start-ups), or **covenants** forbid it.`,
        t`**Flexibility and tax:** buybacks return cash without commitment and at lower tax.`,
        t`**But all firms are expected to pay at some stage** (the DDM assumes so): **eBay** started in **2019**, **Apple** reintroduced dividends in **2012**, **Microsoft** began once it ran out of investments for its cash.`,
      ],
    },
    {
      heading: 'Beginning, cutting or stopping dividends (2025)',
      list: [
        t`**Not contractual, but sticky:** investors build expectations, so changes carry **information**.`,
        t`**Initiation:** an important milestone in a firm's life cycle; can signal confidence in stable cash flows, or that growth is ending (the tech firms above).`,
        t`**Cuts:** usually punished (Edison Brothers); firms flag them early and explain them. Exception: **BP** cancelled its dividend after **Deepwater Horizon** (2010) to fund a USD 20bn claims fund, and the shares **rose** (relief at clarity); it resumed at a lower level. **Bayer** cut after litigation in 2021. **Covid** caused a dividend drought.`,
        t`**Stopping:** a strong negative signal; may cut off income clienteles and index or mandate-restricted investors.`,
        t`**(S&S)** Prudent managers pay out less when there are big social or environmental **liabilities**. Philtronics: keeping a €60m dividend through a 3-year profit slump drives cash to −€252m; suspending it keeps the trough at −€72m.`,
      ],
    },
    {
      heading: 'Full-marks answer plan (20 marks)',
      list: [
        t`**1.** Define dividend/payout policy; MM 1961 irrelevance with assumptions and the €10,000 / €11,120 example.`,
        t`**2.** Why it matters: uncertainty, agency, signalling, clientele (each with an example).`,
        t`**3.** How to return cash: dividends vs buybacks on tax, information, flexibility; cite Books R Us as the "identical in theory" point.`,
        t`**4.** Other factors: the three "when" questions, covenants, cost of external finance, stability, peers.`,
        t`**5. Conclude:** in perfect markets irrelevant; in reality taxes, information and agency costs make it matter.`,
      ],
    },
  ],
};
