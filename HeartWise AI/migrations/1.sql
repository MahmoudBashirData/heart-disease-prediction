CREATE TABLE patients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  age INTEGER NOT NULL,
  sex INTEGER NOT NULL, -- 0 = female, 1 = male
  chest_pain_type INTEGER NOT NULL, -- 0-3 types
  resting_blood_pressure INTEGER NOT NULL,
  cholesterol INTEGER NOT NULL,
  fasting_blood_sugar INTEGER NOT NULL, -- 0 = <120mg/dl, 1 = >120mg/dl
  resting_ecg INTEGER NOT NULL, -- 0-2 values
  max_heart_rate INTEGER NOT NULL,
  exercise_angina INTEGER NOT NULL, -- 0 = no, 1 = yes
  st_depression REAL NOT NULL,
  st_slope INTEGER NOT NULL, -- 0-2 values
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE predictions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  patient_id INTEGER NOT NULL,
  risk_score REAL NOT NULL,
  prediction INTEGER NOT NULL, -- 0 = low risk, 1 = high risk
  risk_factors TEXT, -- JSON array of identified risk factors
  recommendations TEXT, -- JSON array of recommendations
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_patients_created_at ON patients(created_at);
CREATE INDEX idx_predictions_patient_id ON predictions(patient_id);
CREATE INDEX idx_predictions_created_at ON predictions(created_at);
