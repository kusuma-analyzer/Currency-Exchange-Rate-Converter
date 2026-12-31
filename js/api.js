
const API_URL = "https://api.frankfurter.dev/v2/rates";

// Fetch the latest exchange rate
export async function getLatestRate(base, quote) {
    base = base.toUpperCase();
    quote = quote.toUpperCase();

    // Same currency always has a rate of 1
    if (base === quote) {
        return {
            date: new Date().toISOString().slice(0, 10),
            base,
            quote,
            rate: 1
        };
    }

    const params = new URLSearchParams({
        base,
        quotes: quote
    });

    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
        throw new Error("Unable to fetch the latest exchange rate.");
    }

    const data = await response.json();

    const result = data.find(
        item => item.base === base && item.quote === quote
    );

    if (!result) {
        throw new Error("Exchange rate not available for this currency pair.");
    }

    return result;
}

// Fetch historical exchange rates
export async function getHistoricalRates(base, quote, from, to) {
    base = base.toUpperCase();
    quote = quote.toUpperCase();

    if (base === quote) {
        return [];
    }

    const params = new URLSearchParams({
        base,
        quotes: quote,
        from,
        to
    });

    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
        throw new Error("Unable to fetch historical exchange rates.");
    }

    const data = await response.json();

    return data
        .filter(item => item.base === base && item.quote === quote)
        .sort((a, b) => a.date.localeCompare(b.date));
}
