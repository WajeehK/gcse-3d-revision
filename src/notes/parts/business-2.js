const r = String.raw;
export default {
'bs-revenue': r`
## Revenue
:: Revenue (turnover) :: The income a business receives from selling its goods or services.
$$\text{revenue} = \text{selling price} \times \text{quantity sold}$$

## Costs
:: Fixed costs :: Costs that do not change with the level of output in the short run: rent, salaries, insurance, loan interest, advertising.
:: Variable costs :: Costs that change directly with output: raw materials, components, packaging, piece-rate wages, delivery per item.
:: Total costs :: Fixed costs plus total variable costs.
$$\text{total variable costs} = \text{variable cost per unit} \times \text{output}$$
$$\text{total costs} = \text{fixed costs} + \text{total variable costs}$$

Fixed costs still have to be paid if output is zero. As output rises, fixed cost **per unit** falls, which is one reason larger firms can charge less.

## Profit and loss
$$\text{profit} = \text{total revenue} - \text{total costs}$$
A negative result is a **loss**.

!ex A firm sells 2,000 T-shirts at £12. Fixed costs are £8,000 and the variable cost is £5 per T-shirt.
Q: Calculate revenue, total costs and profit.
Revenue = 2,000 × 12 = £24,000. Total variable costs = 2,000 × 5 = £10,000. Total costs = 8,000 + 10,000 = £18,000. Profit = 24,000 − 18,000 = £6,000.
A: **Profit £6,000**.
!end

## Ways to increase profit
- Raise the price (but sales may fall).
- Sell more (more promotion, new markets).
- Cut variable costs (cheaper suppliers, less waste).
- Cut fixed costs (cheaper premises, fewer managers).
Each has drawbacks, such as lower quality or poorer staff morale.

!tip Write units (£) and show each line of working. Edexcel and AQA give marks for the method even if the final answer is wrong.
!! Multiplying the fixed cost by output. Only variable costs are per unit.
`,

'bs-breakeven': r`
:: Break-even point :: The level of output where total revenue equals total costs, so the business makes neither a profit nor a loss.

## Contribution
:: Contribution per unit :: Selling price minus variable cost per unit. Each unit sold "contributes" this much towards paying fixed costs, and then towards profit.
$$\text{contribution per unit} = \text{price} - \text{variable cost per unit}$$
$$\text{break-even output} = \frac{\text{fixed costs}}{\text{contribution per unit}}$$

!ex A café: average price £6, variable cost £2.50, fixed costs £4,200 per month
Q: Find the break-even number of customers per month.
Contribution = 6 − 2.50 = £3.50. Break-even = 4,200 ÷ 3.50 = 1,200 customers.
A: **1,200 customers**.
!end

## The break-even chart
- The **x-axis** shows output; the **y-axis** shows costs and revenue (£).
- **Fixed costs**: a horizontal line.
- **Total costs**: start at the fixed-cost level on the y-axis and rise.
- **Total revenue**: starts at the origin and rises with slope equal to the price.
- Where total revenue crosses total costs is the **break-even point**. To the left is the loss area; to the right is the profit area.

## Margin of safety
:: Margin of safety :: The amount by which actual or planned output exceeds break-even output.
$$\text{margin of safety} = \text{actual output} - \text{break-even output}$$
A large margin of safety means sales can fall a long way before the business makes a loss.

!ex The café expects 1,500 customers a month
Q: Calculate the margin of safety and the expected profit.
Margin of safety = 1,500 − 1,200 = 300 customers. Profit = margin of safety × contribution = 300 × 3.50 = £1,050.
A: **300 customers; £1,050 profit**.
!end

## What changes break-even?
- **Higher price**: contribution rises, so break-even falls (but fewer people may buy).
- **Higher variable costs**: contribution falls, so break-even rises.
- **Higher fixed costs**: break-even rises.

## Uses and limitations
Break-even helps plan targets, set prices and persuade lenders. But it assumes every unit is sold at the same price, that costs are fixed and linear, and that everything produced is sold; it is only as accurate as the forecasts.

!tip Use the model to see how moving the price changes the steepness of the revenue line and moves the break-even point.
!! Dividing fixed costs by price instead of by contribution.
!! Leaving a decimal break-even answer. Round up: 166.7 units means 167 must be sold.
`,

'bs-cashflow': r`
:: Cash flow :: The movement of money into (inflows) and out of (outflows) a business over a period.
:: Cash-flow forecast :: A prediction of future inflows and outflows, usually month by month.

## Why cash matters
A business needs cash to pay suppliers, wages and bills on time. A **profitable** business can still fail if it runs out of cash, for example if customers pay on 60 days' credit while suppliers want paying in 30.

Profit is not the same as cash: profit measures revenue minus costs over a year; cash flow is about **timing**.

## The cash-flow forecast
$$\text{net cash flow} = \text{total inflows} - \text{total outflows}$$
$$\text{closing balance} = \text{opening balance} + \text{net cash flow}$$
Each month's closing balance is the next month's opening balance.

| | Jan | Feb | Mar |
| Inflows: sales | 8,000 | 6,000 | 9,500 |
| Outflows: total | 7,000 | 9,000 | 7,500 |
| Net cash flow | 1,000 | (3,000) | 2,000 |
| Opening balance | 500 | 1,500 | (1,500) |
| Closing balance | 1,500 | (1,500) | 500 |

Negative figures are shown in brackets. February's negative closing balance means the business needs an overdraft.

!ex Opening balance £2,000; inflows £5,500; outflows £8,100
Q: Find the closing balance.
Net cash flow = 5,500 − 8,100 = −£2,600. Closing = 2,000 − 2,600 = −£600.
A: **(£600)**: the business is overdrawn.
!end

## Uses
- Identifies months where cash will be short, so an overdraft can be arranged in advance.
- Supports applications for loans; banks want to see it.
- Helps plan when to buy equipment.

## Improving cash flow
- **Increase inflows**: chase debtors, reduce credit periods, sell for cash only, sell unused assets, raise prices.
- **Reduce or delay outflows**: negotiate longer trade credit, lease instead of buying, cut stock, delay purchases.
- **Arrange finance**: an overdraft or short-term loan.

!tip Forecasts are only estimates. Seasonal businesses (ice cream, ski hire) have big swings, and late payment by customers is the most common cause of cash problems.
!! Saying "the business is making a loss" because net cash flow is negative in one month. Cash and profit are different.
`,

'bs-finance': r`
## Why businesses need finance
- **Start-up**: premises, equipment, stock.
- **Growth**: new branches, machinery, research.
- **Day-to-day running**: covering cash-flow gaps.

## Internal sources
- **Owner's capital (personal savings)**: no interest, but limited and risky for the owner.
- **Retained profit**: profit kept in the business; no cost, but not available to new businesses.
- **Selling assets**: raises cash from unused property or machinery, but the asset is gone.

## External sources
### Short-term
- **Overdraft**: the bank lets the account go below zero up to a limit; flexible, but interest is high and it can be withdrawn.
- **Trade credit**: buy now, pay suppliers later (often 30 to 90 days); free, but discounts may be lost.

### Long-term
- **Bank loan**: a fixed amount repaid with interest over a set period; owners keep control, but repayments are needed even in bad months and security may be required.
- **Mortgage**: a long-term loan secured on property.
- **Share capital**: selling shares in a company. Never repaid and no interest, but shareholders get some control and dividends.
- **Venture capital**: investment from specialists in high-risk, high-growth businesses, in return for a share of ownership.
- **Crowdfunding**: many people each invest small amounts online, for rewards or shares; it also tests the market, but the idea is public and the target may not be reached.
- **Government grants**: no repayment, but strict conditions.
- **Leasing and hire purchase**: use equipment without buying it outright.

## Choosing a source
- **Amount** needed.
- **Purpose and timescale**: short-term needs suit an overdraft; long-term assets suit loans or shares.
- **Cost**: interest and fees.
- **Control**: shares and venture capital dilute ownership.
- **Type of business**: sole traders cannot sell shares.

$$\text{interest rate} = \frac{\text{total repayment} - \text{amount borrowed}}{\text{amount borrowed}} \times 100$$

!ex A firm borrows £20,000 and repays £23,600 in total
Q: Calculate the interest rate on the loan.
(23,600 − 20,000) ÷ 20,000 × 100 = 18%.
A: **18%** over the life of the loan.
!end

!tip Make a recommendation with a reason linked to the case: "an overdraft, because the shortage is only for two months over winter".
!! Recommending share capital for a sole trader or partnership. Only companies can issue shares.
`,

'bs-accounts': r`
## The income statement
:: Income statement :: A financial statement showing revenue, costs and profit over a period (usually a year).

| Line | Meaning |
| Revenue | income from sales |
| − Cost of sales | the direct cost of goods sold |
| = Gross profit | profit from trading |
| − Other operating expenses | rent, salaries, marketing |
| = Operating profit | profit before interest |
| − Interest | on loans |
| = Net profit | profit for the year |

$$\text{gross profit} = \text{revenue} - \text{cost of sales}$$
$$\text{net profit} = \text{gross profit} - \text{other operating expenses and interest}$$

## The balance sheet (statement of financial position)
A snapshot at one date:
- **Non-current (fixed) assets**: kept for more than a year (buildings, machinery, vehicles).
- **Current assets**: cash, inventory (stock) and receivables (money owed by customers).
- **Current liabilities**: debts due within a year (overdraft, payables to suppliers).
- **Non-current liabilities**: long-term debts (loans, mortgages).
- **Capital/equity**: money invested by owners plus retained profits.
Net assets equal total equity: the balance sheet balances.

## Profitability ratios
$$\text{gross profit margin} = \frac{\text{gross profit}}{\text{revenue}}\times 100$$
$$\text{net profit margin} = \frac{\text{net profit}}{\text{revenue}}\times 100$$
A higher margin means more of each £1 of sales becomes profit. Compare with previous years and competitors.

!ex Revenue £400,000; cost of sales £240,000; other expenses £100,000
Q: Calculate gross and net profit margins.
Gross profit = 400,000 − 240,000 = £160,000, so GPM = 40%. Net profit = 160,000 − 100,000 = £60,000, so NPM = 15%.
A: **GPM 40%, NPM 15%**.
!end

## Average rate of return (ARR)
$$\text{ARR} = \frac{\text{average annual profit}}{\text{cost of investment}}\times 100$$
Average annual profit = (total returns − cost of investment) ÷ number of years.

!ex A machine costs £50,000 and brings in £80,000 over 5 years
Q: Calculate the ARR.
Total profit = 80,000 − 50,000 = £30,000; average = 30,000 ÷ 5 = £6,000; ARR = 6,000 ÷ 50,000 × 100 = 12%.
A: **12%**, then compare with the interest rate available elsewhere.
!end

## Liquidity ratios (Cambridge and Edexcel IG)
$$\text{current ratio} = \frac{\text{current assets}}{\text{current liabilities}}$$
$$\text{acid test} = \frac{\text{current assets} - \text{inventory}}{\text{current liabilities}}$$
Around 1.5 to 2 for the current ratio and about 1 for the acid test are usually seen as comfortable. Cambridge also uses **return on capital employed** (ROCE = operating profit ÷ capital employed × 100).

## Who uses accounts?
Owners and shareholders (performance), managers (decisions), banks (can loans be repaid?), suppliers, employees, the government (tax) and competitors.

!tip When asked to analyse, comment on a trend over two years and suggest a reason (e.g. GPM fell because suppliers raised prices).
!! Using gross profit instead of net profit in the net profit margin.
`,
};
