const r = String.raw;
// [id, title, boards('' = all), flags, keyPoints, equations, tip]
// Boards: A AQA 8132 · E Edexcel 1BS0 · O OCR J204 · W Eduqas · I Edexcel IG 4BS1 · C Cambridge IGCSE 0450
export default { id: 'business', name: 'Business', units: [
['Enterprise & business activity', [
['bs-enterprise', 'Enterprise, entrepreneurs & added value', '', '', [
  'Businesses exist to provide goods or services that meet customer needs and wants.',
  'Entrepreneurs organise resources, make decisions and take risks in return for possible profit.',
  'Opportunity cost is the next best alternative given up when a choice is made.',
  'Added value = selling price − cost of bought-in materials; it comes from branding, quality, convenience, design or a USP.'],
  [r`\text{added value} = \text{selling price} - \text{cost of inputs}`], 'Added value is not the same as profit: wages, rent and other costs still have to be paid out of it.'],
['bs-ownership', 'Business ownership & liability', '', '', [
  'Sole traders and partnerships are unincorporated: the owners have unlimited liability.',
  'Private (Ltd) and public (PLC) limited companies are incorporated, with limited liability for shareholders.',
  'A PLC can sell shares to the public on a stock exchange; a Ltd company sells shares privately.',
  'A franchise lets a franchisee trade under an established brand in return for a fee and royalties.'], [], 'Always explain what unlimited liability means: the owner\'s personal possessions can be taken to pay business debts.'],
['bs-aims', 'Aims, objectives & stakeholders', '', '', [
  'Aims are long-term goals; objectives are specific, measurable targets (SMART) that help achieve them.',
  'Common aims: survival, profit, growth, market share, customer satisfaction, social and ethical aims.',
  'Stakeholders are anyone affected by a business: owners, employees, customers, suppliers, the local community, government and lenders.',
  'Stakeholder objectives often conflict, e.g. owners want lower costs while employees want higher pay.'], [], 'In a conflict question, name both stakeholders, say what each wants, and explain why they clash.'],
['bs-location', 'Business location', '', '', [
  'Location depends on the cost of land and labour, closeness to customers, suppliers and raw materials, and infrastructure.',
  'Shops and services usually locate near customers; manufacturers may locate near raw materials or transport links.',
  'The internet allows many businesses to locate where costs are lowest.',
  'Government grants, competitors and the availability of skilled labour also matter.'], [], 'Tie every location factor to the type of business in the question: a hairdresser and a steelworks need very different things.'],
['bs-plan', 'The business plan', '', '', [
  'A business plan sets out the idea, aims, market research, marketing, finance and operations of a new or growing business.',
  'It helps the owner think through the idea and is needed to persuade banks and investors to lend or invest.',
  'It includes a cash-flow forecast and a forecast of sales, costs and profit.',
  'A plan cannot remove risk: forecasts may be wrong and the market can change.'], [], 'Give a benefit and a limitation of a plan: it reduces risk, but it is only as good as the research behind it.'],
]],
['Marketing', [
['bs-research', 'Market research & segmentation', '', '', [
  'Primary (field) research collects new data: surveys, interviews, focus groups, observation, test marketing.',
  'Secondary (desk) research uses existing data: government statistics, reports, the internet, competitors\' accounts.',
  'Quantitative data is numerical; qualitative data is about opinions and reasons.',
  'Segmentation divides a market by age, income, gender, location, lifestyle or use; a sample should be large and representative.'],
  [r`\text{market share} = \frac{\text{firm's sales}}{\text{total market sales}} \times 100`], 'A small sample is cheap but less reliable; say this explicitly when evaluating research.'],
['bs-mix', 'The marketing mix & product life cycle', '', '', [
  'The marketing mix is the 4Ps: product, price, promotion and place, combined to meet customer needs.',
  'The product life cycle: development, introduction, growth, maturity, decline. Extension strategies delay decline.',
  'Pricing strategies include penetration, skimming, competitive, cost-plus and promotional pricing.',
  'The Boston matrix classifies a product portfolio by market growth and market share: stars, cash cows, question marks and dogs.'], [], 'Match the pricing strategy to the situation: skimming for new technology, penetration to break into a crowded market.'],
['bs-demand', 'Demand, supply & price elasticity', 'EIC', '', [
  'Demand falls as price rises; supply rises as price rises. The market price is where they are equal.',
  'Demand shifts with income, tastes, the price of substitutes and complements, and advertising.',
  'Supply shifts with costs of production, technology, taxes, subsidies and the weather.',
  'Price elasticity of demand (PED) measures how strongly quantity demanded responds to a price change.'],
  [r`\text{PED} = \frac{\%\ \text{change in quantity demanded}}{\%\ \text{change in price}}`], 'If demand is price inelastic (|PED| < 1), raising the price increases revenue.'],
]],
['Finance', [
['bs-revenue', 'Revenue, costs & profit', '', '', [
  'Revenue = selling price × quantity sold.',
  'Fixed costs do not change with output (rent, salaries); variable costs do (materials, packaging).',
  'Total costs = fixed costs + total variable costs.',
  'Profit = total revenue − total costs; a negative answer is a loss.'],
  [r`\text{revenue} = P \times Q`, r`\text{TC} = \text{FC} + \text{VC}\times Q`, r`\text{profit} = \text{revenue} - \text{TC}`], 'Variable cost questions usually give a cost per unit: multiply by output before adding fixed costs.'],
['bs-breakeven', 'Break-even analysis', '', '', [
  'Break-even output is where total revenue equals total costs: no profit and no loss.',
  'Contribution per unit = selling price − variable cost per unit.',
  'Break-even output = fixed costs ÷ contribution per unit.',
  'Margin of safety = actual (or planned) output − break-even output.'],
  [r`\text{break-even} = \frac{\text{fixed costs}}{\text{price} - \text{variable cost per unit}}`, r`\text{margin of safety} = \text{output} - \text{break-even output}`], 'Always round break-even output UP to the next whole unit: selling 166.7 items is not possible.'],
['bs-cashflow', 'Cash flow forecasting', '', '', [
  'Cash flow is the money flowing into and out of a business over time; it is not the same as profit.',
  'Net cash flow = cash inflows − cash outflows.',
  'Closing balance = opening balance + net cash flow; it becomes next month\'s opening balance.',
  'Cash-flow problems can be solved with an overdraft, delaying payments, chasing debtors or cutting costs.'],
  [r`\text{net cash flow} = \text{inflows} - \text{outflows}`, r`\text{closing balance} = \text{opening balance} + \text{net cash flow}`], 'Check that each month\'s opening balance equals the previous month\'s closing balance.'],
['bs-finance', 'Sources of finance', '', '', [
  'Internal sources: retained profit, owner\'s savings, selling assets.',
  'External short-term sources: overdraft, trade credit; long-term: bank loan, share capital, venture capital, crowdfunding, mortgage.',
  'Choice depends on the amount, the time it is needed for, the cost (interest) and whether the owners will give up control.',
  'Share capital never has to be repaid, but new shareholders get a share of control and of profits.'],
  [r`\text{interest (\%)} = \frac{\text{total repayment} - \text{amount borrowed}}{\text{amount borrowed}} \times 100`], 'Match the source to the use: an overdraft for a short cash gap, a loan or shares for a new factory.'],
['bs-accounts', 'Income statements, balance sheets & ratios', '', '', [
  'An income statement shows revenue, cost of sales, gross profit, expenses and net profit over a year.',
  'A balance sheet (statement of financial position) shows assets, liabilities and capital at one date.',
  'Profitability ratios: gross and net profit margin. Average rate of return (ARR) assesses an investment.',
  'Liquidity ratios (current ratio, acid test) show whether short-term debts can be paid (Cambridge and Edexcel IG).'],
  [r`\text{gross profit} = \text{revenue} - \text{cost of sales}`, r`\text{GPM} = \frac{\text{gross profit}}{\text{revenue}}\times 100`, r`\text{NPM} = \frac{\text{net profit}}{\text{revenue}}\times 100`, r`\text{ARR} = \frac{\text{average annual profit}}{\text{cost of investment}}\times 100`, r`\text{current ratio} = \frac{\text{current assets}}{\text{current liabilities}}`], 'A margin is a percentage of revenue; always show the ×100 and the % sign.'],
]],
['People', [
['bs-structure', 'Organisational structure & communication', '', '', [
  'A hierarchy has levels; the chain of command runs from the top down.',
  'Span of control is the number of people a manager directly supervises.',
  'Tall structures have many levels and narrow spans; flat structures have few levels and wide spans.',
  'Centralised firms keep decisions at the top; decentralised firms delegate them. Too much or too little communication harms efficiency.'], [], 'Delayering removes levels to cut costs and speed up communication, but widens each manager\'s span.'],
['bs-recruitment', 'Recruitment, training & employment', '', '', [
  'Recruitment: identify the vacancy, write a job description and person specification, advertise, shortlist, interview and select.',
  'Internal recruitment is cheaper and quicker; external recruitment brings new ideas and a wider choice.',
  'Training can be induction, on-the-job or off-the-job; it raises skills and motivation but costs time and money.',
  'Contracts can be full-time, part-time, temporary, zero-hours or freelance; employment law covers pay, discrimination and safety.'], [], 'A job description describes the job; a person specification describes the person needed. Don\'t mix them up.'],
['bs-motivation', 'Motivation', '', '', [
  'Motivated workers are more productive, and labour turnover and absence fall.',
  'Financial methods: wages, salary, piece rate, commission, bonus, profit sharing, fringe benefits.',
  'Non-financial methods: job rotation, enrichment, enlargement, team working, praise, promotion and training.',
  'Theories: Taylor (pay), Maslow (hierarchy of needs), Herzberg (hygiene factors and motivators).'],
  [r`\text{labour turnover} = \frac{\text{number of leavers}}{\text{average number of staff}}\times 100`], 'Check your board: AQA and Edexcel GCSE test methods of motivation; Cambridge and Edexcel IG also name the theorists.'],
]],
['Operations', [
['bs-production', 'Production methods, efficiency & stock', '', '', [
  'Job production makes one-off items; batch production makes groups of identical items; flow production is continuous.',
  'Productivity = output ÷ input, e.g. units per worker; capital-intensive firms use more machinery.',
  'Lean production cuts waste: just-in-time (JIT) stock, kaizen (continuous improvement).',
  'A stock control chart shows maximum stock, reorder level, buffer stock and lead time.'],
  [r`\text{labour productivity} = \frac{\text{output}}{\text{number of workers}}`], 'Lead time is the time between ordering stock and it arriving, so the reorder level must cover usage during that time.'],
['bs-quality', 'Quality & customer service', '', '', [
  'Quality control inspects finished products to catch faults; quality assurance builds quality into every stage.',
  'Total quality management (TQM) makes every employee responsible for quality.',
  'Good quality reduces waste, returns and complaints and supports a higher price and reputation.',
  'Customer service includes product knowledge, after-sales service and fast responses; good service builds loyalty.'], [], 'Quality control finds faults at the end; quality assurance prevents them in the first place.'],
]],
['External influences', [
['bs-external', 'Interest rates, exchange rates & the economy', '', '', [
  'Higher interest rates raise loan repayments and reduce consumer spending on credit.',
  'A stronger pound makes UK exports dearer abroad and imports cheaper (SPICED: strong pound, imports cheap, exports dear).',
  'The business cycle: boom, recession (downturn), slump, recovery; unemployment and spending change with it.',
  'Inflation, taxation, legislation and technology are other external influences.'], [], 'Exchange-rate answers need a number: convert the price at both rates to prove the effect.'],
['bs-globalisation', 'Globalisation, ethics & the environment', '', '', [
  'Globalisation is the growing interdependence of economies through trade, travel and communication.',
  'Multinationals operate in several countries, bringing jobs and investment but sometimes exploiting workers or the environment.',
  'Barriers to trade include tariffs, quotas and regulations.',
  'Ethical and environmental policies (fair trade, recycling, cutting emissions) can raise costs but improve reputation and sales.'], [], 'Evaluate ethics as a trade-off: higher costs now versus loyalty, brand image and avoiding fines later.'],
]],
] };
