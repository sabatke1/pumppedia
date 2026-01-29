// PumpPedia - Main JavaScript Application

// Token Data (embedded for static site)
const tokenData = {
  "tokens": [
    {
      "id": "pnut",
      "name": "Peanut the Squirrel",
      "ticker": "PNUT",
      "blockchain": "Solana",
      "launchDate": "2024-11-01",
      "launchPlatform": "Pump.fun",
      "status": "graduated",
      "category": ["animal", "viral", "political"],
      "athMarketCap": "$1.3B",
      "currentMarketCap": "~$71M",
      "athPrice": "$2.47",
      "totalSupply": "999,842,587 PNUT",
      "creator": "Anonymous",
      "exchanges": ["Binance", "OKX", "Gate", "Coinbase"],
      "icon": ""
    },
    {
      "id": "goat",
      "name": "Goatseus Maximus",
      "ticker": "GOAT",
      "blockchain": "Solana",
      "launchDate": "2024-10-10",
      "launchPlatform": "Pump.fun",
      "status": "graduated",
      "category": ["ai", "experimental", "viral"],
      "athMarketCap": "$1.3B",
      "currentMarketCap": "~$33M",
      "athPrice": "$1.37",
      "totalSupply": "1,000,000,000 GOAT",
      "creator": "Anonymous (promoted by Truth Terminal AI)",
      "exchanges": ["Binance", "BitGet", "BitMEX", "Raydium"],
      "icon": ""
    },
    {
      "id": "fwog",
      "name": "FWOG",
      "ticker": "FWOG",
      "blockchain": "Solana",
      "launchDate": "2024-07-21",
      "launchPlatform": "Pump.fun",
      "status": "graduated",
      "category": ["animal", "meme"],
      "athMarketCap": "$500M",
      "currentMarketCap": "~$261M",
      "athPrice": "$0.52",
      "totalSupply": "989,982,811 FWOG",
      "creator": "Anonymous",
      "exchanges": ["Raydium", "Jupiter", "MEXC"],
      "icon": ""
    },
    {
      "id": "popcat",
      "name": "Popcat",
      "ticker": "POPCAT",
      "blockchain": "Solana",
      "launchDate": "2024-01-01",
      "launchPlatform": "Pump.fun",
      "status": "graduated",
      "category": ["animal", "meme", "classic"],
      "athMarketCap": "$1.5B",
      "currentMarketCap": "~$200M",
      "athPrice": "$2.07",
      "totalSupply": "979,974,293 POPCAT",
      "creator": "Anonymous (CTO by Jpeggler)",
      "exchanges": ["Binance", "Coinbase", "Kraken", "KuCoin"],
      "icon": ""
    },
    {
      "id": "wif",
      "name": "dogwifhat",
      "ticker": "WIF",
      "blockchain": "Solana",
      "launchDate": "2023-11-20",
      "launchPlatform": "Pre-Pump.fun",
      "status": "graduated",
      "category": ["animal", "meme", "dog"],
      "athMarketCap": "$4.8B",
      "currentMarketCap": "~$308M",
      "athPrice": "$4.83",
      "totalSupply": "998,839,541 WIF",
      "creator": "Anonymous",
      "exchanges": ["Binance", "Coinbase", "Kraken", "OKX", "Bybit"],
      "icon": ""
    },
    {
      "id": "brett",
      "name": "Brett",
      "ticker": "BRETT",
      "blockchain": "Base",
      "launchDate": "2024-02-24",
      "launchPlatform": "Base Chain",
      "status": "graduated",
      "category": ["meme", "character", "art"],
      "athMarketCap": "$2.3B",
      "currentMarketCap": "~$400M",
      "athPrice": "$0.20",
      "totalSupply": "10,000,000,000 BRETT",
      "creator": "Anonymous",
      "exchanges": ["Coinbase", "Kraken", "KuCoin", "Uniswap"],
      "icon": ""
    },
    {
      "id": "bonk",
      "name": "Bonk",
      "ticker": "BONK",
      "blockchain": "Solana",
      "launchDate": "2022-12-25",
      "launchPlatform": "Native Airdrop",
      "status": "graduated",
      "category": ["animal", "dog", "community", "og"],
      "athMarketCap": "$3.5B",
      "currentMarketCap": "~$1.15B",
      "athPrice": "$0.00004547",
      "totalSupply": "93,526,183,799,031 BONK",
      "creator": "Anonymous",
      "exchanges": ["Binance", "Coinbase", "Kraken", "OKX", "Bybit"],
      "icon": ""
    },
    {
      "id": "bome",
      "name": "BOOK OF MEME",
      "ticker": "BOME",
      "blockchain": "Solana",
      "launchDate": "2024-03-14",
      "launchPlatform": "Presale",
      "status": "graduated",
      "category": ["meme", "art", "storage"],
      "athMarketCap": "$1.2B",
      "currentMarketCap": "~$437M",
      "athPrice": "$0.028",
      "totalSupply": "69,000,000,000 BOME",
      "creator": "Darkfarms",
      "exchanges": ["Binance", "KuCoin", "Gate", "MEXC"],
      "icon": ""
    },
    {
      "id": "slerf",
      "name": "SLERF",
      "ticker": "SLERF",
      "blockchain": "Solana",
      "launchDate": "2024-03-17",
      "launchPlatform": "Presale",
      "status": "graduated",
      "category": ["animal", "meme", "disaster"],
      "athMarketCap": "$750M",
      "currentMarketCap": "~$15M",
      "athPrice": "$1.40",
      "totalSupply": "500,000,000 SLERF",
      "creator": "@Slerfsol",
      "exchanges": ["Raydium", "Jupiter", "MEXC", "Gate"],
      "icon": ""
    },
    {
      "id": "mother",
      "name": "MOTHER",
      "ticker": "MOTHER",
      "blockchain": "Solana",
      "launchDate": "2024-05-28",
      "launchPlatform": "Pump.fun",
      "status": "graduated",
      "category": ["celebrity", "music"],
      "athMarketCap": "$200M",
      "currentMarketCap": "~$6M",
      "athPrice": "$0.23",
      "totalSupply": "1,000,000,000 MOTHER",
      "creator": "Iggy Azalea",
      "exchanges": ["Raydium", "Jupiter", "MEXC"],
      "icon": ""
    },
    {
      "id": "daddy",
      "name": "DADDY TATE",
      "ticker": "DADDY",
      "blockchain": "Solana",
      "launchDate": "2024-06-09",
      "launchPlatform": "Solana Native",
      "status": "active",
      "category": ["celebrity", "controversial"],
      "athMarketCap": "$300M",
      "currentMarketCap": "~$18M",
      "athPrice": "$0.2565",
      "totalSupply": "999,690,000 DADDY",
      "creator": "Anonymous (Andrew Tate)",
      "exchanges": ["Raydium", "Jupiter", "Gate", "BitGet"],
      "icon": ""
    },
    {
      "id": "hawk",
      "name": "HAWK",
      "ticker": "HAWK",
      "blockchain": "Solana",
      "launchDate": "2024-12-04",
      "launchPlatform": "Solana Native",
      "status": "dead",
      "category": ["celebrity", "viral", "scam"],
      "athMarketCap": "$490M",
      "currentMarketCap": "~$3M",
      "athPrice": "$0.05",
      "totalSupply": "1,000,000,000 HAWK",
      "creator": "Haliey Welch Team",
      "exchanges": ["Raydium", "Jupiter"],
      "icon": ""
    },
    {
      "id": "giga",
      "name": "Gigachad",
      "ticker": "GIGA",
      "blockchain": "Solana",
      "launchDate": "2024-01-03",
      "launchPlatform": "Pump.fun",
      "status": "graduated",
      "category": ["meme", "fitness", "culture"],
      "athMarketCap": "$850M",
      "currentMarketCap": "~$26M",
      "athPrice": "$0.0962",
      "totalSupply": "10,000,000,000 GIGA",
      "creator": "Anonymous",
      "exchanges": ["Coinbase", "Kraken", "Gate", "MEXC"],
      "icon": ""
    },
    {
      "id": "mog",
      "name": "Mog Coin",
      "ticker": "MOG",
      "blockchain": "Ethereum",
      "launchDate": "2023-07-19",
      "launchPlatform": "Uniswap",
      "status": "graduated",
      "category": ["meme", "cat", "culture"],
      "athMarketCap": "$1B",
      "currentMarketCap": "~$122M",
      "athPrice": "$0.00000405",
      "totalSupply": "420,690,000,000,000 MOG",
      "creator": "Anonymous (Milady holders)",
      "exchanges": ["Coinbase", "Kraken", "Uniswap", "Aerodrome"],
      "icon": ""
    },
    {
      "id": "spx",
      "name": "SPX6900",
      "ticker": "SPX",
      "blockchain": "Ethereum",
      "launchDate": "2023-08-13",
      "launchPlatform": "Ethereum Native",
      "status": "graduated",
      "category": ["meme", "satire", "finance"],
      "athMarketCap": "$1.2B",
      "currentMarketCap": "~$350M",
      "athPrice": "$2.27",
      "totalSupply": "1,000,000,000 SPX",
      "creator": "Anonymous",
      "exchanges": ["Kraken", "Bybit", "Gate", "Uniswap"],
      "icon": ""
    },
    {
      "id": "fartcoin",
      "name": "Fartcoin",
      "ticker": "FARTCOIN",
      "blockchain": "Solana",
      "launchDate": "2024-10-18",
      "launchPlatform": "Pump.fun",
      "status": "graduated",
      "category": ["ai", "humor", "viral"],
      "athMarketCap": "$2.5B",
      "currentMarketCap": "~$262M",
      "athPrice": "$2.52",
      "totalSupply": "1,000,000,000 FARTCOIN",
      "creator": "Anonymous (Truth Terminal)",
      "exchanges": ["Coinbase", "Kraken", "Hyperliquid", "Jupiter"],
      "icon": ""
    },
    {
      "id": "moodeng",
      "name": "Moo Deng",
      "ticker": "MOODENG",
      "blockchain": "Solana",
      "launchDate": "2024-09-11",
      "launchPlatform": "Pump.fun",
      "status": "graduated",
      "category": ["animal", "viral", "cute"],
      "athMarketCap": "$600M",
      "currentMarketCap": "~$100M",
      "athPrice": "$0.68",
      "totalSupply": "990,000,000 MOODENG",
      "creator": "Anonymous",
      "exchanges": ["Binance", "Coinbase", "Kraken", "KuCoin"],
      "icon": ""
    }
  ]
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  initTheme();
  initSearch();
  initFilters();
  renderTokenGrid();
  renderTimeline();
  renderComparisonTable();
  initMobileMenu();
  handleURLParams();
});

