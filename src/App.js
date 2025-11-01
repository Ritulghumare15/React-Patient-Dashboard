import React, { useEffect, useState } from "react";
import PatientInfo from "./components/PatientInfo";
import BloodPressureChart from "./components/BloodPressureChart";

function App() {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fedskillstest.coalitiontechnologies.workers.dev/")
      .then((res) => res.json())
      .then((data) => {
        const jessica = data.find((p) => p.name === "Jessica Taylor");
        setPatient(jessica);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="container">
      <header>
        <h1>Patient Dashboard</h1>
      </header>
      <main>
        {patient ? (
          <>
            <PatientInfo patient={patient} />
            <BloodPressureChart data={patient.diagnosis_history} />
          </>
        ) : (
          <div className="card"><p>Jessica Taylor not found in API response.</p></div>
        )}
      </main>
      <footer>
        <p>© 2025 Patient Data Dashboard</p>
      </footer>
    </div>
  );
}

export default App;
