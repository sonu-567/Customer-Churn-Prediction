

import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000";

function App() {
  const [file, setFile] = useState(null);
  const [datasetInfo, setDatasetInfo] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
    if (!file) {
      alert("Please select a CSV file");
      return;
    }

    const data = new FormData();
    data.append("file", file);

    try {
      setLoading(true);

      await axios.post(`${API_URL}/upload`, data);

      const info = await axios.get(
        `${API_URL}/dataset-info`
      );

      setDatasetInfo(info.data);

      const fields = {};

      info.data.columns.forEach((col) => {
        if (col !== "Churn") {
          fields[col] = "";
        }
      });

      setFormData(fields);

      alert("Dataset Uploaded Successfully");
    } catch (err) {
      console.error(err);
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  const trainModel = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/train`
      );

      setMetrics(response.data.metrics);

      alert("Training Complete");
    } catch (err) {
      console.error(err);
      alert("Training Failed");
    } finally {
      setLoading(false);
    }
  };

  const predict = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/predict`,
        formData
      );

      setPrediction(response.data);
    } catch (err) {
      console.error(err);
      alert("Prediction Failed");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div style={styles.container}>
      <h1>Customer Churn Prediction</h1>

      {/* Upload Section */}
      <div style={styles.card}>
        <h2>Upload Dataset</h2>

        <input
          type="file"
          accept=".csv"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
        />

        <button
          style={styles.button}
          onClick={uploadFile}
        >
          Upload
        </button>
      </div>

      {/* Dataset Info */}
      {datasetInfo && (
        <div style={styles.card}>
          <h2>Dataset Information</h2>

          <p>
            Rows: {datasetInfo.rows}
          </p>

          <p>
            Columns:
          </p>

          <ul>
            {datasetInfo.columns.map((col) => (
              <li key={col}>{col}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Train */}
      {datasetInfo && (
        <div style={styles.card}>
          <button
            style={styles.button}
            onClick={trainModel}
          >
            Train Model
          </button>
        </div>
      )}

      {/* Metrics */}
      {metrics && (
        <div style={styles.card}>
          <h2>Model Performance</h2>

          <table style={styles.table}>
            <tbody>
              <tr>
                <td>Accuracy</td>
                <td>{metrics.accuracy}%</td>
              </tr>

              <tr>
                <td>Precision</td>
                <td>{metrics.precision}%</td>
              </tr>

              <tr>
                <td>Recall</td>
                <td>{metrics.recall}%</td>
              </tr>

              <tr>
                <td>F1 Score</td>
                <td>{metrics.f1}%</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Dynamic Prediction Form */}
      {datasetInfo && (
        <div style={styles.card}>
          <h2>Predict Churn</h2>

          {Object.keys(formData).map((field) => (
            <input
              key={field}
              type="text"
              name={field}
              placeholder={field}
              value={formData[field]}
              onChange={handleChange}
              style={styles.input}
            />
          ))}

          <button
            style={styles.button}
            onClick={predict}
          >
            Predict
          </button>
        </div>
      )}

      {/* Prediction */}
      {prediction && (
        <div style={styles.result}>
          <h2>
            {prediction.prediction}
          </h2>

          <p>
            Churn Probability:
            {" "}
            {prediction.churnProbability}
          </p>
        </div>
      )}

      {loading && (
        <h3 style={{ textAlign: "center" }}>
          Loading...
        </h3>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "20px auto",
    padding: "20px",
    fontFamily: "Arial",
  },

  card: {
    background: "#fff",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  button: {
    padding: "10px 20px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

  result: {
    background: "#dcfce7",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
  },
};

export default App;