# ╔══════════════════════════════════════════════════════════════╗
# ║         CELL 2 — Complete Flask API                         ║
# ║         Independent Student's t-Test API                    ║
# ║         Person 1 — Backend & Statistiques                   ║
# ╚══════════════════════════════════════════════════════════════╝

# ──────────────────────────────────────────────
#  IMPORTS
# ──────────────────────────────────────────────
from flask import Flask, request, jsonify
from flask_cors import CORS
from scipy import stats
import numpy as np
import yfinance as yf


app = Flask(__name__)
CORS(app)  # Allow requests from Next.js frontend (different port/domain)


# ══════════════════════════════════════════════
#  SECTION 1 — STATISTICAL FUNCTIONS
#  Independent Student's t-Test (Welch's method)
# ══════════════════════════════════════════════

def compute_ttest(group1, group2):
    """
    Perform an independent Student's t-test between two groups.
    Uses Welch's t-test which does NOT assume equal variances.
    
    Parameters:
        group1 (list): First array  — e.g. daily returns of Stock A
        group2 (list): Second array — e.g. daily returns of Stock B
    
    Returns:
        dict: t_statistic, p_value, degrees_of_freedom,
              descriptive stats per group, and interpretation
    """

    arr1 = np.array(group1, dtype=float)
    arr2 = np.array(group2, dtype=float)

    # --- Descriptive statistics for each group ---
    def describe(arr, label):
        return {
            "label":  label,
            "mean":   round(float(np.mean(arr)), 6),
            "std":    round(float(np.std(arr, ddof=1)), 6),
            "size":   int(len(arr)),
            "min":    round(float(np.min(arr)), 6),
            "max":    round(float(np.max(arr)), 6),
            "median": round(float(np.median(arr)), 6),
            "variance": round(float(np.var(arr, ddof=1)), 8),
        }

    stats_group1 = describe(arr1, "Group 1")
    stats_group2 = describe(arr2, "Group 2")

    # --- Welch's independent t-test ---
    #   H0: mean(group1) == mean(group2)  → no significant difference
    #   H1: mean(group1) != mean(group2)  → significant difference
    t_stat, p_value = stats.ttest_ind(arr1, arr2, equal_var=False)
    t_stat  = round(float(t_stat), 6)
    p_value = round(float(p_value), 6)

    # --- Degrees of freedom (Welch–Satterthwaite equation) ---
    n1, n2 = len(arr1), len(arr2)
    s1, s2 = np.var(arr1, ddof=1), np.var(arr2, ddof=1)
    numerator   = (s1/n1 + s2/n2) ** 2
    denominator = (s1/n1)**2 / (n1 - 1) + (s2/n2)**2 / (n2 - 1)
    df = round(float(numerator / denominator), 4)

    # --- Interpretation at alpha = 0.05 ---
    alpha = 0.05
    if p_value < alpha:
        conclusion = "REJECT H₀"
        interpretation = (
            f"The difference between the two groups is statistically SIGNIFICANT "
            f"(p = {p_value} < α = {alpha}). "
            f"We reject H₀ — the two means are significantly different."
        )
        significant = True
    else:
        conclusion = "FAIL TO REJECT H₀"
        interpretation = (
            f"The difference between the two groups is NOT statistically significant "
            f"(p = {p_value} ≥ α = {alpha}). "
            f"We fail to reject H₀ — there is no significant difference between the means."
        )
        significant = False

    return {
        "t_statistic":        t_stat,
        "p_value":            p_value,
        "degrees_of_freedom": df,
        "alpha":              alpha,
        "significant":        significant,
        "conclusion":         conclusion,
        "interpretation":     interpretation,
        "group1_stats":       stats_group1,
        "group2_stats":       stats_group2,
    }


# ══════════════════════════════════════════════
#  SECTION 2 — YAHOO FINANCE HELPERS
# ══════════════════════════════════════════════

def fetch_returns(ticker, period="1y", interval="1d"):
    """
    Fetch historical data from Yahoo Finance and compute daily % returns.
    
    Parameters:
        ticker   (str): Stock symbol e.g. "AAPL", "MSFT", "GOOG"
        period   (str): "1mo", "3mo", "6mo", "1y", "2y"
        interval (str): "1d" (daily), "1wk" (weekly)
    
    Returns:
        list of float: Daily percentage returns
    """
    data = yf.download(ticker, period=period, interval=interval, progress=False)
    if data.empty:
        raise ValueError(f"No data found for ticker '{ticker}'. Check the symbol.")
    closes  = data["Close"].dropna()
    returns = closes.pct_change().dropna()
    return returns.values.flatten().tolist()


def fetch_closes(ticker, period="1y", interval="1d"):
    """
    Fetch historical closing prices with dates.
    Used by Person 2 for chart visualizations.
    
    Returns:
        dict: { "dates": [...], "closes": [...], "ticker": "AAPL" }
    """
    data = yf.download(ticker, period=period, interval=interval, progress=False)
    if data.empty:
        raise ValueError(f"No data found for ticker '{ticker}'.")
    closes = data["Close"].dropna()
    return {
        "dates":  [str(d.date()) for d in closes.index],
        "closes": [round(float(v), 4) for v in closes.values.flatten()],
    }


# ══════════════════════════════════════════════
#  SECTION 3 — FLASK ROUTES (API Endpoints)
# ══════════════════════════════════════════════

