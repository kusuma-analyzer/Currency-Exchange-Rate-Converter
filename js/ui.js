
// Display conversion result
export function displayResult(amount, rate, from, to) {
    document.getElementById("result-amount").textContent =
        `${new Intl.NumberFormat().format(amount * rate)} ${to}`;

    document.getElementById("exchange-rate").textContent =
        `1 ${from} = ${rate} ${to}`;

    document.getElementById("conversion-result").hidden = false;
}

// Display error messages
export function displayError(message) {
    const result = document.getElementById("conversion-result");

    result.hidden = false;
    document.getElementById("result-amount").textContent = message;
    document.getElementById("exchange-rate").textContent = "";
}

// Display API source and update time
export function displayRateInfo(date) {
    document.getElementById("rate-source").textContent =
        "Source: Frankfurter API";

    document.getElementById("last-updated").textContent =
        `Rate date: ${date}`;
}

// Display conversion history
export function displayHistory(history) {
    const tableBody = document.getElementById("history-table-body");

    tableBody.innerHTML = "";

    history.forEach(item => {
        const row = document.createElement("tr");

        [
            item.date,
            `${item.amount} ${item.from}`,
            `${item.result} ${item.to}`,
            item.rate
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });
}

// Display watchlist

export function displayWatchlist(watchlist) {
    const container = document.getElementById("watchlist-container");

    container.innerHTML = "";

    watchlist.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "watchlist-item";

        const name = document.createElement("span");
        name.textContent = `${item.from} → ${item.to}`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.type = "button";
        removeButton.dataset.index = index;

        row.appendChild(name);
        row.appendChild(removeButton);

        container.appendChild(row);
    });
}
