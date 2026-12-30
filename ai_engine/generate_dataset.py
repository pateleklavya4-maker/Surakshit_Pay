
import numpy as np
import pandas as pd
from pathlib import Path

# Reproducible synthetic dataset
np.random.seed(42)

N = 5000

# Generate transaction characteristics
amount = np.random.lognormal(
    mean=7.5,
    sigma=1.1,
    size=N
).round(2)

amount = np.clip(amount, 10, 200000)

transaction_hour = np.random.randint(0, 24, N)

is_new_recipient = np.random.binomial(1, 0.35, N)

transactions_last_hour = np.random.poisson(2, N)

average_amount = np.random.lognormal(
    mean=7.0,
    sigma=0.8,
    size=N
).round(2)

amount_deviation = (
    amount / np.maximum(average_amount, 1)
).round(2)

recipient_risk_reports = np.random.poisson(0.3, N)

transaction_type = np.random.choice(
    [
        "Person to Person",
        "Person to Merchant",
        "Online Purchase",
        "Bill Payment"
    ],
    N
)

# Create a synthetic fraud-risk probability.
# This is a simulation rule, not a real fraud model.
score = (
    -3.2
    + 0.65 * is_new_recipient
    + 0.35 * (transactions_last_hour >= 5)
    + 0.65 * (amount_deviation >= 3)
    + 0.75 * (recipient_risk_reports >= 2)
    + 0.35 * ((transaction_hour <= 4) | (transaction_hour >= 23))
    + 0.25 * (amount >= 50000)
)

probability = 1 / (1 + np.exp(-score))

is_fraud = np.random.binomial(1, probability)

# Build dataset
df = pd.DataFrame({
    "amount": amount,
    "transaction_hour": transaction_hour,
    "is_new_recipient": is_new_recipient,
    "transactions_last_hour": transactions_last_hour,
    "average_amount": average_amount,
    "amount_deviation": amount_deviation,
    "recipient_risk_reports": recipient_risk_reports,
    "transaction_type": transaction_type,
    "is_fraud": is_fraud
})

# Save dataset
output_path = Path(__file__).parent / "datasets"
output_path.mkdir(parents=True, exist_ok=True)

file_path = output_path / "surakshitpay_synthetic_dataset.csv"

df.to_csv(file_path, index=False)

print("Synthetic dataset created successfully!")
print("Total records:", len(df))
print("\nClass distribution:")
print(df["is_fraud"].value_counts())
print("\nDataset location:", file_path)
print("\nFirst five records:")
print(df.head())
