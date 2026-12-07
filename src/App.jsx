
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