// Theme Management
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('pumppedia-theme') || 'light';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('pumppedia-theme', newTheme);
  updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? 'Light' : 'Dark';
    themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

// Search Functionality
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  const searchButton = document.getElementById('searchButton');

  if (searchInput) {
    searchInput.addEventListener('keyup', function(e) {
      if (e.key === 'Enter') {
        performSearch(this.value);
      }
    });
  }

  if (searchButton) {
    searchButton.addEventListener('click', function() {
      performSearch(searchInput.value);
    });
  }
}

function performSearch(query) {
  if (!query.trim()) return;

  const lowerQuery = query.toLowerCase();
  const results = tokenData.tokens.filter(token =>
    token.name.toLowerCase().includes(lowerQuery) ||
    token.ticker.toLowerCase().includes(lowerQuery) ||
    token.category.some(cat => cat.toLowerCase().includes(lowerQuery))
  );

  if (results.length === 1) {
    window.location.href = `tokens/${results[0].id}.html`;
  } else if (results.length > 1) {
    renderTokenGrid(results);
    const grid = document.getElementById('tokenGrid');
    if (grid) {
      grid.scrollIntoView({ behavior: 'smooth' });
    }
  } else {
    alert(`No results found for "${query}"`);
  }
}

// URL Parameter Handling
function handleURLParams() {
  const urlParams = new URLSearchParams(window.location.search);
  const status = urlParams.get('status');
  const category = urlParams.get('category');

  if (status || category) {
    let filtered = [...tokenData.tokens];

    if (status) {
      filtered = filtered.filter(t => t.status === status);
      const statusFilter = document.getElementById('statusFilter');
      if (statusFilter) statusFilter.value = status;
    }

    if (category) {
      filtered = filtered.filter(t => t.category.includes(category));
      const categoryFilter = document.getElementById('categoryFilter');
      if (categoryFilter) categoryFilter.value = category;
    }

    renderTokenGrid(filtered);
  }
}

