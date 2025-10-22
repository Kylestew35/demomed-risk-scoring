import axios from 'axios';
import { Patient } from '../types/patient';

const API_KEY = process.env.NEXT_PUBLIC_API_KEY!;
const BASE_URL = process.env.NEXT_PUBLIC_API_BASE!;

export async function fetchPatients(page = 1, limit = 5): Promise<Patient[]> {
  try {
    const res = await axios.get(`${BASE_URL}/patients?page=${page}&limit=${limit}`, {
      headers: { 'x-api-key': API_KEY },
    });
    return res.data.data || [];
  } catch (err: any) {
    console.error(`Error fetching page ${page}:`, err.message);
    return [];
  }
}

export async function submitAssessment(payload: {
  high_risk_patients: string[];
  fever_patients: string[];
  data_quality_issues: string[];
}) {
  try {
    const res = await axios.post(`${BASE_URL}/submit-assessment`, payload, {
      headers: {
        'x-api-key': API_KEY,
        'Content-Type': 'application/json',
      },
    });
    return res.data;
  } catch (err: any) {
    console.error('Submission error:', err.message);
    throw err;
  }
}