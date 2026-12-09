# Capital Ring · 资本环

A real-time business and takeover game on a toy isometric island. Six companies, A to F, form a supply ring: each buys materials from the company before it and sells to the company after it. You run Company A.

一座等距玩具海岛上的实时经营收购游戏。A 到 F 六家公司首尾相连组成供应环：每家从上家进货、卖给下家。你经营公司 A。

**Play / 试玩:** open `index.html` (English) or `zh.html` (中文) in a browser, or use the GitHub Pages link of this repository. The menu has a 中文 / EN switch.

## How to play

- **The supply ring:** buy materials from your supplier, process them and sell to your customer. Everyone plays at once, and the books settle every 30 seconds.
- **Pricing:** your customer only buys from you if your price is below the market price of 200. You set production, price and staff.
- **The ownership ring:** the ring above each company shows who owns it: your colour is yours, white is for sale, grey belongs to others. Own more than half to take it over. A higher share price pays bigger dividends.
- **Winning:** take over all five rivals to win outright; otherwise the richest company after 40 cycles wins. If someone buys more than half of you, or your cash collapses, you are out.

## 玩法

- **供应环：** 从上家进货，加工后卖给下家。所有公司同时经营，每 30 秒一起结算。
- **定价：** 报价低于商城价 200，下家才买你的货。产量、报价和员工由你决定。
- **股权圆环：** 头顶圆环是股权：你的颜色、白色可买、灰色是别人。持股过半即收购。股价越高，分红越多。
- **获胜：** 收购全部五家直接获胜；否则 40 周期后比总资产。被收购过半或现金崩盘就出局。

## Files

- `index.html` — English edition
- `zh.html` — 中文版

Each page is a single self-contained HTML file with no build step and no dependencies beyond Google Fonts.