// Filter Functionality
function initFilters() {
  const statusFilter = document.getElementById('statusFilter');
  const categoryFilter = document.getElementById('categoryFilter');
  const blockchainFilter = document.getElementById('blockchainFilter');
  const sortFilter = document.getElementById('sortFilter');

  [statusFilter, categoryFilter, blockchainFilter, sortFilter].forEach(filter => {
    if (filter) {
      filter.addEventListener('change', applyFilters);
    }
  });
}

function applyFilters() {
  const statusFilter = document.getElementById('statusFilter');
  const categoryFilter = document.getElementById('categoryFilter');
  const blockchainFilter = document.getElementById('blockchainFilter');
  const sortFilter = document.getElementById('sortFilter');

  let filtered = [...tokenData.tokens];

  if (statusFilter && statusFilter.value) {
    filtered = filtered.filter(t => t.status === statusFilter.value);
  }

  if (categoryFilter && categoryFilter.value) {
    filtered = filtered.filter(t => t.category.includes(categoryFilter.value));
  }

  if (blockchainFilter && blockchainFilter.value) {
    filtered = filtered.filter(t => t.blockchain === blockchainFilter.value);
  }

  if (sortFilter) {
    switch (sortFilter.value) {
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'date':
        filtered.sort((a, b) => new Date(b.launchDate) - new Date(a.launchDate));
        break;
      case 'mcap':
        filtered.sort((a, b) => parseMarketCap(b.athMarketCap) - parseMarketCap(a.athMarketCap));
        break;
    }
  }

  renderTokenGrid(filtered);
}

