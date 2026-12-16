// Calls the Flask API and returns { ok, status, data }. Never throws so one place handles every error.
async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

const nextButton = document.getElementById("next");
const copyButton = document.getElementById("copy-btn");
const secondaryActions = document.getElementById("secondary-actions");
const btnSpinner = document.getElementById("btn-spinner");
const btnLabel = document.getElementById("btn-label");
const messageEl = document.getElementById("message");
const quoteFigure = document.getElementById("quote");
const quotePlaceholder = document.getElementById("quote-placeholder");
const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const historyList = document.getElementById("history");
const emptyHistoryEl = document.getElementById("empty-history");
const historyCountEl = document.getElementById("history-count");

let currentQuote = null;

function setMessage(text, type) {
  messageEl.textContent = text;
  messageEl.classList.remove("is-success", "is-error");
  if (type === "success") messageEl.classList.add("is-success");
  if (type === "error") messageEl.classList.add("is-error");
}

function setLoading(isLoading) {
  nextButton.disabled = isLoading;
  btnSpinner.hidden = !isLoading;
  btnLabel.textContent = isLoading ? "Fetching..." : "New Quote";
}

function showQuote(quote) {
  if (!quote || typeof quote.text !== "string") return;
  currentQuote = quote;
  quoteTextEl.textContent = quote.text;
  quoteAuthorEl.textContent = quote.author || "Unknown";
  quotePlaceholder.hidden = true;
  quoteFigure.hidden = false;
  secondaryActions.hidden = false;

  // Retrigger subtle entrance animation
  quoteFigure.style.animation = "none";
  void quoteFigure.offsetWidth;
  quoteFigure.style.animation = "";
}

function showHistory(quotes) {
  historyList.replaceChildren();
  const items = Array.isArray(quotes) ? quotes : [];

  historyCountEl.textContent = `${items.length} saved`;
  emptyHistoryEl.hidden = items.length > 0;

  for (const item of items) {
    const li = document.createElement("li");
    li.title = "Click to spotlight this quote";

    const textP = document.createElement("p");
    textP.className = "history-quote";
    textP.textContent = item.text;

    const metaDiv = document.createElement("div");
    metaDiv.className = "history-meta";

    const authorSpan = document.createElement("small");
    authorSpan.className = "history-author";
    authorSpan.textContent = item.author;

    metaDiv.appendChild(authorSpan);

    if (item.fetched_at) {
      const timeSpan = document.createElement("small");
      timeSpan.textContent = item.fetched_at;
      metaDiv.appendChild(timeSpan);
    }

    li.appendChild(textP);
    li.appendChild(metaDiv);

    li.addEventListener("click", () => {
      showQuote(item);
      setMessage("Loaded quote from your saved history.", "success");
    });

    historyList.appendChild(li);
  }
}

async function copyCurrentQuote() {
  if (!currentQuote) return;
  const formatted = `"${currentQuote.text}" — ${currentQuote.author}`;
  try {
    await navigator.clipboard.writeText(formatted);
    setMessage("Quote copied to clipboard.", "success");
  } catch {
    setMessage("Could not copy quote.", "error");
  }
}

async function loadHistory() {
  const result = await api("GET", "/api/history");
  if (result.ok && Array.isArray(result.data)) {
    showHistory(result.data);
  }
}

async function getQuote() {
  setLoading(true);
  setMessage("", "");

  const result = await api("GET", "/api/quote");

  if (result.ok && result.data && result.data.quote) {
    showQuote(result.data.quote);
    showHistory(result.data.history);
    setMessage("New quote loaded.", "success");
  } else {
    setMessage(errorText(result.data), "error");
    if (result.data && Array.isArray(result.data.history)) {
      showHistory(result.data.history);
    }
  }

  setLoading(false);
}

nextButton.addEventListener("click", getQuote);
copyButton.addEventListener("click", copyCurrentQuote);
loadHistory();
