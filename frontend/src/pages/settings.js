import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setFile(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const uploadFile = async () => {
    if (!file) return alert("Select a file first");

    const formData = new FormData();
    formData.append("file", file);

    try {
      await axios.post("http://localhost:5000/upload", formData);
      alert("✅ Uploaded successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Upload failed");
    }
  };

  return (
    <div className="settings-page">

      {/* HEADER */}
      <div className="header">
        <h2>⚙️ Settings</h2>
        <button onClick={() => navigate("/")}>⬅ Back</button>
      </div>

      {/* DRAG & DROP BOX */}
      <div
        className="drop-zone"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <p>⬆ Drag & Drop your file here</p>
        <p className="small">or click to select</p>

        <input type="file" onChange={handleFileChange} />
      </div>

      {/* SHOW FILE */}
      {file && <p className="file-name">📄 {file.name}</p>}

      {/* UPLOAD BUTTON */}
      <button className="upload-btn" onClick={uploadFile}>
        Upload
      </button>

    </div>
  );
}