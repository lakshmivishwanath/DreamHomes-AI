import pickle
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

BASE_DIR = Path(__file__).resolve().parent.parent
DATASET_PATH = BASE_DIR / "property_dataset.csv"
MODEL_PATH = Path(__file__).resolve().parent / "house_price_model.pkl"
LEGACY_MODEL_PATH = Path(__file__).resolve().parent / "model.pkl"

FEATURE_COLUMNS = ["city", "area", "bedrooms", "bathrooms", "age", "parking"]
TARGET_COLUMN = "price"
NUMERIC_COLUMNS = ["area", "bedrooms", "bathrooms", "age", "parking", "price"]


def prepare_dataset():
    df = pd.read_csv(
        DATASET_PATH,
        usecols=FEATURE_COLUMNS + [TARGET_COLUMN],
        on_bad_lines="skip",
        engine="python",
    )

    # Data cleaning
    df = df.drop_duplicates()
    df = df.dropna()

    for column in NUMERIC_COLUMNS:
        df[column] = pd.to_numeric(df[column], errors="coerce")

    df["city"] = df["city"].astype(str).str.strip().str.lower()
    df = df.dropna(subset=NUMERIC_COLUMNS + ["city"])

    # Keep only valid numeric values
    df = df[
        (df["area"] > 0)
        & (df["bedrooms"] > 0)
        & (df["bathrooms"] > 0)
        & (df["age"] >= 0)
        & (df["parking"] >= 0)
        & (df["price"] > 0)
    ]

    # Outlier filtering using the 99th percentile of price
    price_cap = df["price"].quantile(0.99)
    df = df[df["price"] <= price_cap]

    return df


def train_model():
    df = prepare_dataset()

    X = df[FEATURE_COLUMNS].copy()
    y = df[TARGET_COLUMN].copy()

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
    )

    preprocessor = ColumnTransformer(
        transformers=[
            ("city_ohe", OneHotEncoder(handle_unknown="ignore"), ["city"]),
        ],
        remainder="passthrough",
    )

    model = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            (
                "regressor",
                RandomForestRegressor(
                    n_estimators=300,
                    max_depth=20,
                    min_samples_split=5,
                    random_state=42,
                    n_jobs=1,
                ),
            ),
        ]
    )

    model.fit(X_train, y_train)
    test_predictions = model.predict(X_test)
    r2 = r2_score(y_test, test_predictions)
    mae = mean_absolute_error(y_test, test_predictions)
    rmse = np.sqrt(mean_squared_error(y_test, test_predictions))

    metrics = {
        "r2_score": float(r2),
        "mae": float(mae),
        "rmse": float(rmse),
    }

    with MODEL_PATH.open("wb") as model_file:
        pickle.dump(model, model_file)

    print("Model Evaluation Metrics")
    print(f"R2 Score: {metrics['r2_score']:.4f}")
    print(f"Mean Absolute Error: {metrics['mae']:.2f}")
    print(f"Root Mean Squared Error: {metrics['rmse']:.2f}")

    return model, metrics


def load_model():
    if MODEL_PATH.exists():
        with MODEL_PATH.open("rb") as model_file:
            return pickle.load(model_file)
    if LEGACY_MODEL_PATH.exists():
        with LEGACY_MODEL_PATH.open("rb") as model_file:
            return pickle.load(model_file)
    return None
