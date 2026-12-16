"""QuoteSphere – Quote Generator with History (Flask + SQLite)."""
import os
import sqlite3
from contextlib import closing
from pathlib import Path

import requests
from flask import Flask, jsonify

QUOTES_API = os.environ.get("QUOTES_API", "https://dummyjson.com/quotes/random")
TIMEOUT_SECONDS = 5
DB_PATH = Path(os.environ.get("DB_PATH", str(Path(__file__).with_name("quotes.db"))))

app = Flask(__name__)


def get_db():
    """Open a SQLite connection with row access by column name."""
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    """Create the history table if it does not already exist."""
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    with closing(get_db()) as conn, conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                text TEXT NOT NULL,
                author TEXT NOT NULL,
                fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                UNIQUE (text, author)
            )
            """
        )


def fetch_quote():
    """Fetch a random quote from the external API.

    Returns {"text": ..., "author": ...}.
    Raises requests.RequestException or ValueError if the API fails or returns invalid data.
    """
    response = requests.get(QUOTES_API, timeout=TIMEOUT_SECONDS)
    response.raise_for_status()
    payload = response.json()

    if not isinstance(payload, dict):
        raise ValueError("Expected a JSON object from quotes API")

    text = payload.get("quote")
    author = payload.get("author")

    if not isinstance(text, str) or not text.strip():
        raise ValueError("Missing or invalid 'quote' field")
    if not isinstance(author, str) or not author.strip():
        raise ValueError("Missing or invalid 'author' field")

    return {"text": text.strip(), "author": author.strip()}


def save_quote(quote):
    """Persist a quote to SQLite, ignoring duplicates."""
    with closing(get_db()) as conn, conn:
        conn.execute(
            "INSERT OR IGNORE INTO history (text, author) VALUES (?, ?)",
            (quote["text"], quote["author"]),
        )


def last_quotes(limit=10):
    """Return the most recent `limit` saved quotes, newest first."""
    with closing(get_db()) as conn:
        rows = conn.execute(
            """
            SELECT id, text, author, fetched_at
            FROM history
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
    return [
        {
            "id": row["id"],
            "text": row["text"],
            "author": row["author"],
            "fetched_at": row["fetched_at"],
        }
        for row in rows
    ]


@app.get("/")
def home():
    """Serve the single-page frontend."""
    return app.send_static_file("index.html")


@app.get("/api/quote")
def new_quote():
    """Fetch a new quote, save it if unique, and return it with recent history."""
    try:
        quote = fetch_quote()
    except (requests.RequestException, ValueError) as err:
        app.logger.warning("quotes API failed: %s", err)
        return (
            jsonify(
                {
                    "error": "We could not get a new quote right now. Please try again.",
                    "history": last_quotes(),
                }
            ),
            502,
        )

    save_quote(quote)
    return jsonify({"quote": quote, "history": last_quotes()})


@app.get("/api/history")
def history():
    """Return the latest 10 saved quotes."""
    return jsonify(last_quotes())


init_db()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", "5000"))
    debug = os.environ.get("FLASK_DEBUG", "").lower() in ("1", "true", "yes")
    app.run(host="0.0.0.0", port=port, debug=debug)
