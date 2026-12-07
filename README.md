# Ex06 BMI Calculator
## Date:07-12-2026

## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM
app.jsx
```

import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [error, setError] = useState("");

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight.");
      setBmi(null);
      return;
    }

    const heightInMeters = h / 100;
    const result = w / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));
    setError("");
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setError("");
  };

  return (
    <div className="app">
      <header className="header">
        <h2>BMI Calculator</h2>
        <p>Body Mass Index Calculator</p>
      </header>

      <main className="container">
        <div className="calculator-card">

          <h1>Calculate Your BMI</h1>
          <p className="subtitle">
            Enter your height and weight to calculate your BMI.
          </p>

          <div className="input-group">
            <label>Height (cm)</label>
            <input
              type="number"
              placeholder="Enter height in cm"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              min="1"
            />
          </div>

          <div className="input-group">
            <label>Weight (kg)</label>
            <input
              type="number"
              placeholder="Enter weight in kg"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              min="1"
            />
          </div>

          <button className="calculate-btn" onClick={calculateBMI}>
            Calculate BMI
          </button>

          <button className="reset-btn" onClick={resetCalculator}>
            Reset
          </button>

          {error && <p className="error">{error}</p>}

          {bmi !== null && (
            <div className="result">
              <h2>Your BMI Result</h2>
              <h1>{bmi}</h1>
              <p>
                This is a BMI calculation, not a diagnosis.
                For teenagers, interpretation depends on age and
                sex-specific growth charts.
              </p>
            </div>
          )}


        </div>
      </main>

      <footer>
        <p>© 2026 BMI Calculator | React Application</p>
      </footer>
    </div>
  );
}

export default App;

```
app.css
```

.app {
  min-height: 100vh;
  background: #f3f6fb;
  font-family: Arial, sans-serif;
}

.header {
  background: #172b4d;
  color: white;
  padding: 22px 8%;
}

.header h2 {
  margin: 0;
  font-size: 25px;
}

.header p {
  margin-bottom: 0;
  color: #cbd5e1;
}

.container {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 55px 20px;
}

.calculator-card {
  width: 100%;
  max-width: 440px;
  background: white;
  padding: 35px;
  border-radius: 12px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.08);
}

.calculator-card h1 {
  color: #172b4d;
  font-size: 27px;
  margin-bottom: 10px;
}

.subtitle {
  color: #64748b;
  font-size: 14px;
  margin-bottom: 30px;
  line-height: 1.6;
}

.input-group {
  margin-bottom: 22px;
}

.input-group label {
  display: block;
  margin-bottom: 9px;
  color: #334155;
  font-weight: bold;
}

.input-group input {
  width: 100%;
  padding: 13px;
  border: 1px solid #cbd5e1;
  border-radius: 7px;
  font-size: 15px;
  box-sizing: border-box;
  outline: none;
}

.input-group input:focus {
  border-color: #2563eb;
}

.calculate-btn,
.reset-btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 7px;
  font-size: 15px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
}

.calculate-btn {
  background: #2563eb;
  color: white;
}

.calculate-btn:hover {
  background: #1d4ed8;
}

.reset-btn {
  background: #e2e8f0;
  color: #334155;
}

.reset-btn:hover {
  background: #cbd5e1;
}

.result {
  margin-top: 25px;
  padding: 20px;
  background: #eff6ff;
  border-left: 4px solid #2563eb;
  border-radius: 7px;
  text-align: center;
}

.result h2 {
  color: #172b4d;
  font-size: 20px;
}

.result h1 {
  color: #2563eb;
  font-size: 40px;
  margin: 10px;
}

.result p {
  color: #475569;
  font-size: 13px;
  line-height: 1.6;
}

.error {
  color: #dc2626;
  font-size: 14px;
  margin-top: 15px;
}

.formula {
  margin-top: 30px;
  padding: 15px;
  background: #f8fafc;
  border-radius: 7px;
}

.formula h3 {
  color: #172b4d;
  margin-top: 0;
}

.formula p {
  color: #64748b;
  font-size: 14px;
}

footer {
  text-align: center;
  padding: 20px;
  color: #64748b;
  font-size: 13px;
}

@media (max-width: 480px) {
  .calculator-card {
    padding: 23px;
  }

  .calculator-card h1 {
    font-size: 23px;
  }

  .container {
    padding: 30px 15px;
  }
}

```

## OUTPUT
![alt text](<Screenshot 2026-12-07 154159.png>)

## RESULT
The program for creating BMI Calculator using React Router is executed successfully.

