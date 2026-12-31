
const HISTORY_KEY = "currencyx-history";
const WATCHLIST_KEY = "currencyx-watchlist";
const MANUAL_RATE_KEY = "currencyx-manual-rates";
const CACHE_KEY = "currencyx-cache";

// Get saved data safely
function getStoredData(key, fallback = []) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    } catch (error) {
        console.error("Error reading saved data:", error);
        return fallback;
    }
}

// Save data
function saveStoredData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Conversion history
export function getHistory() {
    return getStoredData(HISTORY_KEY);
}

export function saveHistory(history) {
    saveStoredData(HISTORY_KEY, history);
}

export function clearHistory() {
    localStorage.removeItem(HISTORY_KEY);
}

// Watchlist
export function getWatchlist() {
    return getStoredData(WATCHLIST_KEY);
}

export function saveWatchlist(watchlist) {
    saveStoredData(WATCHLIST_KEY, watchlist);
}

// Manual rates
export function getManualRates() {
    return getStoredData(MANUAL_RATE_KEY, {});
}

export function saveManualRates(rates) {
    saveStoredData(MANUAL_RATE_KEY, rates);
}

// API cache
export function getCache() {
    return getStoredData(CACHE_KEY, {});
}

export function saveCache(cache) {
    saveStoredData(CACHE_KEY, cache);
}
