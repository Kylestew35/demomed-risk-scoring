import { useEffect, useState } from 'react';
import { fetchPatients, submitAssessment } from '../lib/api';
import { scorePatient } from '../lib/scoring';
import { Patient } from '../types/patient';

export default function Home() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [alerts, setAlerts] = useState({
    high_risk_patients: [] as string[],
    fever_patients: [] as string[],
    data_quality_issues: [] as string[],
  });
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);

  useEffect(() => {
    (async () => {
      let allPatients: Patient[] = [];
      for (let page = 1; page <= 10; page++) {
        const data = await fetchPatients(page, 5);
        allPatients = [...allPatients, ...data];
      }

      const highRisk: string[] = [];
      const fever: string[] = [];
      const issues: string[] = [];

      for (const p of allPatients) {
        const { total, hasFever, hasIssue } = scorePatient(p);
        if (total >= 4) highRisk.push(p.patient_id);
        if (hasFever) fever.push(p.patient_id);
        if (hasIssue) issues.push(p.patient_id);
      }

      setPatients(allPatients);
      setAlerts({
        high_risk_patients: highRisk,
        fever_patients: fever,
        data_quality_issues: issues,
      });
      setLoading(false);
    })();
  }, []);

  const handleSubmit = async () => {
    try {
      const result = await submitAssessment(alerts);
      setFeedback(result);
      setSubmitted(true);
    } catch (err) {
      alert('❌ Submission failed. Check console for details.');
      console.error(err);
    }
  };

  return (
    <main style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>🩺 DemoMed Risk Scoring Dashboard</h1>
      {loading ? (
        <p>Loading patient data...</p>
      ) : (
        <>
          <button onClick={handleSubmit} style={{ padding: '0.5rem 1rem', marginBottom: '1rem' }}>
            🚀 Submit Assessment
          </button>
          <h2>📋 Alert Summary</h2>
          <pre>{JSON.stringify(alerts, null, 2)}</pre>

          {submitted && feedback && (
            <>
              <h2>✅ Submission Feedback</h2>
              <pre>{JSON.stringify(feedback, null, 2)}</pre>
            </>
          )}
        </>
      )}
    </main>
  );
}