"""Rebuild the website fixtures with Python 3.14, pandas 3.0.6 and Oribi 0.3.0."""

import json
from importlib.metadata import version
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
RELEASE = "0.3.0"
REVISION = "6f57f35d59d643a7b3decacf6989b03f9d2511ed"

# All observations are synthetic. Keep their literals in the executable examples.
CASES = [
    (
        "orders", "E-commerce orders",
        "How many orders do four line items represent?",
        """    "order_id": [101, 101, 102, 102],
    "product_id": [7, 8, 7, 8],
    "revenue": [25.0, 40.0, 30.0, -5.0],""",
        "Each order appears twice. The four order–product pairs are unique here, and COUNT(DISTINCT order_id) returns two orders.",
        "A second line for the same product in the same order would invalidate this candidate key. Check the source system’s line-item definition.",
    ),
    (
        "measurements", "Time-series measurements",
        "Which interval deserves a look before calculating a daily average?",
        """    "recorded_at": pd.to_datetime([
        "2025-01-01", "2025-01-02", "2025-01-03", "2025-01-05",
        "2025-01-06", "2025-01-07", "2025-01-08", "2025-01-09",
    ]),
    "temperature_c": [17.0, 18.0, 17.0, 15.0, 16.0, 17.0, 18.0, 19.0],""",
        "The timestamps suggest a daily cadence with a possible gap on January 4. Check the collection schedule before filling it.",
        "The generated total for temperature_c illustrates a domain limit. Summing daily temperatures rarely answers a meaningful question.",
    ),
    (
        "transactions", "Financial transactions",
        "Which count describes accounts, and what does a negative amount mean?",
        """    "transaction_id": [201, 202, 203, 204],
    "account_id": [11, 11, 12, 12],
    "amount": [48.0, -12.0, 25.0, 75.0],""",
        "Transaction IDs are unique across all four rows. Two distinct account IDs support separate counts for transactions and accounts.",
        "The negative amount could indicate a refund or adjustment. The sign alone cannot distinguish them.",
    ),
    (
        "customers", "Customer data",
        "How much customer data would a regional breakdown omit?",
        """    "customer_id": [301, 302, 303, 304],
    "region": ["North", "West", "North", None],
    "active": [True, True, False, True],""",
        "Region is missing in one of four rows. A grouping that drops missing regions would represent only three customers.",
        "The missingness warning measures coverage. The reason a customer lacks a region requires source-system knowledge.",
    ),
]


def generate(case):
    example_id, title, problem, fields, interpretation, limitation = case
    code = (
        "import pandas as pd\nfrom oribi import inspect\n\n"
        + "df = pd.DataFrame({\n" + fields + "\n})\n\n"
        + "context = inspect(df)\nprint(context.summary())"
    )
    # Execute exactly the code published beside each fixture.
    scope = {}
    exec(code, scope)
    frame, context = scope["df"], scope["context"]
    rows = [
        [value.date().isoformat() if isinstance(value, pd.Timestamp) else
         None if pd.isna(value) else value for value in row]
        for row in frame.itertuples(index=False, name=None)
    ]
    return dict(
        id=example_id, title=title, problem=problem, interpretation=interpretation,
        limitation=limitation, columns=list(frame), rows=rows, code=code,
        summary=context.summary(), markdown=context.to_markdown(),
        json=json.loads(context.to_json()), ai=context.to_context(max_chars=2000),
    )


if __name__ == "__main__":
    if version("oribi") != RELEASE or pd.__version__ != "3.0.6":
        raise SystemExit("Install oribi==0.3.0 and pandas==3.0.6 to reproduce these outputs.")
    payload = dict(version=RELEASE, revision=REVISION, pandas=pd.__version__,
                   examples=[generate(case) for case in CASES])
    destination = ROOT / "src/data/examples.json"
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(payload, indent=2, ensure_ascii=False,
                                      allow_nan=False) + "\n", encoding="utf-8")
