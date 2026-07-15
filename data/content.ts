export const siteConfig = {
  name: "Gonçalo Serafim Maio",
  title: "Financial Markets & Trading Enthusiast",
  bio: "Business Management & Computer Science graduate with a hybrid, analytical profile. Interested in Financial Markets, FX and Fixed Income, combining technical skills and data analysis with a strong focus on risk and market dynamics.",
  email: "goncalomaioo@gmail.com",
  location: "Lisbon, Portugal",
  socials: {
    linkedin: "https://www.linkedin.com/in/goncalosmaio/",
    github: "https://github.com/gmaiocc",
  },
}

export const education = [
  {
    institution: "NOVA IMS - Information Management School",
    degree: "Master's in Risk Management",
    period: "09/2026 - 02/2028",
    location: "Lisbon, Portugal",
  },
  {
    institution: "ISCTE - School of Technology and Architecture",
    degree: "Bachelor's in Business Management and Computer Science",
    period: "09/2022 - 06/2026",
    location: "Lisbon, Portugal",
  },
]

export const experience = [
  {
    company: "BNP PARIBAS",
    role: "DRIVE Mentoring Program",
    period: "01/2026 - 05/2026",
    location: "Lisbon, Portugal",
    description:
      "Participated in a structured mentoring program focused on banking operations, financial markets, and electronic trading, gaining insights through guidance from industry professionals.",
  },
  {
    company: "ITIC - ISCTE Trading & Investment Club",
    role: "Trading Department Member",
    period: "10/2025 - 06/2026",
    location: "Lisbon, Portugal",
    description:
      "Member of the trading department, contributing to market research and analysis, participating in investment discussions and following FX and derivatives markets.",
  },
]

export const skills = {
  technical: [
    { name: "Python", level: "Advanced" },
    { name: "Java", level: "Advanced" },
    { name: "Excel", level: "Intermediate" },
    { name: "MySQL", level: "Intermediate" },
    { name: "Power BI", level: "Intermediate" },
  ],
  certifications: [
    "Portfolio and Risk Management",
    "Goldman Sachs - Risk Job Simulation",
    "Derivatives - Options & Futures",
    "Economics of Money and Banking",
    "Cambridge English: First B2",
  ],
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Cambridge B2" },
  ],
  soft: [
    "Analytical Problem Solving",
    "Time Management",
    "Continuous Learning",
    "Proactivity",
    "Communication",
  ],
}

export type AnalysisPost = {
  slug: string
  title: string
  date: string
  category: "Risk" | "Options" | "Banking" | "Macro"
  coverImage: string
  excerpt: string
  body: string
  featured?: boolean
}

