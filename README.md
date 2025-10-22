# 🩺 DemoMed Risk Scoring App

This is a full-stack Next.js + TypeScript application built for the DemoMed Healthcare API assessment. It fetches patient data, calculates risk scores based on blood pressure, temperature, and age, and submits alert lists to the assessment API.

## 🚀 Features

- Fetches paginated patient data from a simulated healthcare API
- Implements risk scoring logic for:
  - Blood pressure
  - Temperature
  - Age
- Identifies:
  - High-risk patients (score ≥ 4)
  - Fever patients (temperature ≥ 99.6°F)
  - Data quality issues (missing/malformed data)
- Submits results via POST request to the assessment endpoint
- Displays feedback from the API after submission

## 🛠️ Tech Stack

- Next.js
- React
- TypeScript
- Axios

## 📦 Installation

```bash
git clone https://github.com/YOUR_USERNAME/demomed-risk-scoring.git
cd demomed-risk-scoring
npm install