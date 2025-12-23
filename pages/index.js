import { useState } from "react";
import candidates from "../data/candidates";

export default function Home() {
  const [jobText, setJobText] = useState("");
  const [results, setResults] = useState({
    acceptedCandidates: [],
    rejectedCandidates: []
  });

  const filters = {
    minExperience: 2,
    location: "Bangalore",
    salaryBudget: 10
  };

  const handleRankCandidates = async () => {
    const response = await fetch("/api/rank-candidates", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        jobText,
        filters,
        candidates
      })
    });

    const data = await response.json();
    setResults(data);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Candidate Filtering & Ranking System</h1>

      <h3>Job Description</h3>

      <button
        onClick={() =>
          setJobText(
      `We are looking for a React developer with strong JavaScript skills.
      Experience with Node.js or Next.js is a plus.
      Minimum 2 years of experience required.
      Location: Bangalore.`
          )
        }
        style={{ marginBottom: "10px" }}
      >
        Load Sample Job Description
      </button>

      <textarea
        rows={6}
        cols={80}
        placeholder="Paste Job Description here..."
        value={jobText}
        onChange={(e) => setJobText(e.target.value)}
      />


      <br /><br />

      <button
        onClick={handleRankCandidates}
        style={{ padding: "8px 16px", marginBottom: "20px" }}
      >
        Rank Candidates
      </button>

      <hr />

      {/* ACCEPTED CANDIDATES */}
      <h2>Accepted Candidates</h2>

      {results.acceptedCandidates.length === 0 && (
        <p>No candidates accepted.</p>
      )}

      {results.acceptedCandidates.map((candidate, index) => (
        <div
          key={candidate.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "15px"
          }}
        >
          <h3>
            #{index + 1} {candidate.name}
          </h3>

          <p><strong>Score:</strong> {candidate.score}</p>

          <p>
            <strong>Matched Skills:</strong>{" "}
            {candidate.matchedSkills.join(", ")}
          </p>

          <p>
            <strong>Missing Skills:</strong>{" "}
            {candidate.missingSkills.length > 0
              ? candidate.missingSkills.join(", ")
              : "None"}
          </p>

          <p>
            <strong>Experience Fit:</strong>{" "}
            {candidate.experienceFit ? "Yes" : "No"}
          </p>
        </div>
      ))}

      <hr />

      {/* REJECTED CANDIDATES */}
      <h2>Rejected Candidates</h2>

      {results.rejectedCandidates.length === 0 && (
        <p>No rejected candidates.</p>
      )}

      {results.rejectedCandidates.map(candidate => (
        <div
          key={candidate.id}
          style={{
            border: "1px dashed #999",
            padding: "10px",
            marginBottom: "10px"
          }}
        >
          <p><strong>{candidate.name}</strong></p>
          <p>Reason: {candidate.rejectionReason}</p>
        </div>
      ))}
    </div>
  );
}
