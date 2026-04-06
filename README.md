# Heart Disease Prediction

A React.js web application for predicting heart disease risk using logistic regression.

## Features

- User authentication (Login/Signup)
- Health data input form
- Heart disease risk prediction using logistic regression
- Personalized health advice based on risk level
- Dashboard with health overview
- Prediction history

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Technology Stack

- React 18.2.0
- React Router DOM 6.20.0
- Vite 5.0.8
- Axios 1.6.2

## Prediction Algorithm

The application uses logistic regression to predict heart disease risk. The model calculates a probability based on:

- Age
- Gender
- Chest Pain Type
- Blood Pressure
- Cholesterol
- Maximum Heart Rate
- Fasting Blood Sugar

The risk is classified as:
- Low Risk: Probability < 30%
- Medium Risk: Probability 30-70%
- High Risk: Probability > 70%

## Backend API

The application expects a backend API running on `http://localhost:5000` with the following endpoints:

- `POST /api/user/login` - User login
- `POST /api/user/signup` - User registration
- `POST /api/health/save` - Save health data
- `POST /api/predict` - Get prediction from backend (optional)

Note: The prediction is calculated client-side using logistic regression, but you can also use a backend API if available.

## Project Structure

```
heart_disease_prediction/
├── src/
│   ├── components/
│   │   └── HeartForm.jsx
│   ├── pages/
│   │   ├── FirstPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── HealthInputPage.jsx
│   │   ├── PredictionPage.jsx
│   │   └── ...
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

