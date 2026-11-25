import warnings
warnings.filterwarnings("ignore")

import pandas as pd
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import accuracy_score, roc_auc_score
from xgboost import XGBClassifier
import joblib

# =========================
# قراءة البيانات
# =========================
df = pd.read_csv("heart.csv")

# تحويل الهدف إلى Binary
df['num'] = df['num'].apply(lambda x: 1 if x > 0 else 0)

# =========================
# ترميز الأعمدة النصية
# =========================
label_encoders = {}

for col in df.select_dtypes(include=["object", "bool"]).columns:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])
    label_encoders[col] = le

# =========================
# تجهيز البيانات
# =========================
X = df.drop("num", axis=1)
y = df["num"]

print(f"Dataset Shape: {df.shape}")
print(f"Features Used: {X.shape[1]}")

# =========================
# تقسيم البيانات
# =========================
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# =========================
# XGBoost Model
# =========================
xgb = XGBClassifier(
    eval_metric='logloss',
    random_state=42,
    verbosity=0
)

# =========================
# Grid Search
# =========================
params = {
    "n_estimators": [200, 300, 400],
    "max_depth": [3, 4, 5],
    "learning_rate": [0.01, 0.05, 0.1],
    "subsample": [0.8, 1],
    "colsample_bytree": [0.8, 1]
}

grid = GridSearchCV(
    estimator=xgb,
    param_grid=params,
    cv=5,
    scoring="accuracy",
    n_jobs=-1
)

print("🚀 Start Grid Search...")

grid.fit(X_train, y_train)

print("✅ Grid Search Finished!")

# =========================
# أفضل موديل
# =========================
best_model = grid.best_estimator_

print("\n🔥 Best Parameters:")
print(grid.best_params_)

# =========================
# التقييم
# =========================
y_pred = best_model.predict(X_test)

acc = accuracy_score(y_test, y_pred)

probs = best_model.predict_proba(X_test)[:, 1]
auc = roc_auc_score(y_test, probs)

print(f"\n🔥 Tuned XGBoost Accuracy: {acc*100:.2f}%")
print(f"🔥 AUC Score: {auc:.4f}")

# =========================
# حفظ الموديل
# =========================
joblib.dump(best_model, "heart_model.joblib")
joblib.dump(label_encoders, "encoders.joblib")

print("\n💾 Tuned model saved successfully!")
