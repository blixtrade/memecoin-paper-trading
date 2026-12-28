<p align="center">
  <img src="assets/hero.png" alt="Memecoin Paper Trading" width="100%">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/pumpfun.png" alt="pumpfun" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/solana.png" alt="solana" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/blix.png" alt="blix" height="26">&nbsp;&nbsp;<img src="https://raw.githubusercontent.com/blixtrade/.github/main/assets/icons/nodejs.svg" alt="nodejs" height="26">
</p>

<p align="center">
  <a href="https://github.com/blixtrade/memecoin-paper-trading/stargazers"><img src="https://img.shields.io/github/stars/blixtrade/memecoin-paper-trading?style=for-the-badge&logo=github&color=9945ff&labelColor=0b101b" alt="Stars"></a>
  <a href="https://github.com/blixtrade/memecoin-paper-trading/actions"><img src="https://img.shields.io/github/actions/workflow/status/blixtrade/memecoin-paper-trading/test.yml?style=for-the-badge&logo=githubactions&logoColor=white&label=CI&labelColor=0b101b" alt="CI"></a>
  <img src="https://img.shields.io/badge/Dependencies-0-14f195?style=for-the-badge&labelColor=0b101b" alt="0 Dependencies">
  <img src="https://img.shields.io/badge/Node-%E2%89%A518-5FA04E?style=for-the-badge&logo=node.js&logoColor=white&labelColor=0b101b" alt="Node">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-38bdf8?style=for-the-badge&labelColor=0b101b" alt="MIT"></a>
</p>

<p align="center">
  <b><a href="https://blixtrade.github.io">🌐 Live Web Scanner</a></b> ·
  <b><a href="https://github.com/blixtrade">🛠️ All 45+ Blix Trade Tools</a></b> ·  <b><a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=memecoin-paper-trading">🔌 Memecoin API</a></b> ·

  <b><a href="https://blixvip.com/?utm_source=github&utm_medium=memecoin-paper-trading">⚡ Open BLIX (0% Fees)</a></b> ·
  <b><a href="https://github.com/blixtrade/memecoin-paper-trading/issues">🤝 Good First Issues</a></b>
</p>

---

Practise Solana memecoin trading with fake SOL at real prices. Every buy and sell is filled at a live Jupiter quote, including price impact, so a trade that would move a thin pool in real life moves it here too.

