import React from "react";

function PatientInfo({ patient }) {
  return (
    <section className="card">
      <h2>Patient Information</h2>
      <p><strong>Name:</strong> {patient.name}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Blood Type:</strong> {patient.bloodType}</p>
      <p><strong>Contact:</strong> {patient.phone}</p>
    </section>
  );
}

export default PatientInfo;
