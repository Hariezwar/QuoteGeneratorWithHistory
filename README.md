# QuoteSphere – Words That Inspire

> A modern, responsive **Quote Generator with History** built with **Python Flask**, **SQLite**, **HTML5**, **CSS3**, and **Vanilla JavaScript** for the **VirtualWorks Full Stack Development Internship – Task 4**.

---

## Live Demo

[![Live Demo](https://img.shields.io/badge/Live%20Demo-QuoteSphere-5b3cc4?style=for-the-badge&logo=render&logoColor=white)](https://YOUR-DEPLOYED-APP-URL)

**[Open QuoteSphere Live App &rarr;](https://YOUR-DEPLOYED-APP-URL)**

---

## Project Overview

**QuoteSphere** fetches inspiring random quotes from an external API (`https://dummyjson.com/quotes/random`) through a Flask backend, persists every unique quote in a local SQLite database, and displays both the current quote and the 10 most recent saved quotes in a clean, responsive web interface.

The backend handles network timeouts, HTTP errors, invalid JSON, and missing fields gracefully, returning friendly error messages with HTTP `502` while keeping saved history accessible.

---

## Main Features

- **Server-Side Quote Fetching:** Uses Python `requests` with a 5-second timeout and `raise_for_status()`.
- **SQLite Persistence:** Automatically stores unique quotes (`id`, `text`, `author`, `fetched_at`) across server restarts.
- **Database-Level Deduplication:** Enforces `UNIQUE (text, author)` with `INSERT OR IGNORE` so duplicate quotes are never saved twice.
- **Recent 10 Quotes History:** Displays the latest 10 saved quotes in descending order (newest first).
- **Resilient Error Handling:** Catches `requests.RequestException` and `ValueError`, logs technical details via Flask logging, and returns friendly messages without exposing stack traces.
- **Modern Responsive UI:** Soft cream, white, and deep navy/purple palette with gradient accents, loading spinner, status feedback, and safe DOM rendering (`textContent` only).

---

## Technologies Used

- **Backend:** Python 3, Flask, Requests
- **Database:** SQLite 3
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Testing:** `mock_quotes_api.py` (official practice API)

---

## Screenshots

> Replace the placeholders below with actual screenshots after capturing them.

### 1. Application Homepage / Current Quote
![QuoteSphere Homepage and Current Quote](screenshots/homepage-current-quote.png)

### 2. Recent Quote History
![QuoteSphere Recent 10 Quotes History](screenshots/recent-quote-history.png)

### 3. Friendly API Error Handling
![QuoteSphere Friendly Error Handling](screenshots/friendly-api-error.png)

---

## Project Folder Structure

```text
QuoteGeneratorWithHistory/
├── README.md
└── virtualworks-full-stack-development-task-4/
    ├── api_notes.md
    ├── mock_quotes_api.py
    ├── no_duplicates.md
    ├── README.txt
    ├── README_template.md
    ├── test_plan.md
    ├── timeouts_and_errors.md
    └── starter/
        ├── .gitignore
        ├── app.py
        ├── requirements.txt
        ├── quotes.db              # Created automatically at runtime
        └── static/
            ├── index.html
            ├── style.css
            └── app.js
```

---

## Installation Instructions (Windows)

1. Open PowerShell and navigate to the `starter` directory:
   ```powershell
   cd "virtualworks-full-stack-development-task-4\starter"
   ```
2. Create a Python virtual environment:
   ```powershell
   py -m venv .venv
   ```
3. Install dependencies:
   ```powershell
   .\.venv\Scripts\python -m pip install -r requirements.txt
   ```

---

## Running the Flask Application

Start the Flask server from `virtualworks-full-stack-development-task-4\starter`:

```powershell
.\.venv\Scripts\python app.py
```

Then open your browser at `http://127.0.0.1:5000`.

---

## Practice API Testing Instructions

In one terminal, start `mock_quotes_api.py` from `virtualworks-full-stack-development-task-4`:

```powershell
.\starter\.venv\Scripts\python mock_quotes_api.py
```

In a second terminal, point `QUOTES_API` to the practice API and run Flask:

```powershell
cd "virtualworks-full-stack-development-task-4\starter"
$env:QUOTES_API = "http://127.0.0.1:5055/quotes/random"
.\.venv\Scripts\python app.py
```

---

## API Endpoint Documentation

### `GET /api/quote`
Fetches a random quote from `QUOTES_API`, saves it to SQLite if unique, and returns:
- **200 OK:**
  ```json
  {
    "quote": { "text": "...", "author": "..." },
    "history": [
      { "id": 1, "text": "...", "author": "...", "fetched_at": "2026-12-16 13:45:00" }
    ]
  }
  ```
- **502 Bad Gateway** (when the external API fails, times out, or returns invalid data):
  ```json
  {
    "error": "We could not get a new quote right now. Please try again.",
    "history": [ ... ]
  }
  ```

### `GET /api/history`
Returns the latest 10 saved quotes from SQLite, newest first:
- **200 OK:** JSON array of quote objects (`id`, `text`, `author`, `fetched_at`).

---

## SQLite Database Explanation

The `history` table is initialized automatically by `init_db()` in `app.py`:

```sql
CREATE TABLE IF NOT EXISTS history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    author TEXT NOT NULL,
    fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (text, author)
)
```

- **Parameterized Queries:** All inserts and reads use `?` placeholders.
- **Duplicate Prevention:** `UNIQUE (text, author)` combined with `INSERT OR IGNORE` ensures identical quotes are silently ignored at the database level.

---

## Test Scenarios & Actual Results

All 7 official scenarios from `test_plan.md` were executed against `mock_quotes_api.py`:

| # | Scenario | Command / Action | Actual Result | Status |
|---|---|---|---|---|
| 1 | Normal mode | `python mock_quotes_api.py` (5 fetches) | Fetched 5 quotes; history grew to 5 unique entries, newest first. | **Passed** |
| 2 | Failure mode | `python mock_quotes_api.py --fail 1` | Returned HTTP 502 with friendly error and preserved 5 history items. | **Passed** |
| 3 | Slow mode | `python mock_quotes_api.py --slow 8` | Timed out cleanly in 5.03s with HTTP 502 and friendly error. | **Passed** |
| 4 | Repeat mode | `python mock_quotes_api.py --repeat` (10 fetches) | 10 fetches produced 3 unique entries (`<= 3`); no duplicates. | **Passed** |
| 5 | Invalid JSON mode | `python mock_quotes_api.py --bad-json` | Returned HTTP 502 with friendly error; no crash. | **Passed** |
| 6 | Restart test | Stop & restart Flask, query `/api/history` | After Flask restart, `/api/history` still returned 3 saved quotes. | **Passed** |
| 7 | History limit | `python mock_quotes_api.py` (15 fetches) | Fetched 15 quotes; `/api/history` returned 10 (capped at 10). | **Passed** |

---

## Deployment Instructions

1. Set the hosting root directory to `virtualworks-full-stack-development-task-4/starter` (which contains `app.py`, `requirements.txt`, and `static/`).
2. Configure environment variables:
   - `PORT`: Provided automatically by the hosting platform (defaults to `5000`).
   - `DB_PATH`: Optional path on a persistent disk (e.g., `/var/data/quotes.db`) so SQLite data survives redeploys.
   - Leave `FLASK_DEBUG` unset (debug mode is disabled by default in production).
3. Start command:
   ```bash
   python app.py
   ```
   The app binds to `0.0.0.0` and reads `PORT` automatically.

---

## Learning Outcomes & Acknowledgements

- Built a full-stack Flask + SQLite + Vanilla JS application with clean separation of concerns.
- Implemented resilient external API integration with timeouts, status checks, and user-friendly error handling.
- Enforced data integrity and deduplication directly in SQLite.
- Completed as part of the **VirtualWorks Full Stack Development Internship – Task 4**.
