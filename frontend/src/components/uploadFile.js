
import React, { useState } from "react";
import api from "../services/api";

function UploadFile() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await api.post("/upload", formData);
      setMessage("File uploaded successfully");
      console.log(res.data);
    } catch (err) {
      setMessage("Upload failed");
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Upload Transaction File</h2>
      <input
        type="file"
        accept=".csv,.xlsx"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <br /><br />
      <button onClick={handleUpload}>Upload</button>
      <p>{message}</p>
    </div>
  );
}

export default UploadFile;
