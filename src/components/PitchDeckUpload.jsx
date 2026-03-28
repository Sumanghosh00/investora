import { useState, useRef } from "react";

function PitchDeckUpload({ startupId, onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Validate file type
      const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
      if (!allowedTypes.includes(selectedFile.type)) {
        setError("Only PDF, DOC, and DOCX files are allowed");
        return;
      }

      // Validate file size (10MB max)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError("File size must be less than 10MB");
        return;
      }

      setFile(selectedFile);
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("pitchDeck", file);

    setUploading(true);
    try {
      const response = await fetch(`http://localhost:5001/api/upload/${startupId}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();
      setUploadedUrl(data.pitchDeckUrl);
      setFile(null);
      setError("");
      onUploadSuccess && onUploadSuccess(data.pitchDeckUrl);
    } catch (err) {
      setError("Failed to upload file");
      console.error("Error:", err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="card shadow-sm" style={{ borderRadius: "1rem", border: "none" }}>
      <div className="card-body p-4">
        <h6 className="fw-bold mb-3">📄 Pitch Deck</h6>

        {/* Drag & Drop Area */}
        <div
          className="border-2 border-dashed rounded p-5 text-center"
          style={{
            borderColor: "#667eea",
            backgroundColor: "#f8f9fa",
            cursor: "pointer",
            borderRadius: "0.75rem",
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFileChange({ target: { files: e.dataTransfer.files } });
          }}
          onClick={() => fileInputRef.current.click()}
        >
          <div style={{ fontSize: "2rem" }}>📤</div>
          <p className="mb-1 fw-bold">Drag & drop your file here</p>
          <small className="text-muted">or click to browse</small>
          <p className="mb-0 mt-2 small text-muted">PDF, DOC, DOCX (Max 10MB)</p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          hidden
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx"
        />

        {/* File Selected */}
        {file && (
          <div className="mt-3 p-3 bg-light rounded">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <p className="mb-1 fw-bold">{file.name}</p>
                <small className="text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</small>
              </div>
              <button
                className="btn btn-sm btn-close"
                onClick={() => setFile(null)}
              ></button>
            </div>
          </div>
        )}

        {error && <div className="alert alert-danger mt-3 mb-0">{error}</div>}

        {uploadedUrl && (
          <div className="alert alert-success mt-3 mb-0">
            ✓ Pitch deck uploaded successfully
          </div>
        )}

        {/* Upload Button */}
        {file && !uploadedUrl && (
          <button
            className="btn w-100 fw-bold mt-3"
            style={{
              backgroundColor: "#667eea",
              color: "white",
              borderRadius: "0.5rem",
              border: "none",
            }}
            onClick={handleUpload}
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload Pitch Deck"}
          </button>
        )}

        {uploadedUrl && (
          <button
            className="btn btn-outline-secondary w-100 mt-3"
            onClick={() => window.open(uploadedUrl, "_blank")}
          >
            📥 Download Pitch Deck
          </button>
        )}
      </div>
    </div>
  );
}

export default PitchDeckUpload;
