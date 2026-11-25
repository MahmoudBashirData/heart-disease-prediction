import { Hono } from "hono";
import { cors } from 'hono/cors';
import { Env } from "./types";

const app = new Hono<{ Bindings: Env }>();

app.use('/api/*', cors());

app.post("/api/predict", async (c) => {
  try {
    const data = await c.req.json();

    // 1. حفظ كافة بيانات المريض (تأكد من مطابقة أسماء الأعمدة)
    const patientInsert = await c.env.DB.prepare(`
      INSERT INTO patients (
        age, sex, chest_pain_type, resting_blood_pressure, cholesterol,
        fasting_blood_sugar, resting_ecg, max_heart_rate, exercise_angina,
        st_depression, st_slope
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      data.age, data.sex, data.chestPainType, data.restingBloodPressure, data.cholesterol,
      data.fastingBloodSugar, data.restingECG, data.maxHeartRate, data.exerciseAngina,
      data.stDepression, data.stSlope
    ).run();

    const patientId = patientInsert.meta.last_row_id;

    // 2. حفظ نتيجة التنبؤ
    await c.env.DB.prepare(`
      INSERT INTO predictions (
        patient_id, risk_score, prediction
      ) VALUES (?, ?, ?)
    `).bind(
      patientId,
      data.riskScore,
      data.prediction
    ).run();

    return c.json({ success: true, patientId });
  } catch (error) {
    console.error("Database error:", error);
    return c.json({ error: "فشل الحفظ في قاعدة البيانات" }, 500);
  }
});

app.get("/api/patients", async (c) => {
  try {
    const { results } = await c.env.DB.prepare(`
      SELECT p.*, pr.risk_score, pr.prediction
      FROM patients p
      LEFT JOIN predictions pr ON p.id = pr.patient_id
      ORDER BY p.created_at DESC
      LIMIT 50
    `).all();
    return c.json(results);
  } catch (error) {
    return c.json({ error: "فشل جلب البيانات" }, 500);
  }
});

export default app;
