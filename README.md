# Customer Churn Prediction System

## Overview

Customer Churn Prediction is a full-stack web application that predicts whether a customer is likely to leave a company's service. The application allows users to upload a customer dataset, analyze the data, train a prediction model, and make churn predictions through a user-friendly dashboard.

---

## Features

### Dataset Management

* Upload CSV datasets
* View dataset information
* Display rows and columns
* Check missing values

### Model Training

* Train churn prediction model
* View evaluation metrics
* Accuracy
* Precision
* Recall
* F1 Score
* Confusion Matrix

### Customer Prediction

* Enter customer details
* Predict churn probability
* Display prediction result
* Show churn percentage

### Feature Analysis

* View feature importance
* Understand influential factors affecting churn

---

## Technology Stack

### Frontend

* React.js
* Axios
* JavaScript
* CSS

### Backend

* Node.js
* Express.js
* Multer
* CSV Parser
* CORS

### Data Processing

* JavaScript
* CSV Parsing
* Feature Encoding

---

## Project Structure

```text
project/
│
├── server.js
├── package.json
│
├── frontend/
│   ├── src/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## Installation

### Backend Setup

Install dependencies:

```bash
npm install express cors multer csv-parser
```

Start backend server:

```bash
node server.js
```

Backend runs on:

```text
http://localhost:5000
```

---

### Frontend Setup

Install dependencies:

```bash
npm install
npm install axios
```

Run frontend:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## API Endpoints

### Upload Dataset

```http
POST /upload
```

Upload a CSV file.

---

### Dataset Information

```http
GET /dataset-info
```

Returns:

* Total rows
* Columns
* Missing values

---

### Train Model

```http
POST /train
```

Returns:

* Accuracy
* Precision
* Recall
* F1 Score
* Confusion Matrix

---

### Predict Churn

```http
POST /predict
```

Input Example:

```json
{
  "tenure": 10,
  "MonthlyCharges": 95,
  "TotalCharges": 800,
  "SeniorCitizen": 1
}
```

Response Example:

```json
{
  "churnProbability": "75%",
  "prediction": "Customer Will Churn"
}
```

---

### Feature Importance

```http
GET /feature-importance
```

Returns feature ranking scores.

---

## Workflow

1. Upload CSV dataset.
2. View dataset information.
3. Train churn model.
4. Review performance metrics.
5. Enter customer details.
6. Generate churn prediction.
7. Analyze churn probability.

---

## Future Improvements

* Logistic Regression implementation
* Random Forest implementation
* TensorFlow.js integration
* ROC-AUC calculation
* Data visualization charts
* Model persistence
* Authentication system
* Cloud deployment

---

## Author

Developed as a Machine Learning and Full-Stack Web Development project for Customer Churn Prediction.
