
import React, { useEffect, useState } from "react";
import { getResults, getJobs } from "../services/api";


function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    matched: 0,
    unmatched: 0,
    duplicate: 0,
  });

  useEffect(() => {
    getResults().then((res) => {
      const data = res.data;

      setStats({
        total: data.length,
        matched: data.filter(r => r.status === "Matched").length,
        unmatched: data.filter(r => r.status === "Unmatched").length,
        duplicate: data.filter(r => r.status === "Duplicate").length,
      });
    });
  }, []);

  return (
    <div>
      <h2>📊 Dashboard</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <div>Total Records: {stats.total}</div>
        <div>Matched: {stats.matched}</div>
        <div>Unmatched: {stats.unmatched}</div>
        <div>Duplicate: {stats.duplicate}</div>
      </div>
    </div>
  );
}

export default Dashboard;