export const analysisPosts: AnalysisPost[] = [
  {
    slug: "europe-stagflation-risk-hormuz-oil-shock",
    title: "Europe's Stagflation Crossroads: The Hormuz Oil Shock and Its Macro Consequences",
    date: "2026-03-13",
    category: "Macro",
    coverImage: "/images/analysis-3.jpg",
    excerpt:
      "As the Iran conflict disrupts the Strait of Hormuz and pushes oil past $100 per barrel, Europe faces a painful policy dilemma, rising energy-driven inflation colliding with fragile growth momentum. The stagflation scenario that seemed distant just weeks ago is now the central risk for European markets.",
    body: `The escalation of the US-Israeli military campaign against Iran has fundamentally altered the macro landscape for Europe in a matter of days. What began as a geopolitical shock concentrated in the Middle East has rapidly transmitted into a full-blown energy supply disruption, with direct consequences for European inflation, growth, and monetary policy. The risk of stagflation, a simultaneous deterioration of both the price level and real economic activity is no longer a tail scenario. It is now the baseline risk that European policymakers and investors must confront.

**The Energy Transmission Channel**

The core of the shock runs through the Strait of Hormuz. Roughly 20% of global crude oil and a significant share of LNG supply transit through this chokepoint. Following Iranian strikes on Gulf infrastructure and the effective halt of commercial shipping through the strait, oil prices have surged past $100 per barrel, with Brent briefly touching levels that hadn't been broken since 2022. European natural gas prices have jumped sharply as well, driven by the disruption to Qatari LNG exports, which had become a critical supply source for Europe after the continent diversified away from Russian pipeline gas.

The speed and magnitude of this repricing matter. Unlike a gradual tightening of supply, a sudden disruption creates front-loaded inflationary pressure through higher energy import bills, rising electricity costs, and pass-through into industrial input prices. For the euro area, a structurally energy-importing economy, this is particularly damaging. The European Central Bank's own scenario analysis from December 2025 estimated that a 14% rise in oil prices and a 20% increase in gas prices would add approximately 0.5 percentage points to headline HICP inflation. Current moves already exceed those assumptions.

**The Pre-Shock Macro Backdrop**

To understand the severity of the current risk, it is essential to consider where European macro conditions stood before the conflict erupted. The ECB's December 2025 staff projections painted a relatively benign picture: headline inflation was expected to average 1.9% in 2026, with core inflation at 2.2%, and GDP growth projected at 1.2%. The deposit facility rate was held at 2.0%, and markets were pricing no change throughout 2026, with some probability even assigned to a rate cut if disinflation continued.

In other words, the starting point was one of tentative optimism, a fragile cyclical recovery supported by improving domestic demand, looser fiscal stances (particularly in Germany), and a strengthening euro that was providing disinflationary tailwinds. The conflict has abruptly disrupted this trajectory. The combination of higher energy prices, a weaker euro, and deteriorating sentiment threatens to reverse the modest progress that had been made on both inflation and growth.

**The Stagflation Mechanism**

Stagflation emerges when a supply-side shock simultaneously raises prices and constrains output. In Europe's case, the mechanism operates through several reinforcing channels.

First, higher energy costs directly push up headline inflation. Consumer energy prices feed into HICP with a relatively short lag, and early estimates suggest that if oil remains above $100 per barrel through Q2, eurozone headline inflation could rise from its current level of around 1.9% to 2.5% or higher. If gas prices remain elevated due to continued disruption of Qatari LNG flows, the impact on electricity costs, particularly in energy-intensive economies like Germany and Italy, would compound this effect.

Second, rising input costs squeeze corporate margins and reduce output in the manufacturing and industrial sectors. Europe's industrial base, already weakened by years of subdued investment and competitiveness challenges, is highly sensitive to energy price movements. Higher costs reduce profitability, discourage capital expenditure, and, in extreme cases, lead to production shutdowns in energy-intensive sectors such as chemicals, steel, and glass.

Third, consumer purchasing power is eroded. Higher fuel and utility bills act as a regressive tax on households, reducing discretionary spending and weighing on the demand recovery that had been supporting the growth outlook. Confidence indicators, which had been showing tentative improvement, are likely to deteriorate as households and firms face renewed uncertainty.

Fourth, the labour market faces a delayed but significant risk. While unemployment in the euro area remains historically low, a sustained period of margin compression and weakening demand could lead to a moderation in hiring or, in more adverse scenarios, outright job losses in cyclically sensitive sectors. This would complete the stagflationary loop: rising prices, falling real incomes, and deteriorating employment conditions.

**The ECB's Policy Dilemma**

The conflict places the European Central Bank in arguably its most difficult position since the 2022 energy crisis. Before the shock, the consensus was for rates to remain on hold throughout 2026. Minutes from the ECB's February meeting showed that officials were comfortable with the current policy stance and even saw potential for a cut if the euro's strength and disinflation continued.

That narrative has now shifted dramatically. Markets are pricing in a meaningful probability of a rate hike by December 2026, a complete reversal from the pre-conflict baseline. ECB Governing Council member Madis Muller acknowledged that the probability of a hike has increased, and President Lagarde has publicly stated that the ECB will do everything necessary to keep inflation under control.

However, the dilemma is acute. A rate hike would further tighten financial conditions in an economy that is already growing below its potential and facing an external supply shock. Higher rates would penalize credit-sensitive sectors, weigh on investment, and amplify the contractionary effects of the energy shock. On the other hand, inaction risks allowing inflation expectations to de-anchor, particularly if households and firms begin to perceive higher energy prices as persistent rather than transitory.

The most likely outcome, in my assessment, is that the ECB will hold rates at 2.0% for as long as possible, adopting a wait-and-see approach while closely monitoring the duration and intensity of the energy disruption. This is consistent with the ECB's stated preference for data-dependency and its institutional aversion to policy reversals. However, if oil remains above $100 into Q3 and core inflation begins to rise materially above 2.5%, the pressure for a hawkish response will become difficult to resist.

**Cross-Asset Implications**

From a market perspective, the stagflation risk creates a challenging environment for traditional asset allocation. The classic 60/40 portfolio is vulnerable because both equities and bonds can underperform simultaneously when inflation rises and growth slows.

European equities face headwinds from multiple directions: higher input costs compress earnings, weaker consumer demand reduces revenue growth, and tighter monetary policy expectations increase discount rates. The sectors most exposed are industrials, consumer discretionary, and utilities with high energy procurement costs. Conversely, energy producers and commodity-linked equities benefit from higher prices, as do defence stocks given the geopolitical backdrop.

In fixed income, government bonds face a difficult trade-off. Rising inflation expectations push yields higher, but deteriorating growth prospects pull them lower. The net effect is likely to be curve steepening in the near term, with short-end yields anchored by current ECB policy and long-end yields rising on inflation risk premiums. Inflation-linked bonds stand to benefit, as breakeven inflation rates have already moved higher and could continue to rise if the energy shock persists.

Credit markets face widening spreads, particularly in high-yield and cyclically exposed sectors. Investment-grade credit in defensive sectors should prove more resilient, but the overall credit environment is likely to tighten as the macro outlook deteriorates.

Gold, despite a brief selloff driven by forced liquidation, remains a structurally attractive hedge in a stagflationary environment. Its role as a store of value tends to strengthen when real yields decline, and if the ECB remains on hold while inflation rises, real yields will move deeper into negative territory.

**Is This 2022 Again or Something Different?**

Comparisons to the 2022 energy crisis following Russia's invasion of Ukraine are inevitable, but there are important differences. In 2022, eurozone inflation peaked at 10.6% and the ECB was forced into an aggressive tightening cycle from a starting rate of -0.5%. The current shock hits an economy where inflation was already near target, rates are at a neutral level, and Europe has diversified its energy supply base significantly.

However, this time carries its own risks. European gas storage levels heading into 2026 are lower than in previous years. The global coordination on strategic petroleum reserves, while significant (the IEA agreed to release a record 400 million barrels), has not yet been sufficient to stabilize prices. And the duration of the conflict remains highly uncertain, unlike the Ukraine war, which quickly transitioned into a prolonged but geographically contained conflict, the Iran situation involves direct disruption of a critical global trade route with no clear resolution timeline.

**Looking Ahead: Three Scenarios**

The path forward depends critically on the duration and intensity of the conflict. Three scenarios frame the range of outcomes for European markets:

In the **base case**, the conflict de-escalates within weeks, Hormuz shipping gradually resumes, and oil drifts back toward $80-90 per barrel. Inflation overshoots modestly in Q2 but normalizes by H2. The ECB holds rates, and the growth outlook is dented but not derailed. European equities recover after the initial selloff, and the recovery narrative reasserts itself.

In the **adverse scenario**, the conflict persists through Q2, oil remains above $100, and gas prices stay elevated due to continued LNG disruption. Inflation rises above 2.5%, growth stalls near 0.5-0.8% for the year, and the ECB is forced into at least one rate hike. European equities enter a sustained correction, credit spreads widen materially, and the euro weakens further against the dollar.

In the **severe tail scenario**, the conflict escalates further, Hormuz remains effectively closed, and oil spikes toward $120-140. Europe faces a recession with inflation above 3%, a full stagflation regime. The ECB faces an impossible choice between fighting inflation and supporting growth, and cross-asset correlations break down as both bonds and equities sell off simultaneously. This scenario, while not the central case, now carries a non-trivial probability.

**Conclusion**

The Iran conflict has transformed Europe's macro outlook in a matter of days. What was a cautiously optimistic picture, near-target inflation, modest growth, and neutral monetary policy — has been replaced by a scenario where stagflation risks are real and rising. The energy transmission channel is powerful and fast-acting in a continent that remains structurally dependent on imported fuel.

For investors, the key takeaway is that portfolio resilience matters more than directional conviction in this environment. Diversification across real assets, inflation hedges, and geographically balanced exposure is essential. For policymakers, the challenge is to avoid overreacting to a shock whose persistence remains uncertain while maintaining credibility on the inflation mandate. The coming weeks will determine whether this episode is a manageable disruption or the beginning of a more painful adjustment for the European economy.`,
    featured: true,
  },
  {
    slug: "the-feds-strategic-shift",
    title: "The Fed's Strategic Shift: Balancing Labor Risks and Inflation",
    date: "2025-09-30",
    category: "Macro",
    coverImage: "/images/analysis-1.jpg",
    excerpt:
      "The latest Fed policy decision marked a clear shift in the balance of risks, with policymakers prioritizing labor market stability over further inflation tightening — and markets repriced accordingly.",
    body: `The latest policy decision by the Federal Reserve marked a clear shift in the balance of risks and in the central bank's reaction function. The Federal Open Market Committee delivered a 25-basis-point cut to the federal funds target range, but the most relevant signal came from the forward guidance and the updated policy projections. Policymakers now anticipate a faster normalization path than previously indicated, with a greater number of cuts implied for the remainder of the year.

More than the mechanical rate move itself, the communication pointed to a policy stance that is increasingly focused on sustaining economic activity rather than further tightening financial conditions. The message was interpreted by markets as a confirmation that the tightening cycle is decisively behind us and that policy is now moving closer to a neutral setting.

**Communication and Labor Market Focus**

The tone of the meeting was reinforced by the communication of Chair Jerome Powell, who explicitly emphasized the need to protect labor market conditions while guiding monetary policy toward a neutral rate estimated around 3%. The discussion acknowledged that inflation remains above target and that easing policy too aggressively could reintroduce price pressures. However, the dominant narrative shifted toward downside risks to employment and growth, with the labor market increasingly described as cooling rather than overheating.

Importantly, recent inflation dynamics were framed as being influenced by temporary factors, including tariff-related effects, which policymakers do not yet consider sufficiently persistent to justify delaying the start of normalization. At the same time, forward-looking labor indicators and hiring intentions were cited as early signals of moderating demand. Taken together, the communication suggests a deliberate rebalancing of priorities: inflation risks remain present, but employment and activity have become the marginal drivers of policy decisions.

**Projections vs. Reality**

The updated macroeconomic projections introduce an apparent tension in the policy outlook. The central bank revised its forecasts for economic growth and inflation upward for 2025 while simultaneously lowering the projected unemployment path. Under a standard reaction function, a stronger growth outlook combined with firmer inflation would normally argue for a more cautious easing cycle. Nevertheless, the policy path still points to additional rate cuts. This inconsistency implies that the Committee is placing a higher weight on downside tail risks to activity and on the fragility of the labor market than on near-term inflation surprises. In practical terms, the forecast mix reveals a stronger institutional bias toward supporting the expansion.

**Market Reaction**

Market pricing following the announcement reflected this change in emphasis. The yield curve moved into a classic bull-steepening configuration, in which short-dated yields declined more sharply than long-dated yields. This pattern is consistent with a policy-driven repricing of the front end of the curve, while longer maturities remain anchored by expectations of medium-term growth and inflation. The decline in short-term yields signals that markets now assign a higher probability to a faster pace of policy easing over the coming quarters.

From a macro-financial perspective, this curve dynamic is particularly relevant because it directly affects financing conditions, valuation frameworks and cross-asset relative performance. Easier front-end conditions lower discount rates for risk assets and tend to improve credit transmission, especially for sectors that are more sensitive to borrowing costs.

At the same time, real yields moved lower as nominal yields declined while longer-term inflation expectations remained broadly stable. A fall in real yields is a key transmission channel from monetary policy to asset prices. It improves the relative attractiveness of long-duration assets and reduces the opportunity cost of holding non-yielding assets.

This macro backdrop explains the strong and broad-based market reaction observed after the meeting. A bull-steepening environment typically supports small-capitalization equities, high-growth technology stocks and cyclical sectors such as financials and industrials. These segments benefit both from improved financing conditions and from expectations that nominal activity can remain resilient during the easing phase.

Lower real yields also provide structural support to precious metals and alternative stores of value. Gold tends to perform well when real yields decline, while silver can benefit simultaneously from its monetary hedge characteristics and its exposure to industrial demand. A similar mechanism underpins the positive sensitivity of digital assets to declining real rates, as lower real discount rates improve the relative appeal of speculative and long-duration assets.

**Looking Ahead**

Looking ahead, three macro signposts will be critical for validating the current market narrative. First, the pace at which the labor market cools relative to wage growth will determine how much policy space the central bank truly has to continue easing without reigniting underlying inflation pressures. Second, the persistence of tariff-related price effects must be monitored closely: if these effects begin to spill over into services inflation or inflation expectations, the characterization of such shocks as temporary may need to be reassessed. Third, the evolution of the yield curve and, in particular, the path of real yields will remain central for cross-asset allocation as markets price the transition toward a neutral policy rate.

A key risk to the current scenario is a re-acceleration in services inflation or a stronger-than-expected pass-through from trade-related costs. Such an outcome would likely stabilize or push higher real yields and could flatten the yield curve again, challenging the supportive environment for growth equities, precious metals and other rate-sensitive assets.

In conclusion, while the rate cut itself was widely anticipated, the signal embedded in the communication was substantially more important. By prioritizing labor market stability and emphasizing downside risks to activity, the central bank delivered a dovish message to financial markets. The resulting repricing of the yield curve and real rates provides a coherent macro framework for the rally observed across risk assets and real-rate-sensitive instruments. The sustainability of this move will ultimately depend on whether the incoming data confirm the soft-landing narrative implied by the current policy path.`,
    featured: false,
  },
]

