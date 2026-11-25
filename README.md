# HeartAI - Heart Disease Risk Prediction

Graduation project. A machine learning model that predicts the presence of heart disease from clinical measurements, served through a Flask API and used by a web app (HeartWise AI) and an analytics dashboard.

## What is in this repo

| Path | Description |
| --- | --- |
| `train_model.py` | Trains an XGBoost classifier. Label-encodes categorical columns, splits 80/20, tunes with 5-fold GridSearchCV (n_estimators, max_depth, learning_rate, subsample, colsample_bytree), reports accuracy and ROC AUC, then saves the model. |
| `heart.csv` | Training data: UCI-style heart disease dataset (age, sex, chest pain type, resting blood pressure, cholesterol, fasting blood sugar, resting ECG, max heart rate, exercise angina, ST depression, slope, ca, thal). The target `num` is turned into binary (0 = no disease, 1 = disease). |
| `heart_model.joblib`, `encoders.joblib` | Created by `train_model.py` (not stored in this repo, run the training step below to generate them). |
| `api_predict.py` | Flask REST API (`POST /predict`) that returns a prediction and a probability for one or more patients. |
| `dashboard_heart.html` | Standalone Arabic analytics dashboard (Chart.js) for the heart disease data. |
| `HeartWise AI/` | Web app (React, TypeScript, Vite, Tailwind, Hono on Cloudflare Workers) with a patient input form, results display and history page. |

## Run it

Train the model:

```
pip install pandas scikit-learn xgboost joblib
python train_model.py
```

Start the API (after training, so the model files exist):

```
pip install flask flask-cors
python api_predict.py
```

The API runs on `http://localhost:5000`. Example request:

```
POST /predict
{"age": 55, "sex": "Male", "chestPainType": "asymptomatic", "restingBloodPressure": 140,
 "cholesterol": 240, "fastingBloodSugar": 0, "restingECG": "normal", "maxHeartRate": 130,
 "exerciseAngina": 1, "stDepression": 1.5, "stSlope": "flat", "ca": 0, "thal": "normal"}
```

Run the web app:

```
cd "HeartWise AI"
npm install
npm run dev
```

## Disclaimer

Educational project. It is not a medical device and must not be used for diagnosis.

## Author

Mahmoud Bashir
