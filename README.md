# CurrencyX – Currency Exchange Rate Converter

CurrencyX is a responsive currency exchange rate converter built using HTML, CSS, and vanilla JavaScript. It allows users to convert currencies using exchange rates, explore historical rate trends, and manage their favourite currency pairs.

## Features

- **Live Currency Conversion:** Convert between supported currencies using exchange rates from the Frankfurter API.
- **Currency Swap:** Quickly switch the selected base and target currencies.
- **Quick Amount Selection:** Choose preset amounts for faster conversion.
- **Historical Exchange Rates:** View exchange rate trends across 30-day, 90-day, and 1-year periods.
- **Rate Statistics:** View minimum, maximum, and average historical rates.
- **Currency Watchlist:** Save and remove frequently used currency pairs.
- **Manual Exchange Rate:** Apply a custom exchange rate or reset to the API rate.
- **Conversion History:** View previous conversions and clear the history.
- **Local Storage:** Save watchlist, conversion history, and manual rates in the browser.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Chart.js – Historical exchange rate chart
- Frankfurter API – Currency and exchange rate data
- Browser Local Storage – Saving user data

## API Used

Currency data and exchange rates are retrieved from the [Frankfurter API](https://frankfurter.dev/).

- Latest exchange rates: `https://api.frankfurter.dev/v2/rates`
- Available currencies: `https://api.frankfurter.dev/v2/currencies`

## Project Structure

```text
Currency-Exchange-Rate-Converter/
├── assets/
│   └── images/
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── api.js
│   ├── app.js
│   ├── storage.js
│   └── ui.js
├── index.html
├── README.md
├── .gitignore
├── netlify.toml
└── vercel.json
```

## How to Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/kusuma-analyzer/Currency-Exchange-Rate-Converter.git
   ```

2. Open the project folder in Visual Studio Code.

3. Run `index.html` using the Live Server extension.

4. Make sure you have an internet connection to retrieve exchange rate data.

## Live Demo

- **Netlify:** To be added after deployment.
- **Vercel:** To be added after deployment.

## Limitations

- Exchange rate availability depends on the external API.
- An internet connection is required to retrieve exchange rate data.
- Saved watchlist and conversion history are stored locally in the browser and are not synced between devices.
- Manual exchange rates are user-entered values and may not reflect actual market rates.

## AI Declaration

AI assistance was used for coding guidance, debugging, and understanding implementation concepts. The project was reviewed and tested during development.

## Author

**Kusuma**

- GitHub: [kusuma-analyzer](https://github.com/kusuma-analyzer)
- Repository: [Currency Exchange Rate Converter](https://github.com/kusuma-analyzer/Currency-Exchange-Rate-Converter)