export type Project = {
  slug: string
  title: string
  description: string
  fullDescription: string
  images: string[]
  tags: string[]
  link?: string
}

export const projects: Project[] = [
  {
    slug: "bank-stress-test",
    title: "Bank Stress Test Simulator",
    description:
      "Educational simulator for bank balance-sheet stress testing with EVE under interest-rate shocks, 12-month NII projections, and liquidity coverage checks.",
    fullDescription: `A full-stack simulator for bank balance-sheet stress testing, inspired by real-world frameworks from the EBA, Basel Committee, and Fed DFAST/CCAR guidelines.

The tool accepts CSV uploads of balance sheet items and applies configurable interest rate shock scenarios to estimate the change in Economic Value of Equity (EVE) using a duration-based approach. A 12-month Net Interest Income (NII) projection module tracks repricing gaps across time buckets, accounting for deposit betas and fixed/floating rate splits.

The liquidity module checks coverage of deposit outflows against High Quality Liquid Assets (HQLA), with configurable AFS haircuts and deposit runoff assumptions. Results are displayed with interactive charts exportable to PNG, and a table view with filtering, sorting, and CSV/JSON export.

Built-in sample datasets (small, medium, large) allow immediate testing without data preparation. The interface supports both English and Portuguese with automatic detection.

The frontend is built with React, TypeScript, Vite, and TailwindCSS. The backend uses FastAPI and Pandas to run the stress test calculations. Deployed on Vercel with a live demo available.`,
    images: ["/images/project-1.png"],
    tags: ["Python", "FastAPI", "React", "TypeScript", "IRRBB", "Basel III", "Pandas"],
    link: "https://github.com/gmaiocc/Bank-Stress-Test-Simulator",
  },
  {
    slug: "portfolio-var-calculator",
    title: "Portfolio VaR Calculator",
    description:
      "Interactive quantitative risk dashboard implementing Historical, Parametric, and Monte Carlo VaR, CVaR, Backtesting, and Markowitz Efficient Frontier.",
    fullDescription: `An interactive quantitative risk management dashboard built in Python and Streamlit, implementing the three standard Value at Risk methodologies used in professional market risk environments.

The tool calculates and compares VaR across Historical, Parametric (Gaussian), and Monte Carlo (10,000 simulations) approaches, alongside CVaR/Expected Shortfall, the average loss beyond the VaR threshold required under Basel IV and FRTB.

The backtesting module splits data into train/test periods, counts VaR exceptions, and applies the Kupiec POF test for statistical validity, mapping results to Basel III traffic light zones (Green/Yellow/Red).

The Efficient Frontier module simulates 10,000 random portfolio weight combinations to map the risk-return space, identifying the Minimum Variance and Maximum Sharpe Ratio portfolios. Additional features include a pairwise correlation heatmap, 60-day rolling correlation, and a drawdown profile.

Market data is fetched live via the Yahoo Finance API. The dashboard is deployed on Streamlit Cloud.`,
    images: ["/images/project-2.png"],
    tags: ["Python", "Streamlit", "VaR", "CVaR", "Monte Carlo", "Markowitz", "Plotly"],
    link: "https://github.com/gmaiocc/portfolio-var-calculator",
  },
]

