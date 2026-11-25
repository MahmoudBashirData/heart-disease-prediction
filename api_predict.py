from flask import Flask, request, jsonify
from flask_cors import CORS # type: ignore
import joblib # type: ignore
import pandas as pd

app = Flask(__name__)
# تم تعديل هذا السطر لضمان قبول الطلبات من أي مكان وحل مشكلة الـ CORS
CORS(app, resources={r"/*": {"origins": "*"}})

# تحميل الملفات
model = joblib.load("heart_model.joblib")
encoders = joblib.load("encoders.joblib")
print(model.feature_names_in_)

@app.route('/')
def home():
    return jsonify({"message": "✅ Heart Disease Prediction API is running!"})

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        print("📥 Received Data:", data)

        # ✅ خريطة الأعمدة (متوافقة مع النموذج)
        mapping = {
            "chestPainType": "cp",
            "restingBloodPressure": "trestbps",
            "cholesterol": "chol",
            "fastingBloodSugar": "fbs",
            "restingECG": "restecg",
            "maxHeartRate": "thalch",
            "exerciseAngina": "exang",
            "stDepression": "oldpeak",
            "stSlope": "slope"
        }

        if isinstance(data, dict):
            data = [data]

        converted_data = []
        for d in data:
            new_d = {}
            for k, v in d.items():
                new_key = mapping.get(k, k)
                new_d[new_key] = v
            converted_data.append(new_d)

        print("✅ Converted Data:", converted_data)

        expected_columns = [
        "age",
        "sex",
        "cp",
        "trestbps",
        "chol",
        "fbs",
        "restecg",
        "thalch",
        "exang",
        "oldpeak",
        "slope",
        "ca",
        "thal"
         ]

        df = pd.DataFrame(converted_data)
        df = df.reindex(columns=expected_columns, fill_value=0)


        prediction = model.predict(df)

        probability = model.predict_proba(df)[:, 1]

        result = [{
            "prediction": int(prediction[i]),
            "probability": float(probability[i])
        } for i in range(len(prediction))]

        print("✅ Prediction Result:", result)
        return jsonify(result)

    except Exception as e:
        print("❌ Error:", str(e))
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    # تشغيل السيرفر على جميع الواجهات لضمان الوصول إليه
    app.run(debug=True, port=5000)