function parseMarketCap(mcap) {
  if (!mcap) return 0;
  const num = parseFloat(mcap.replace(/[^0-9.]/g, ''));
  if (mcap.includes('B')) return num * 1000000000;
  if (mcap.includes('M')) return num * 1000000;
  if (mcap.includes('K')) return num * 1000;
  return num;
}

// Render Token Grid
function renderTokenGrid(tokens = tokenData.tokens) {
  const grid = document.getElementById('tokenGrid');
  if (!grid) return;

  grid.innerHTML = tokens.map(token => `
    <div class="token-card">
      <div class="token-card-header">
        <div class="token-card-icon">${token.icon}</div>
        <div class="token-card-name">${token.name}</div>
        <div class="token-card-ticker">$${token.ticker}</div>
      </div>
      <div class="token-card-body">
        <div class="token-card-stat">
          <span class="label">Blockchain</span>
          <span class="value">${token.blockchain}</span>
        </div>
        <div class="token-card-stat">
          <span class="label">ATH Market Cap</span>
          <span class="value">${token.athMarketCap}</span>
        </div>
        <div class="token-card-stat">
          <span class="label">Launch</span>
          <span class="value">${formatDate(token.launchDate)}</span>
        </div>
        <div class="token-card-stat">
          <span class="label">Status</span>
          <span class="value">
            <span class="status-badge status-${token.status}">${translateStatus(token.status)}</span>
          </span>
        </div>
      </div>
      <div class="token-card-footer">
        <a href="tokens/${token.id}.html" class="token-card-link">Read full article →</a>
      </div>
    </div>
  `).join('');
}

