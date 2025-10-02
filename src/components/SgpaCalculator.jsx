import React, { useState } from "react";

function SgpaCalculator() {
  // Subjects with credits
  const subjects = [
    { name: "Maths", credit: 4 },
    { name: "Full Stack Development", credit: 4 },
    { name: "MAOM", credit: 3 },
    { name: "Machine Learning", credit: 3 },
    { name: "Advanced Data Structures and Algorithms", credit: 4 },
    { name: "Research Methodology", credit: 2 },
  ];

  // State
  const [inputs, setInputs] = useState({});
  const [sgpa, setSgpa] = useState(null);
  const [totalCredits, setTotalCredits] = useState(0);
  const [weightedPoints, setWeightedPoints] = useState(0);

  // Handle input
  const handleChange = (subject, value) => {
    setInputs({ ...inputs, [subject]: value });
  };

  // Calculate SGPA
  const calculateSGPA = () => {
    let totalWeighted = 0;
    let creditSum = 0;

    subjects.forEach((subj) => {
      let val = parseFloat(inputs[subj.name]);

      if (isNaN(val)) val = 0;

      // If entered value is marks out of 100, convert to grade point
      if (val > 10) {
        val = val / 10;
      }

      if (val < 0 || val > 10) {
        alert(`Invalid input for ${subj.name}. Must be between 0–10 (GP) or 0–100 (marks).`);
        return;
      }

      totalWeighted += subj.credit * val;
      creditSum += subj.credit;
    });

    if (creditSum > 0) {
      setSgpa((totalWeighted / creditSum).toFixed(2));
      setTotalCredits(creditSum);
      setWeightedPoints(totalWeighted.toFixed(2));
    }
  };

  // Reset
  const resetForm = () => {
    setInputs({});
    setSgpa(null);
    setTotalCredits(0);
    setWeightedPoints(0);
  };

  return (
    <div>
      <h2>SGPA Calculator</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Credit</th>
            <th>Grade Points (0-10) or Marks (0-100)</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((subj, index) => (
            <tr key={index}>
              <td>{subj.name}</td>
              <td>{subj.credit}</td>
              <td>
                <input
                  type="number"
                  value={inputs[subj.name] || ""}
                  onChange={(e) => handleChange(subj.name, e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <button onClick={calculateSGPA}>Calculate SGPA</button>
      <button onClick={resetForm} style={{ marginLeft: "10px" }}>
        Reset
      </button>

      {sgpa && (
        <div>
          <h3>Your SGPA: {sgpa} / 10</h3>
          <p>Total Credits: {totalCredits}</p>
          <p>Total Weighted Points: {weightedPoints}</p>
        </div>
      )}
    </div>
  );
}

export default SgpaCalculator;
