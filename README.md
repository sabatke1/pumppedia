# PumpPedia - The Memecoin Encyclopedia

A Wikipedia-style static website documenting the Pump.fun platform and the most famous memecoins in the Solana ecosystem.

## Overview

PumpPedia is an educational resource that provides:
- Comprehensive documentation of the Pump.fun platform
- Individual articles for 17+ notable memecoins
- Timeline of launches and key events
- Comparison tables and statistics
- Dark mode support
- Mobile responsive design

## Project Structure

```
PumpPedia/
├── index.html           # Main page
├── pump-fun.html        # Pump.fun platform article
├── tokens.html          # All tokens with filters
├── timeline.html        # Chronological timeline
├── comparativo.html     # Comparison table
├── css/
│   └── style.css        # All styles (Wikipedia-inspired)
├── js/
│   └── app.js           # Main JavaScript (data + functionality)
├── tokens/              # Individual token pages
│   ├── pnut.html
│   ├── goat.html
│   ├── wif.html
│   ├── bonk.html
│   └── ...
├── data/
│   └── tokens.json      # Token data (for reference)
└── README.md
```

## How to Run Locally

### Option 1: Open directly
Simply open `index.html` in your web browser. The site is fully static and requires no build step.

### Option 2: Local server (recommended)
Using Python:
```bash
cd PumpPedia
python -m http.server 8000
```
Then open http://localhost:8000

Using Node.js:
```bash
npx serve PumpPedia
```

Using VS Code:
- Install "Live Server" extension
- Right-click on index.html → "Open with Live Server"

## How to Deploy

### GitHub Pages
1. Push to a GitHub repository
2. Go to Settings → Pages
3. Select "main" branch and root folder
4. Site will be available at `https://username.github.io/PumpPedia`

### Netlify
1. Drag and drop the PumpPedia folder to netlify.com/drop
2. Or connect your GitHub repo for automatic deployments

### Vercel
1. Push to GitHub
2. Import project at vercel.com
3. No configuration needed for static sites

### Any Static Host
The site is pure HTML/CSS/JS with no build requirements. Upload to any static hosting:
- AWS S3 + CloudFront
- Cloudflare Pages
- Surge.sh (`surge PumpPedia`)
- Firebase Hosting

## Features

### Implemented
- Wikipedia-style clean design
- Infoboxes for all tokens
- Search functionality (filters by name, ticker, category)
- Filter by status (Graduated/Active/Dead)
- Filter by category (Animal, AI, Celebrity, etc.)
- Filter by blockchain (Solana, Ethereum, Base)
- Dark mode with localStorage persistence
- Mobile responsive layout
- Timeline of launches
- Comparison table sorted by ATH market cap
- Individual article pages for major tokens

### Token Categories
- **Animals**: PNUT, GOAT, FWOG, POPCAT, WIF, BONK, SLERF, MOODENG
- **AI**: GOAT, FARTCOIN
- **Celebrities**: MOTHER, DADDY, HAWK
- **Classic Memes**: GIGA, MOG, SPX6900, BRETT, BOME

## Data Sources

All data was researched from:
- CoinMarketCap
- CoinGecko
- Wikipedia
- CoinDesk
- The Block
- CryptoSlate
- Official project sources

**Note**: Cryptocurrency data changes rapidly. Market caps and prices shown are historical/approximate.

## Adding New Tokens

1. Add token data to `tokenData` object in `js/app.js`
2. Create a new HTML file in `tokens/` folder using existing templates
3. Update sidebar links as needed

Token data structure:
```javascript
{
  "id": "token-id",
  "name": "Token Name",
  "ticker": "TICKER",
  "blockchain": "Solana",
  "launchDate": "2024-01-01",
  "launchPlatform": "Pump.fun",
  "status": "graduated", // graduated, active, or dead
  "category": ["animal", "meme"],
  "athMarketCap": "$1B",
  "currentMarketCap": "~$100M",
  "athPrice": "$1.00",
  "totalSupply": "1,000,000,000",
  "creator": "Anonymous",
  "exchanges": ["Binance", "Coinbase"],
  "icon": ""
}
```

## Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --bg-primary: #ffffff;
  --text-primary: #202122;
  --link-color: #3366cc;
  /* ... */
}
```

### Dark Mode Colors
```css
[data-theme="dark"] {
  --bg-primary: #1a1a2e;
  /* ... */
}
```

## Disclaimer

This is an independent educational project. The information provided:
- Does NOT constitute financial advice
- Is for educational/historical documentation only
- May not reflect current market conditions
- Should not be used for investment decisions

Memecoins are extremely high-risk assets. The vast majority lose most or all of their value.

## License

MIT License - Feel free to use, modify, and distribute.

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

Areas for contribution:
- Additional token articles
- Updated market data
- UI/UX improvements
- Additional languages
- Bug fixes
