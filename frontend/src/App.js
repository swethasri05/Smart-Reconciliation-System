import UploadFile from "./components/uploadFile";
import Dashboard from "./components/Dashboard";
import ReconciliationTable from "./components/ReconciliationTable";
import AuditTimeline from "./components/AuditTimeLine";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Smart Reconciliation System</h1>

      <UploadFile />
      <Dashboard />
      <ReconciliationTable />
      <AuditTimeline/>
    </div>
  );
}

export default App;
