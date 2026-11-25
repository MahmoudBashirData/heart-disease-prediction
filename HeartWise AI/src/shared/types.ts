import z from "zod";

// Patient data schema for heart disease prediction
export const PatientDataSchema = z.object({
  age: z.number().int().min(1).max(120),
  sex: z.number().int().min(0).max(1), // 0 = female, 1 = male
  chestPainType: z.number().int().min(0).max(3),
  restingBloodPressure: z.number().int().min(50).max(300),
  cholesterol: z.number().int().min(100).max(600),
  fastingBloodSugar: z.number().int().min(0).max(1),
  restingECG: z.number().int().min(0).max(2),
  maxHeartRate: z.number().int().min(50).max(250),
  exerciseAngina: z.number().int().min(0).max(1),
  stDepression: z.number().min(0).max(10),
  stSlope: z.number().int().min(0).max(2),
  ca: z.number().int().min(0).max(3),
  thal: z.number().int().min(0).max(3)
});

export type PatientData = z.infer<typeof PatientDataSchema>;

export interface PredictionResult {
  probability: number;
  success: boolean;
  patientId?: number;
  riskScore: number;
  prediction: number; // 0 = low risk, 1 = high risk
  riskFactors: string[];
  recommendations: string[];
  riskLevel: "Low Risk" | "High Risk";
}

export interface PatientRecord extends PatientData {
  id: number;
  risk_score?: number;
  prediction?: number;
  risk_factors?: string[];
  recommendations?: string[];
  created_at: string;
  updated_at: string;
}
