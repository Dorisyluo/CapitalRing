# Capital Ring · 资本环

A real-time business and takeover game on a toy isometric island. Six companies, A to F, form a supply ring: each buys materials from the company before it and sells to the company after it. Play alone as Company A, or online with up to six friends.

一座等距玩具海岛上的实时经营收购游戏。A 到 F 六家公司首尾相连组成供应环：每家从上家进货、卖给下家。可以单人经营公司 A，也可以和最多 5 位朋友联机。

**Play / 试玩:** open `index.html` (English) or `zh.html` (中文) in a browser, or use the GitHub Pages link of this repository. The menu has a 中文 / EN switch.

## Add to your home screen

On a phone or tablet, open the web version and tap **Add to Home Screen** at the bottom of the menu (iPhone and iPad: Safari's Share button → Add to Home Screen). It then opens full screen like an app, and after the first launch single-player works without a connection. Online play still needs the internet.

在手机或平板上打开网页版，点菜单底部的 **添加到桌面**（iPhone、iPad：Safari 的「分享」→「添加到主屏幕」）。之后从桌面图标打开就是全屏的，打开过一次后单人模式不联网也能玩；联机仍然需要网络。

## How to play

- **The supply ring:** buy materials from your supplier, process them and sell to your customer. Everyone plays at once, and the books settle every 30 seconds.
- **Pricing:** your customer only buys from you if your price is below the market price of 200. You set production, price and staff.
- **The ownership ring:** the ring above each company shows who owns it: your colour is yours, white is for sale, grey belongs to others. Own more than half to take it over. A higher share price pays bigger dividends.
- **Winning:** take over all five rivals to win outright; otherwise the richest company after 40 cycles wins. If someone buys more than half of you, or your cash collapses, you are out.

## Online play

- One player taps **Online → Create a room** and shares the 4-letter room code or the invite link. Everyone else enters the code and taps **Join**. 2 to 6 players.
- Each player secretly gets a random company; the computer runs the rest. Nobody knows who is who. Read the prices, the stock moves and the chat (public or private) to work out who is human.
- If more than half of your shares are bought, or you go bankrupt, you are out and your identity is revealed. At the end every identity is revealed.
- Events hit everyone at once and don't pause the game. The company that was hit can pay to soften it; other players can pay to pile on.
- The host's page runs the whole game, so it has to stay open. Players connect directly to each other over WebRTC (PeerJS); there is no game server. A player who drops out can rejoin from the same tab and gets their company back.

## 玩法

- **供应环：** 从上家进货，加工后卖给下家。所有公司同时经营，每 30 秒一起结算。
- **定价：** 报价低于商城价 200，下家才买你的货。产量、报价和员工由你决定。
- **股权圆环：** 头顶圆环是股权：你的颜色、白色可买、灰色是别人。持股过半即收购。股价越高，分红越多。
- **获胜：** 收购全部五家直接获胜；否则 40 周期后比总资产。被收购过半或现金崩盘就出局。

## 联机

- 一位玩家点 **多人 → 创建房间**，把 4 个字母的房间码或邀请链接发给朋友。其他人输入房间码点 **加入**。2 到 6 人。
- 每位玩家随机暗中分到一家公司，其余由电脑经营，谁是谁互相保密。看报价、股票异动和聊天（公开或私聊）猜出谁是真人。
- 被买走过半股份或破产就出局，身份当场公开。结束时公开所有人的身份。
- 事件对所有人同时发生，不会暂停游戏。被点名的公司可以花钱应对，其他玩家可以花钱落井下石。
- 房主的页面运行整局游戏，需要一直开着。玩家之间通过 WebRTC（PeerJS）直接连接，没有游戏服务器。掉线的玩家在同一个页面重新加入，会回到原来的公司。

## Files

- `index.html` — English edition
- `zh.html` — 中文版

Each page is a single self-contained HTML file with no build step. It uses Google Fonts, and loads PeerJS from jsDelivr only when you open the online lobby. `manifest.json` / `manifest-zh.json`, the icons and `sw.js` make the site installable and let it open offline.
