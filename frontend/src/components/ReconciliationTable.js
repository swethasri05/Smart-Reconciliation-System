
import React, { useEffect, useState } from "react";
import { getResults } from "../services/api";

function ReconciliationTable() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    getResults().then(res => setRows(res.data));
  }, []);

  return (
    <div>
      <h2>📄 Reconciliation Results</h2>

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Amount</th>
            <th>Reference</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td>{r.TransactionID}</td>
              <td>{r.Amount}</td>
              <td>{r.ReferenceNumber}</td>
              <td>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ReconciliationTable;
