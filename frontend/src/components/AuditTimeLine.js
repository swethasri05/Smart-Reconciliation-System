
import React, { useEffect, useState } from "react";
import { getJobs } from "../services/api";

function AuditTimeline() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getJobs().then((res) => setJobs(res.data));
  }, []);

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>🕒 Audit Timeline</h2>

      {jobs.length === 0 ? (
        <p>No uploads found</p>
      ) : (
        <ul>
          {jobs.map((job, index) => (
            <li key={index} style={{ marginBottom: "10px" }}>
              <strong>File:</strong> {job.filename} <br />
              <strong>Status:</strong> {job.status} <br />
              <strong>Uploaded At:</strong>{" "}
              {new Date(job.createdAt).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AuditTimeline;
