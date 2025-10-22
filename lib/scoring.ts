import { Patient } from '../types/patient';

function parseBP(bp: string): [number?, number?] {
  const match = bp?.match(/^(\d+)?\/(\d+)?$/);
  return match ? [Number(match[1]), Number(match[2])] : [undefined, undefined];
}

export function scorePatient(patient: Patient) {
  const issues: boolean[] = [];

  // Age Score
  let ageScore = 0;
  const age = Number(patient.age);
  if (!isNaN(age)) {
    ageScore = age > 65 ? 2 : 1;
  } else {
    issues.push(true);
  }

  // Temperature Score
  let tempScore = 0;
  const temp = Number(patient.temperature);
  if (!isNaN(temp)) {
    if (temp >= 101.0) tempScore = 2;
    else if (temp >= 99.6) tempScore = 1;
  } else {
    issues.push(true);
  }

  // Blood Pressure Score
  let bpScore = 0;
  const [systolic, diastolic] = parseBP(patient.blood_pressure || '');
  if (systolic && diastolic) {
    if (systolic >= 140 || diastolic >= 90) bpScore = 4;
    else if (systolic >= 130 || diastolic >= 80) bpScore = 3;
    else if (systolic >= 120 && diastolic < 80) bpScore = 2;
    else if (systolic < 120 && diastolic < 80) bpScore = 1;
  } else {
    issues.push(true);
  }

  const total = ageScore + tempScore + bpScore;
  return {
    total,
    hasFever: temp >= 99.6,
    hasIssue: issues.length > 0,
  };
}