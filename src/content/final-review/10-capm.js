import { t } from '../../lib/tag.js';

export default {
  id: 'capm',
  title: '10. Risk & CAPM',
  blocks: [
    {
      heading: 'How it is examined',
      list: [
        t`**"Explain the intuition behind the CAPM"**, word for word, in **2020 (15 marks), 2021 (10) and 2024 (10)**. The CAPM is also used in every WACC calculation.`,
        t`Risk and return calculations (Lecture 11) have **never** been set, but they are in the v2 mocks; know the formulas.`,
      ],
    },
    {
      heading: 'Risk and return',
      list: [
        t`Investments are analysed by **return** (the expected or average return) and **risk** (the **variability** of returns). Investors are assumed **rational and risk averse**: they take more risk only for more expected return. (Prospect theory: losses hurt more than equal gains.)`,
        t`**Long-run evidence (USD 1 invested in 1900):** equities ≫ bonds > bills. **(S&S 12.1)** 1870–2015 nominal returns: bills **4.6%**, bonds **6.1%**, equities **10.7%** a year; volatility 3.3%, 8.9% and **22.6%**.`,
        t`**Maturity premium:** extra return for holding long-term rather than short-term government bonds ("return for **waiting**"). **Risk premium:** expected return above the risk-free rate as compensation for risk ("return for **worrying**").`,
        t`**Measuring:** historical average return as a guide to expected return; **variance** = average squared deviation from the mean; **standard deviation** = its square root (total risk, "volatility").`,
      ],
      formula: t`E[r] = \sum_s p_s\, r_s \qquad \sigma^2 = \sum_s p_s\,(r_s - E[r])^2 \qquad \sigma = \sqrt{\sigma^2} \qquad \bar r = \frac{1}{N}\sum r_t,\ \ s^2 = \frac{1}{N-1}\sum (r_t - \bar r)^2`,
    },
    {
      heading: 'Two kinds of risk',
      table: {
        columns: ['', 'Unique risk', 'Market risk'],
        rows: [
          ['**Also called**', 'Diversifiable, unsystematic, specific, idiosyncratic', 'Non-diversifiable, **systematic**'],
          ['**What it is**', 'Factors that affect **a single firm**', 'Factors that affect **all firms** in the market'],
          ['**Examples**', 'Poor management, a factory burns down, a product recall', 'Low GDP growth, weak consumer confidence, Brexit, inflation, interest rates'],
          ['**Diversification**', '**Can be eliminated**', '**Cannot be eliminated**'],
        ],
      },
    },
    {
      heading: 'Diversification ("don\'t put all your eggs in one basket")',
      list: [
        t`**Portfolio return = weighted average** of the returns (3% and 5%, half in each → 4%). **Portfolio risk is NOT the weighted average: it is almost always less.**`,
        t`**Lecture data:** share A averaged **2.8%**, share B **5.8%** (2020–24); standard deviations about 12.5% and 7.6%. A 50/50 portfolio returns **4.3%** with a standard deviation of only about **3.5%**, below **both** shares, because their returns moved in opposite directions (correlation about −0.87).`,
        t`**Correlation:** +1 move together (no risk reduction); 0 unrelated; −1 exactly opposite (maximum reduction). **The lower the correlation, the greater the benefit.**`,
        t`More assets → lower risk, **up to a point**: risk never reaches zero, because market risk remains. About **50–100 stocks** (and different asset classes) capture most of the benefit (S&S). **For a well-diversified investor, only market risk matters.**`,
        t`"The only investors who shouldn't diversify are those who are right 100 percent of the time." (John Templeton)`,
      ],
      formula: t`\sigma_p^2 = x_1^2\sigma_1^2 + x_2^2\sigma_2^2 + 2x_1x_2\,\rho_{12}\,\sigma_1\sigma_2`,
    },
    {
      heading: 'The CAPM',
      formula: t`r_i = r_f + \beta_i\,(r_m - r_f)`,
      list: [
        t`$r_f$ = return on the risk-free asset (government bond yield). $r_m$ = return on the **market portfolio** (all assets; in practice a broad index such as the S&P 500 or ISEQ). $r_m - r_f$ = **market risk premium**. $\beta_i$ = **sensitivity** of asset $i$'s returns to the market's returns.`,
        t`**Beta:** β = 1.55 → if the market rises 1%, the share rises 1.55% on average; β = 0.39 → only 0.39%. **β = 1** average risk; **> 1** above average (US Steel 1.59, Disney 1.42); **< 1** below average (Starbucks 0.79); **β = 0** risk-free. The average beta of all shares is 1.`,
        t`**Examples:** Wind Energy Europe: β 1.2, market premium 10%, $r_f$ 4% → $4\% + 1.2 \times 10\% = $ **16%**. A fund with β 0.8, $r_f$ 4%, $r_m$ 14% must earn $4\% + 0.8 \times 10\% = $ **12%**; it expects only 11%, so it is **unattractive** (it sits below the security market line).`,
        t`**Portfolio beta** = weighted average of the betas.`,
      ],
    },
    {
      heading: 'The intuition behind the CAPM (the answer to write)',
      list: [
        t`**1. Investors are risk averse** and demand a higher return for more risk. Total risk = unique risk + market risk.`,
        t`**2. Unique risk can be diversified away** at almost no cost by holding many assets, so **the market will not reward it**: an investor who bears it chooses to.`,
        t`**3. Market risk cannot be diversified away**, so investors must be paid for bearing it. **Key point: only non-diversifiable (systematic) risk is rewarded.**`,
        t`**4. Beta measures how much market risk an asset adds** to a diversified portfolio (its sensitivity to market movements).`,
        t`**5. So the required return = the risk-free return (compensation for time) + beta × the market risk premium (compensation for market risk).** Plotting required return against beta gives a straight line, the **security market line (SML)**: shares above it are underpriced (good buys), below it overpriced.`,
        t`**6. It is an equilibrium relationship:** a high-beta share can do worse than a low-beta share in any one period, but on average it should earn more because it is riskier.`,
        t`**Uses:** the cost of equity for the WACC, discount rates for projects, judging fund managers.`,
        t`**Limitations:** strong assumptions (all investors diversified, borrow and lend at $r_f$, same expectations); **beta and the market risk premium must be estimated and change over time**; the "market portfolio" is only approximated by an index; based on **historical** data that may not predict the future (the **Lucas critique**; indices reflect yesterday's industries, S&S 12.4). **(S&S 12.5)** adds **social and environmental risk factors** in a multifactor model: $r_i = r_f + \beta^{MKT}RP_{MKT} + \beta^{SF}RP_{SF} + \beta^{EF}RP_{EF}$, which raises the discount rate for carbon-intensive firms.`,
      ],
    },
  ],
};
