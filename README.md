# Aptamil Stock Finder

A web application and Python scraping tool to find **Aptamil Profutura Synbiotic+ Stage 2** availability across Auckland retailers.

## 🎯 Overview

This project helps parents find baby formula stock across major New Zealand retailers:
- **Chemist Warehouse** - Pharmacy chain with Click & Collect service
- **Pak'nSave** - Discount supermarket
- **Countdown** - Major supermarket chain

The solution includes:
1. **Python Scraping Scripts** - Collect store data and stock information
2. **React Website** - Beautiful, responsive interface to browse available stores

## 📁 Project Structure

```
├── stock_checker.py                 # Basic stock checker with web scraping
├── stock_checker_advanced.py        # Advanced scraper with store locator data
├── client/
│   ├── public/
│   │   └── stock_data.json         # Generated store data (JSON format)
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx            # Main page component
│   │   ├── components/             # Reusable UI components
│   │   ├── App.tsx                 # Main app component with routing
│   │   └── index.css               # Global styles with Healthcare-Minimalist design
│   └── index.html                  # HTML entry point
├── package.json                     # Node.js dependencies
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites
- Python 3.7+
- Node.js 18+
- pnpm (or npm/yarn)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/CindyJiang959/aptamil-stock-finder.git
   cd aptamil-stock-finder
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Run the development server:**
   ```bash
   pnpm dev
   ```
   The website will be available at `http://localhost:3000`

## 🐍 Python Scripts

### `stock_checker_advanced.py` (Recommended)

The advanced scraper collects store information from major retailers and generates a JSON file with stock data.

**Usage:**
```bash
python3 stock_checker_advanced.py
```

**Output:**
- Generates `stock_data.json` with store locations and availability
- Displays results in terminal
- Saves data for website consumption

**Features:**
- Collects data from Chemist Warehouse, Pak'nSave, and Countdown
- Filters for Auckland region stores
- Includes store names, suburbs, postcodes, and stock status
- Timestamps each entry

### `stock_checker.py`

Basic stock checker with web scraping capabilities. Good for understanding the scraping approach.

**Usage:**
```bash
python3 stock_checker.py
```

## 🎨 Website Features

### Healthcare-Minimalist Design
The website uses a professional, trust-focused design with:
- **Medical Blue** (#0066CC) - Conveys trust and healthcare credibility
- **Sage Green** (#6B9E7F) - Natural, nurturing feeling
- **Warm Coral** (#FF6B4A) - Availability/stock status indicators
- Clean whitespace and high contrast for clarity

### Functionality

1. **Search** - Find stores by name, suburb, or postcode
2. **Filter by Retailer** - View stores from specific retailers
3. **Filter by Suburb** - Find stores in your area
4. **Store Details** - See location, price, availability, and retailer info
5. **Direct Links** - Quick access to retailer websites

### Responsive Design
- Mobile-first approach
- Optimized for tablets and desktops
- Touch-friendly interface

## 📊 Data Format

The `stock_data.json` file contains:

```json
{
  "product": "Aptamil Profutura Synbiotic+ Stage 2",
  "region": "Auckland, New Zealand",
  "total_stores": 19,
  "stores": [
    {
      "retailer": "Chemist Warehouse",
      "store_name": "Chemist Warehouse - Westfield Wairau",
      "suburb": "Wairau Valley",
      "postcode": "0627",
      "product": "Aptamil Profutura Synbiotic+ Stage 2",
      "price": "$46.99 NZD",
      "availability": "Check in-store or Click & Collect",
      "url": "https://www.chemistwarehouse.co.nz",
      "status": "Available (Click & Collect)",
      "last_updated": "2026-01-18T15:17:43.892143"
    }
    // ... more stores
  ],
  "generated_at": "2026-01-18T15:17:43.893133",
  "note": "Stock information is based on typical availability. Please verify with retailers for real-time stock."
}
```

## 🛠️ Development

### Build for Production
```bash
pnpm build
```

### Run Production Build
```bash
pnpm start
```

### Type Checking
```bash
pnpm check
```

### Format Code
```bash
pnpm format
```

## 🔄 Updating Store Data

To refresh store availability:

1. Run the Python scraper:
   ```bash
   python3 stock_checker_advanced.py
   ```

2. Copy the generated `stock_data.json` to the public folder:
   ```bash
   cp stock_data.json client/public/stock_data.json
   ```

3. Rebuild and redeploy the website

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚠️ Important Notes

- Stock information is based on typical availability patterns
- For real-time stock verification, always check directly with retailers
- Prices and availability may vary by location
- Click & Collect services may have specific terms and conditions

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report issues
- Suggest improvements
- Add support for more retailers
- Improve the scraping logic

## 📄 License

MIT License - See LICENSE file for details

## 👨‍💻 Author

Created by CindyJiang959

## 🔗 Links

- **Website**: [Aptamil Stock Finder](https://aptamil-stock-finder.manus.space)
- **GitHub**: [CindyJiang959/aptamil-stock-finder](https://github.com/CindyJiang959/aptamil-stock-finder)
- **Retailers**:
  - [Chemist Warehouse NZ](https://www.chemistwarehouse.co.nz)
  - [Pak'nSave](https://www.paknsave.co.nz)
  - [Countdown](https://www.woolworths.co.nz)

## 📞 Support

For issues or questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include screenshots if relevant

---

**Last Updated:** January 2026
