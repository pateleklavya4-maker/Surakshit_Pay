
import pandas as pd
import joblib

from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    roc_auc_score
)

# --------------------------------------------------
# 1. Define file locations
# --------------------------------------------------

BASE_DIR = Path(__file__).parent

DATASET_PATH = (
    BASE_DIR / "datasets" / "surakshitpay_synthetic_dataset.csv"
)

MODEL_DIR = BASE_DIR / "models"
MODEL_DIR.mkdir(parents=True, exist_ok=True)

MODEL_PATH = MODEL_DIR / "surakshitpay_rf_model.pkl"

# --------------------------------------------------
# 2. Load dataset
# --------------------------------------------------

print("Loading SurakshitPay dataset...")

df = pd.read_csv(DATASET_PATH)

print("Dataset loaded successfully!")
print("Dataset shape:", df.shape)

# --------------------------------------------------
# 3. Separate features and target
# --------------------------------------------------

X = df.drop(columns=["is_fraud"])
y = df["is_fraud"]

# Identify numerical and categorical features

categorical_features = ["transaction_type"]

numerical_features = [
    "amount",
    "transaction_hour",
    "is_new_recipient",
    "transactions_last_hour",
    "average_amount",
    "amount_deviation",
    "recipient_risk_reports"
]

# --------------------------------------------------
# 4. Preprocess categorical data
# --------------------------------------------------

preprocessor = ColumnTransformer(
    transformers=[
        (
            "categorical",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_features
        )
    ],
    remainder="passthrough"
)

# --------------------------------------------------
# 5. Create Random Forest model
# --------------------------------------------------

random_forest = RandomForestClassifier(
    n_estimators=200,
    max_depth=12,
    min_samples_split=5,
    min_samples_leaf=2,
    class_weight="balanced",
    random_state=42,
    n_jobs=-1
)

# Combine preprocessing and model

model = Pipeline(
    steps=[
        ("preprocessor", preprocessor),
        ("classifier", random_forest)
    ]
)

# --------------------------------------------------
# 6. Split training and testing data
# --------------------------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("\nTraining records:", len(X_train))
print("Testing records:", len(X_test))

# --------------------------------------------------
# 7. Train model
# --------------------------------------------------

print("\nTraining Random Forest model...")

model.fit(X_train, y_train)

print("Model training completed!")

# --------------------------------------------------
# 8. Generate predictions
# --------------------------------------------------

y_pred = model.predict(X_test)

y_probability = model.predict_proba(X_test)[:, 1]

# --------------------------------------------------
# 9. Evaluate model
# --------------------------------------------------

accuracy = accuracy_score(y_test, y_pred)

roc_auc = roc_auc_score(y_test, y_probability)

print("\n========== MODEL EVALUATION ==========")

print(f"\nAccuracy: {accuracy:.4f}")
print(f"ROC-AUC: {roc_auc:.4f}")

print("\nClassification Report:")

print(
    classification_report(
        y_test,
        y_pred,
        zero_division=0
    )
)

print("\nConfusion Matrix:")

print(confusion_matrix(y_test, y_pred))

# --------------------------------------------------
# 10. Save trained model
# --------------------------------------------------

joblib.dump(model, MODEL_PATH)  

print("\nModel saved successfully!")
print("Model location:", MODEL_PATH)

print("\nSurakshitPay AI training completed!")