export type Strategy = {
  name: string
  description: string
  riskManagement: string
  stats: {
    winRate: number
    riskReward: number
    maxDrawdown: number
    sharpeRatio: number
    totalReturn: number
    totalTrades: number
  }
  equityCurve: { month: string; equity: number }[]
}

export const strategies: Strategy[] = [
  {
    name: "Momentum Breakout",
    description:
      "A trend-following strategy that identifies strong momentum breakouts in major forex pairs. Entries are triggered when price breaks above key resistance levels with confirming volume, targeting extended moves in the direction of the prevailing trend.",
    riskManagement:
      "Maximum risk per trade is 1% of account equity. Position sizes are calculated using the ATR-based stop loss distance. No more than 3 correlated positions are allowed simultaneously. Trailing stops are activated once the trade reaches 1.5R profit.",
    stats: {
      winRate: 58.3,
      riskReward: 2.4,
      maxDrawdown: 12.5,
      sharpeRatio: 1.85,
      totalReturn: 47.2,
      totalTrades: 156,
    },
    equityCurve: [
      { month: "Jan", equity: 10000 },
      { month: "Feb", equity: 10450 },
      { month: "Mar", equity: 10200 },
      { month: "Apr", equity: 11100 },
      { month: "May", equity: 11800 },
      { month: "Jun", equity: 11500 },
      { month: "Jul", equity: 12400 },
      { month: "Aug", equity: 12900 },
      { month: "Sep", equity: 13200 },
      { month: "Oct", equity: 13800 },
      { month: "Nov", equity: 14100 },
      { month: "Dec", equity: 14720 },
    ],
  },
  {
    name: "Mean Reversion Scalper",
    description:
      "A mean reversion strategy targeting overbought and oversold conditions in range-bound markets. Uses Bollinger Bands and RSI divergences to identify high-probability reversal points on lower timeframes.",
    riskManagement:
      "Risk per trade limited to 0.5% of account equity due to higher trade frequency. Hard stop losses are placed beyond the Bollinger Band extreme. Maximum 5 open positions at any time. All positions are closed before major news events.",
    stats: {
      winRate: 72.1,
      riskReward: 1.2,
      maxDrawdown: 8.3,
      sharpeRatio: 2.15,
      totalReturn: 32.8,
      totalTrades: 412,
    },
    equityCurve: [
      { month: "Jan", equity: 10000 },
      { month: "Feb", equity: 10280 },
      { month: "Mar", equity: 10600 },
      { month: "Apr", equity: 10450 },
      { month: "May", equity: 10900 },
      { month: "Jun", equity: 11200 },
      { month: "Jul", equity: 11600 },
      { month: "Aug", equity: 11850 },
      { month: "Sep", equity: 12100 },
      { month: "Oct", equity: 12450 },
      { month: "Nov", equity: 12800 },
      { month: "Dec", equity: 13280 },
    ],
  },
  {
    name: "Macro Event Trader",
    description:
      "A fundamental-driven strategy that positions ahead of major macroeconomic events such as central bank decisions, NFP releases, and GDP data. Uses options structures for defined-risk exposure to expected volatility.",
    riskManagement:
      "Maximum risk per event is 2% of account equity. Positions are structured using options spreads to cap maximum loss. Portfolio delta is hedged when aggregate exposure exceeds predefined thresholds. Post-event positions are evaluated and adjusted within 24 hours.",
    stats: {
      winRate: 51.7,
      riskReward: 3.1,
      maxDrawdown: 15.8,
      sharpeRatio: 1.45,
      totalReturn: 38.5,
      totalTrades: 87,
    },
    equityCurve: [
      { month: "Jan", equity: 10000 },
      { month: "Feb", equity: 10150 },
      { month: "Mar", equity: 10800 },
      { month: "Apr", equity: 10600 },
      { month: "May", equity: 11200 },
      { month: "Jun", equity: 10900 },
      { month: "Jul", equity: 11500 },
      { month: "Aug", equity: 12100 },
      { month: "Sep", equity: 12600 },
      { month: "Oct", equity: 12400 },
      { month: "Nov", equity: 13100 },
      { month: "Dec", equity: 13850 },
    ],
  },
]