[![npm version](https://img.shields.io/npm/v/memecoin-paper-trading?color=14f195)](https://www.npmjs.com/package/memecoin-paper-trading) [![npm downloads](https://img.shields.io/npm/dm/memecoin-paper-trading)](https://www.npmjs.com/package/memecoin-paper-trading) ![Node 22+](https://img.shields.io/badge/node-%E2%89%A522-5FA04E?logo=node.js&logoColor=white) ![Dependencies: 0](https://img.shields.io/badge/dependencies-0-2ea44f) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![Website](https://img.shields.io/badge/website-blixtrade.github.io-8b5cf6)](https://blixtrade.github.io/memecoin-paper-trading/) [![CI](https://github.com/blixtrade/memecoin-paper-trading/actions/workflows/test.yml/badge.svg)](https://github.com/blixtrade/memecoin-paper-trading/actions/workflows/test.yml) [![Good first issues](https://img.shields.io/github/issues/blixtrade/memecoin-paper-trading/good%20first%20issue?label=good%20first%20issues&color=7c3aed)](https://github.com/blixtrade/memecoin-paper-trading/labels/good%20first%20issue)

<p align="center">
  <img src="assets/demo.svg" alt="memecoin-paper-trading terminal demo" width="820">
</p>

<p align="center">
  <b>Building a bot, scanner, or AI agent?</b> <a href="https://memecoinapi.com/?utm_source=github&utm_medium=readme&utm_campaign=memecoin-paper-trading"><b>memecoinapi.com</b></a> gives you 88 hosted Solana, pump.fun &amp; multi-chain endpoints + live WebSocket + hosted MCP. &nbsp;<a href="https://memecoinapi.com/keys?utm_source=github&utm_medium=readme&utm_campaign=memecoin-paper-trading"><b>Get an API key &rarr;</b></a>
</p>

> Free and open source, part of the [Blix Trade](https://github.com/blixtrade) toolkit. For the live version with AI ratings on every coin, wallet tracking and one-click trading at 0% fees, see **[BLIX, the Solana memecoin terminal](https://blixvip.com/memecoin-paper-trading?utm_source=github&utm_medium=readme&utm_campaign=memecoin-paper-trading)**.

## What it does

- `buy`, `sell` (any percent), `portfolio`, `history` and `reset`, with a starting balance you choose.
- Fills at real Jupiter routes across every Solana DEX, with the route and price impact shown.
- Portfolio values each position at what you would actually receive selling it now, not at the chart price.
- Average-cost accounting, realized and open PnL, and win rate.
- No wallet, no keys, no real SOL. The portfolio is a JSON file in your home folder.

## Quick start

You need [Node.js](https://nodejs.org) 22 or newer. There is nothing else to install: no dependencies, no API keys.

Run it with npx (no install):

```bash
npx -y memecoin-paper-trading buy <mint> 0.5
```

Or clone it:

```bash
git clone https://github.com/blixtrade/memecoin-paper-trading.git
cd memecoin-paper-trading
node bin/paper.js buy <mint> 0.5
```

To get a `paper` command on your PATH, run `npm link` inside the folder.

## Example output

Real output from a run on 18 November 2026:

```text
$ paper buy 9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump 1
Bought 5.2K DCTY for 1.0000 SOL  via Meteora DLMM
Paper SOL left: 9.0000 SOL

$ paper buy DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263 0.5
Bought 15.72M Bonk for 0.5000 SOL  via BisonFi → Scorch
Paper SOL left: 8.5000 SOL

$ paper portfolio

Paper portfolio  ~/.blix-paper/portfolio.json

  Equity     10.0020 SOL  +0.0020 SOL (0.0%) since starting with 10.00 SOL
  Cash       8.5000 SOL
  Realized   0.0000 SOL

Token          Tokens       Cost   Sell now        PnL       ROI  Mint
DCTY             5.2K     1.0000     1.0022    +0.0022        0%  9hjBLBrc7WZW2H8UQvBAvG5WiTZotXUv2Bdcn4f4pump
Bonk           15.72M     0.5000     0.4998    -0.0002        0%  DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263

"Sell now" is a live Jupiter quote for the whole position, including price impact.
```

## Options

```text
memecoin-paper-trading: practise Solana memecoin trades with fake SOL at real prices

Usage:
  paper buy <mint> <sol>            Buy with paper SOL, filled at a live Jupiter quote
  paper sell <mint|symbol> <percent|all> Sell part or all of a position by mint or symbol (e.g. 50, 25%, all)
  paper portfolio                   Positions valued at what you would get selling now (alias: pf)
  paper history [n]                 Your last n trades (default 20)
  paper reset [sol]                 Start over with a fresh balance (default 10 SOL)

Options:
  --slippage <bps>   Slippage for quotes in basis points (default 100 = 1%)
  --file <path>      Portfolio file (default ~/.blix-paper/portfolio.json, or $PAPER_FILE)
  --json             Machine-readable output
  --help             Show this help

Fills use real Jupiter routes and include price impact, so a trade that would
move a thin pool in real life moves it here too. No wallet, no keys, no real SOL.
```

Note: Symbols are case-insensitive when selling. If multiple open positions share a symbol, sell by mint.

## Environment variables

| Variable | Effect |
|---|---|
| `PAPER_FILE` | Portfolio file to use when `--file` is not given (default `~/.blix-paper/portfolio.json`). |
| `JUP_API_URL` | Jupiter API host for quotes and prices (default `https://lite-api.jup.ag`), e.g. a paid endpoint. |
| `NO_COLOR` | Set to any value to turn off coloured output. Colour is also off when output is not a terminal. |
| `BLIX_NO_FOOTER` | Set to any value to hide the one-line BLIX link printed after `paper portfolio`. |
| `DEBUG` | Set to any value to print the full error and stack trace when a command fails. |

## Portfolio file

The portfolio is plain JSON, so you can back it up, inspect it or chart it. This is what `paper reset` followed by one buy writes (amounts in SOL and whole tokens, times in Unix milliseconds):

```json
{
  "version": 1,
  "startSol": 10,
  "cash": 9.5,
  "positions": {
    "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263": {
      "mint": "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
      "symbol": "Bonk",
      "tokens": 16587600,
      "cost": 0.5,
      "realized": 0,
      "opened": 1795626651463,
      "decimals": 5
    }
  },
  "trades": [
    {
      "side": "buy",
      "mint": "DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
      "symbol": "Bonk",
      "sol": 0.5,
      "tokens": 16587600,
      "price": 3.0142998384335284e-8,
      "impact": 0,
      "time": 1795626651463
    }
  ],
  "createdAt": "2026-11-25T17:10:50.383Z"
}
```

- `startSol`: the starting balance. `cash`: paper SOL not in a position.
- `positions`: open positions keyed by mint. `cost` is the SOL still invested (average cost), `realized` is the PnL from partial sells so far.
- `trades`: every buy and sell, oldest first. Sells also have `pnl`. `impact` is the quote's price impact in percent.
- `closed`: appears after a position is fully sold, with one `{ mint, symbol, realized, opened, closed }` entry per closed position.

## How it works

- Quotes come from Jupiter's free API; token decimals from Jupiter's price API.
- The portfolio file is written atomically, so a crash never corrupts it.

## Limits

- Paper fills do not pay network or priority fees, and nothing is front-run, so real results will be a little worse.
- A token with no Jupiter route (no liquidity yet) cannot be bought or valued.

## Development

```bash
npm test
```

Tests run offline against fixtures, so they never depend on a live API.

## Contributing

Pull requests are welcome, and first-timers are too. Pick an issue labelled [good first issue](https://github.com/blixtrade/memecoin-paper-trading/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) or [help wanted](https://github.com/blixtrade/memecoin-paper-trading/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22), comment that you are taking it, and read [CONTRIBUTING.md](CONTRIBUTING.md). No API keys needed: the tests run offline.

[![Contributors](https://contrib.rocks/image?repo=blixtrade/memecoin-paper-trading)](https://github.com/blixtrade/memecoin-paper-trading/graphs/contributors)

## More free Solana tools from Blix Trade

| Tool | What it does |
|---|---|
| [solana-bubble-map](https://github.com/blixtrade/solana-bubble-map) | Holder bubble map for any Solana or pump.fun token. |
| [pump-fun-tracker](https://github.com/blixtrade/pump-fun-tracker) | Every new pump.fun launch on Solana, live in your terminal, the moment it is created. |
| [solana-rug-checker](https://github.com/blixtrade/solana-rug-checker) | Rug pull scanner for Solana and pump.fun tokens. |
| [solana-memecoin-screener](https://github.com/blixtrade/solana-memecoin-screener) | Screen trending, new and boosted Solana memecoins from the terminal. |
| [solana-wallet-tracker](https://github.com/blixtrade/solana-wallet-tracker) | Follow any Solana wallets and see every memecoin buy and sell they make: token, size in SOL and USD, and a Solscan link. |
| [solana-pnl-tracker](https://github.com/blixtrade/solana-pnl-tracker) | Profit and loss for any Solana wallet's memecoin trades, worked out from its on-chain transactions. |
| [solana-whale-tracker](https://github.com/blixtrade/solana-whale-tracker) | Big buys and sells on any Solana token: net whale flow, every large trade with a Solscan link, and leaderboards of the wallets buying and dumping the most. |
| [memecoin-alert-bot](https://github.com/blixtrade/memecoin-alert-bot) | pump.fun alerts in Telegram and Discord. |
| [pump-fun-mcp](https://github.com/blixtrade/pump-fun-mcp) | An MCP server that gives Claude, Cursor and other AI assistants six Solana memecoin research tools: token info, rug check, top holders, a screener, whale trades and wallet trades. |

Want all of this in one place, live, with AI on every coin? **[Open BLIX](https://blixvip.com/?utm_source=github&utm_medium=readme&utm_campaign=memecoin-paper-trading)**: the Solana memecoin terminal with 0% trading fees.

Need programmatic data for bots, dashboards, or agents? **[memecoinapi.com](https://memecoinapi.com/?utm_source=github&utm_medium=readme-footer&utm_campaign=memecoin-paper-trading)** — 88 Solana, pump.fun & multi-chain endpoints + live WebSocket ([get an API key →](https://memecoinapi.com/keys?utm_source=github&utm_medium=readme-footer&utm_campaign=memecoin-paper-trading)).

## Disclaimer

This is research software, not financial advice. Memecoins are extremely volatile and most go to zero. Never trade more than you can afford to lose. The data comes from free third-party APIs that can be wrong, late or unavailable.

## Programmatic usage

```js
import { newBook, applyBuy, valuation } from "memecoin-paper-trading";

const book = newBook(10);
applyBuy(book, { mint: "<mint>", symbol: "DEMO", solIn: 1, tokensOut: 1000 });
console.log(valuation(book));
```


## Multi-Chain Rug Checkers from Blix Trade

Free, zero-dependency, zero-API-key rug pull & honeypot scanners across major chains:

| Tool | Chains & Checks |
|---|---|
| [**multichain-rug-checker**](https://github.com/blixtrade/multichain-rug-checker) | Universal 15+ chain scanner (ETH, BNB, Base, Arbitrum, Optimism, Polygon, Avalanche, Robinhood Chain, Solana, Sui, TON) |
| [**bnb-rug-checker**](https://github.com/blixtrade/bnb-rug-checker) | BNB Smart Chain (BSC / BEP-20) & Four.meme honeypot simulation, buy/sell taxes, mint, proxy & LP lock |
| [**robinhood-rug-checker**](https://github.com/blixtrade/robinhood-rug-checker) | Robinhood Chain (Mainnet 4663 & Testnet 46630) direct RPC bytecode disassembly, EIP-1967 proxy & holders |
| [**solana-rug-checker**](https://github.com/blixtrade/solana-rug-checker) | Solana & pump.fun authorities, Token-2022 traps, holders, liquidity, `--batch-file` & `--csv` |
| [**base-rug-checker**](https://github.com/blixtrade/base-rug-checker) | Base (Chain ID 8453) Clanker, Virtuals, Aerodrome & Uniswap honeypot & rug scanner |
| [**eth-rug-checker**](https://github.com/blixtrade/eth-rug-checker) | Ethereum Mainnet (ERC-20) & Uniswap honeypot simulation, taxes & LP lock scanner |

## License

[MIT](LICENSE)
