
import { getLatestRate, getHistoricalRates } from "./api.js";

import {
    getHistory,
    saveHistory,
    clearHistory,
    getWatchlist,
    saveWatchlist,
    getManualRates,
    saveManualRates,
    getCache,
    saveCache
} from "./storage.js";

import {
    displayResult,
    displayError,
    displayRateInfo,
    displayHistory,
    displayWatchlist
} from "./ui.js";

// HTML elements
const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from-currency");
const toSelect = document.getElementById("to-currency");
const converterForm = document.getElementById("converter-form");

let chart = null;

// Populate currency dropdowns
async function loadCurrencies() {
    try {
        const response = await fetch("https://api.frankfurter.dev/v2/currencies");

        if (!response.ok) {
            throw new Error("Could not load currencies.");
        }

        const currencies = await response.json();

        const selects = [
            fromSelect,
            toSelect,
            document.getElementById("watch-from"),
            document.getElementById("watch-to")
        ];

        selects.forEach(select => {
            if (!select) return;

            const previousValue = select.value;
            select.innerHTML = "";

            currencies.forEach(currency => {
                const option = document.createElement("option");
                option.value = currency.iso_code;
                option.textContent =
                    `${currency.iso_code} - ${currency.name}`;

                select.appendChild(option);
            });

            select.value = previousValue;
        });

    } catch (error) {
        console.error("Currency loading error:", error);
    }
}

// Convert currency
async function convertCurrency() {
    const amount = Number(amountInput.value);
    const from = fromSelect.value;
    const to = toSelect.value;

    if (!Number.isFinite(amount) || amount <= 0) {
        displayError("Please enter a valid amount.");
        return;
    }

    try {
        let rate;
        let rateDate = new Date().toISOString().slice(0, 10);

        if (from === to) {
            rate = 1;
        } else {
            const manualRates = getManualRates();
            const pair = `${from}_${to}`;

            if (manualRates[pair]) {
                rate = Number(manualRates[pair]);
            } else {
                const result = await getLatestRate(from, to);
                rate = result.rate;
                rateDate = result.date;

                const cache = getCache();
                cache[pair] = result;
                saveCache(cache);
            }
        }

        const convertedAmount = amount * rate;

        displayResult(amount, rate, from, to);
        displayRateInfo(rateDate);

        // Save conversion history
        const history = getHistory();

        history.unshift({
            date: new Date().toLocaleString(),
            amount: amount,
            from: from,
            result: Number(convertedAmount.toFixed(4)),
            to: to,
            rate: rate
        });

        saveHistory(history.slice(0, 20));
        displayHistory(getHistory());

    } catch (error) {
        // Use cached rate if the API is unavailable
        const cache = getCache();
        const cachedRate = cache[`${from}_${to}`];

        if (cachedRate) {
            displayResult(amount, cachedRate.rate, from, to);
            displayRateInfo(`${cachedRate.date} (cached)`);
        } else {
            displayError(error.message);
        }

        console.error(error);
    }
}

// Swap currencies
document.getElementById("swap-button").addEventListener("click", () => {
    const oldFrom = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = oldFrom;
});

// Quick amount buttons
document.querySelectorAll("[data-amount]").forEach(button => {
    button.addEventListener("click", () => {
        amountInput.value = button.dataset.amount;
    });
});

// Convert form
converterForm.addEventListener("submit", event => {
    event.preventDefault();
    convertCurrency();
});

// Load conversion history
displayHistory(getHistory());

// Clear history
document.getElementById("clear-history").addEventListener("click", () => {
    clearHistory();
    displayHistory([]);
});


// Watchlist
const watchlistFrom = document.getElementById("watch-from");
const watchlistTo = document.getElementById("watch-to");

displayWatchlist(getWatchlist());

document.getElementById("add-watchlist").addEventListener("click", () => {
    const from = watchlistFrom.value;
    const to = watchlistTo.value;

    if (from === to) {
        alert("Please select two different currencies.");
        return;
    }

    const watchlist = getWatchlist();
    const exists = watchlist.some(
        item => item.from === from && item.to === to
    );

    if (!exists) {
        watchlist.push({ from, to });
        saveWatchlist(watchlist);
        displayWatchlist(watchlist);
    }
});

// Remove a currency pair from the watchlist
document.getElementById("watchlist-container")
    .addEventListener("click", event => {
        if (event.target.tagName !== "BUTTON") return;

        const index = Number(event.target.dataset.index);

        const watchlist = getWatchlist();
        watchlist.splice(index, 1);

        saveWatchlist(watchlist);
        displayWatchlist(watchlist);
    });


// Manual rate
const manualRateForm = document.getElementById("manual-rate-form");

manualRateForm.addEventListener("submit", event => {
    event.preventDefault();

    const rate = Number(
        document.getElementById("manual-rate-value").value
    );

    const from = fromSelect.value;
    const to = toSelect.value;

    if (!Number.isFinite(rate) || rate <= 0 || from === to) {
        document.getElementById("manual-rate-status").textContent =
            "Enter a valid rate and select different currencies.";
        return;
    }

    const manualRates = getManualRates();
    manualRates[`${from}_${to}`] = rate;

    saveManualRates(manualRates);

    document.getElementById("manual-rate-status").textContent =
        "Manual rate saved successfully.";
});

document.getElementById("reset-manual-rate").addEventListener("click", () => {
    const manualRates = getManualRates();
    delete manualRates[`${fromSelect.value}_${toSelect.value}`];

    saveManualRates(manualRates);

    document.getElementById("manual-rate-status").textContent =
        "Manual rate removed.";
});

// Historical chart
async function loadChart(days = 30) {
    const from = fromSelect.value;
    const to = toSelect.value;

    if (from === to) return;

    const endDate = new Date();
    const startDate = new Date();

    startDate.setDate(endDate.getDate() - days);

    const formatDate = date => date.toISOString().slice(0, 10);

    try {
        const data = await getHistoricalRates(
            from,
            to,
            formatDate(startDate),
            formatDate(endDate)
        );

        if (!data.length) {
            throw new Error("No historical data available.");
        }

        const labels = data.map(item => item.date);
        const rates = data.map(item => item.rate);

        const canvas = document.getElementById("exchange-chart");

        if (chart) {
            chart.destroy();
        }

        chart = new Chart(canvas, {
            type: "line",
            data: {
                labels,
                datasets: [{
                    label: `${from} to ${to}`,
                    data: rates,
                    borderWidth: 2,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });

        document.getElementById("minimum-rate").textContent =
            Math.min(...rates).toFixed(4);

        document.getElementById("maximum-rate").textContent =
            Math.max(...rates).toFixed(4);

        const average = rates.reduce((sum, value) => sum + value, 0)
            / rates.length;

        document.getElementById("average-rate").textContent =
            average.toFixed(4);

    } catch (error) {
        console.error("Chart error:", error);
    }
}

// Chart period buttons
document.querySelectorAll(".period-button").forEach(button => {
    button.addEventListener("click", () => {
        loadChart(Number(button.dataset.period));
    });
});

// Start application
async function init() {
    await loadCurrencies();
    displayHistory(getHistory());
    displayWatchlist(getWatchlist());
}

init();