# ── Root: health check ──
@app.route("/", methods=["GET"])
def index():
    return jsonify({
        "status":  "running",
        "message": "Independent Student t-Test API ✅",
        "author":  "Person 1 — Backend & Statistiques",
        "endpoints": {
            "GET  /":                    "Health check",
            "POST /api/ttest/arrays":    "t-test from two raw return arrays",
            "POST /api/ttest/tickers":   "t-test from two Yahoo Finance tickers",
            "POST /api/stock/history":   "Closing price history for a ticker (for charts)",
        }
    })


# ── ENDPOINT 1: t-test from raw arrays ──
@app.route("/api/ttest/arrays", methods=["POST"])
def ttest_from_arrays():
    """
    Accept two pre-computed return arrays and run the t-test.

    Request body (JSON):
    {
        "group1": [0.01, -0.02, 0.03, ...],
        "group2": [0.005, 0.01, -0.01, ...],
        "label1": "AAPL",   ← optional
        "label2": "MSFT"    ← optional
    }

    Returns: full t-test result JSON
    """
    data = request.get_json()

    # Input validation
    if not data:
        return jsonify({"error": "No JSON body provided."}), 400

    group1 = data.get("group1")
    group2 = data.get("group2")

    if group1 is None or group2 is None:
        return jsonify({"error": "Both 'group1' and 'group2' are required."}), 400
    if not isinstance(group1, list) or not isinstance(group2, list):
        return jsonify({"error": "'group1' and 'group2' must be JSON arrays."}), 400
    if len(group1) < 2 or len(group2) < 2:
        return jsonify({"error": "Each group must have at least 2 values."}), 400

    try:
        result = compute_ttest(group1, group2)
    except Exception as e:
        return jsonify({"error": f"Computation error: {str(e)}"}), 500

    # Attach optional labels
    result["group1_stats"]["label"] = data.get("label1", "Group 1")
    result["group2_stats"]["label"] = data.get("label2", "Group 2")

    return jsonify(result), 200


# ── ENDPOINT 2: t-test from Yahoo Finance tickers ──
@app.route("/api/ttest/tickers", methods=["POST"])
def ttest_from_tickers():
    """
    Fetch data from Yahoo Finance then run the t-test automatically.

    Request body (JSON):
    {
        "ticker1": "AAPL",
        "ticker2": "MSFT",
        "period":   "1y",   ← optional (default: "1y")
        "interval": "1d"    ← optional (default: "1d")
    }

    Returns: full t-test result JSON
    """
    data = request.get_json()

    if not data:
        return jsonify({"error": "No JSON body provided."}), 400

    ticker1  = data.get("ticker1")
    ticker2  = data.get("ticker2")
    period   = data.get("period", "1y")
    interval = data.get("interval", "1d")

    if not ticker1 or not ticker2:
        return jsonify({"error": "Both 'ticker1' and 'ticker2' are required."}), 400

    # Fetch returns from Yahoo Finance
    try:
        returns1 = fetch_returns(ticker1, period=period, interval=interval)
    except ValueError as e:
        return jsonify({"error": str(e)}), 404

    try:
        returns2 = fetch_returns(ticker2, period=period, interval=interval)
    except ValueError as e:
        return jsonify({"error": str(e)}), 404

    if len(returns1) < 2 or len(returns2) < 2:
        return jsonify({"error": "Not enough data points to run the t-test."}), 400

    # Run t-test
    try:
        result = compute_ttest(returns1, returns2)
    except Exception as e:
        return jsonify({"error": f"Computation error: {str(e)}"}), 500

    # Override labels with actual ticker names
    result["group1_stats"]["label"] = ticker1.upper()
    result["group2_stats"]["label"] = ticker2.upper()
    result["period"]   = period
    result["interval"] = interval

    return jsonify(result), 200


# ── ENDPOINT 3: Stock price history (helper for Person 2 charts) ──
@app.route("/api/stock/history", methods=["POST"])
def stock_history():
    """
    Return historical closing prices for a stock ticker.
    Person 2 uses this to draw price evolution charts.

    Request body (JSON):
    {
        "ticker":   "AAPL",
        "period":   "1y",   ← optional
        "interval": "1d"    ← optional
    }

    Returns:
    {
        "ticker": "AAPL",
        "dates":  ["2024-01-02", ...],
        "closes": [185.2, 186.5, ...]
    }
    """
    data = request.get_json()

    if not data:
        return jsonify({"error": "No JSON body provided."}), 400

    ticker   = data.get("ticker")
    period   = data.get("period", "1y")
    interval = data.get("interval", "1d")

    if not ticker:
        return jsonify({"error": "'ticker' is required."}), 400

    try:
        history = fetch_closes(ticker, period=period, interval=interval)
    except ValueError as e:
        return jsonify({"error": str(e)}), 404
    except Exception as e:
        return jsonify({"error": f"Unexpected error: {str(e)}"}), 500

    history["ticker"] = ticker.upper()
    return jsonify(history), 200


# ══════════════════════════════════════════════
#  SECTION 4 — LAUNCH FLASK + NGROK
# ══════════════════════════════════════════════



# ── Setup ngrok ──
# 1. Go to https://ngrok.com → sign up for free
# 2. Copy your auth token from https://dashboard.ngrok.com/get-started/your-authtoken
# 3. Paste it below replacing YOUR_NGROK_TOKEN

if __name__ == "__main__":
    app.run(port=5000, debug=True)