// Render Timeline
function renderTimeline() {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  const sortedTokens = [...tokenData.tokens].sort((a, b) =>
    new Date(b.launchDate) - new Date(a.launchDate)
  );

  timeline.innerHTML = sortedTokens.slice(0, 10).map(token => `
    <div class="timeline-item">
      <div class="timeline-date">${formatDate(token.launchDate)}</div>
      <div class="timeline-content">
        <strong><a href="tokens/${token.id}.html">${token.name}</a></strong> ($${token.ticker})
        launched on ${token.launchPlatform}
        <span class="status-badge status-${token.status}" style="margin-left: 10px;">${translateStatus(token.status)}</span>
      </div>
    </div>
  `).join('');
}

// Render Comparison Table
function renderComparisonTable() {
  const table = document.getElementById('comparisonTable');
  if (!table) return;

  const sortedByMcap = [...tokenData.tokens].sort((a, b) =>
    parseMarketCap(b.athMarketCap) - parseMarketCap(a.athMarketCap)
  );

  table.innerHTML = `
    <thead>
      <tr>
        <th>#</th>
        <th>Token</th>
        <th>Ticker</th>
        <th>Blockchain</th>
        <th>ATH Market Cap</th>
        <th>Current Market Cap</th>
        <th>Status</th>
        <th>Launch</th>
      </tr>
    </thead>
    <tbody>
      ${sortedByMcap.map((token, index) => `
        <tr>
          <td>${index + 1}</td>
          <td><a href="tokens/${token.id}.html">${token.icon} ${token.name}</a></td>
          <td><code>$${token.ticker}</code></td>
          <td>${token.blockchain}</td>
          <td>${token.athMarketCap}</td>
          <td>${token.currentMarketCap}</td>
          <td><span class="status-badge status-${token.status}">${translateStatus(token.status)}</span></td>
          <td>${formatDate(token.launchDate)}</td>
        </tr>
      `).join('')}
    </tbody>
  `;
}

// Mobile Menu
function initMobileMenu() {
  const menuToggle = document.getElementById('mobileMenuToggle');
  const sidebar = document.querySelector('.sidebar');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function() {
      sidebar.classList.toggle('open');
    });
  }
}

// Utility Functions
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function translateStatus(status) {
  const translations = {
    'graduated': 'Graduated',
    'active': 'Active',
    'dead': 'Dead'
  };
  return translations[status] || status;
}

function translateCategory(category) {
  const translations = {
    'animal': 'Animal',
    'viral': 'Viral',
    'political': 'Political',
    'ai': 'AI',
    'experimental': 'Experimental',
    'meme': 'Meme',
    'classic': 'Classic',
    'dog': 'Dog',
    'character': 'Character',
    'art': 'Art',
    'community': 'Community',
    'og': 'OG',
    'storage': 'Storage',
    'disaster': 'Disaster',
    'celebrity': 'Celebrity',
    'music': 'Music',
    'controversial': 'Controversial',
    'scam': 'Scam',
    'fitness': 'Fitness',
    'culture': 'Culture',
    'cat': 'Cat',
    'satire': 'Satire',
    'finance': 'Finance',
    'humor': 'Humor',
    'cute': 'Cute'
  };
  return translations[category] || category;
}

// Export for use in other scripts
window.PumpPedia = {
  tokenData,
  formatDate,
  translateStatus,
  translateCategory,
  parseMarketCap
};
