import { useState, useRef } from "react"
import { Scan } from "../types/audit"
import { sha256Hash } from "../crypto/encryption"
import "./FileUpload.css"

interface FileUploadProps {
  onScanComplete: (scan: Scan) => void
}

export default function FileUpload({ onScanComplete }: FileUploadProps) {
  const [file, setFile] = useState<File | null>(null)
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState<Scan | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (selectedFile: File) => {
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size exceeds 10MB limit")
      return
    }
    setFile(selectedFile)
    setError(null)
    setResult(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.add("drag-over")
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove("drag-over")
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.currentTarget.classList.remove("drag-over")
    if (e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0])
    }
  }

  const handleScan = async () => {
    if (!file) return

    setScanning(true)
    setError(null)

    try {
      const arrayBuffer = await file.arrayBuffer()
      const fileHash = await sha256Hash(arrayBuffer)

      const mockResult: Scan = {
        id: `scan-${"${Date.now()}"}`,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        riskLevel: Math.random() > 0.5 ? "LOW" : "MEDIUM",
        score: Math.floor(Math.random() * 100),
        action: "ALLOW_WITH_HASH",
        findings: [],
        frameworks: ["GDPR", "HIPAA"],
        timestamp: Date.now(),
        fileHash,
        encrypted: true,
        redactedAvailable: false,
        engineMode: "local-zero-upload",
        walletSigned: false,
      }

      setResult(mockResult)
      onScanComplete(mockResult)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Scan failed")
    } finally {
      setScanning(false)
    }
  }

  return (
    <div className="file-upload">
      <div
        className="upload-zone"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="upload-icon">??</div>
        <h3>Drag and Drop Your Files</h3>
        <p>or click below to select files</p>
        <input
          ref={fileInputRef}
          type="file"
          onChange={(e) => e.target.files && handleFileSelect(e.target.files[0])}
          className="file-input"
          disabled={scanning}
        />
        <button
          className="upload-btn"
          onClick={() => fileInputRef.current?.click()}
          disabled={scanning}
        >
          Choose File
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {file && (
        <div className="file-preview">
          <div className="file-info">
            <div className="file-icon">??</div>
            <div className="file-details">
              <div className="file-name">{file.name}</div>
              <div className="file-size">{(file.size / 1024).toFixed(2)} KB</div>
            </div>
          </div>
          <button
            className="scan-btn"
            onClick={handleScan}
            disabled={scanning || !file}
          >
            {scanning ? "?? Scanning..." : "?? Scan File"}
          </button>
        </div>
      )}

      {result && (
        <div className={`scan-result risk-${"${result.riskLevel.toLowerCase()}"}`}>
          <div className="result-header">
            <h3>Scan Complete</h3>
            <span className={`risk-badge risk-${"${result.riskLevel.toLowerCase()}"}`}>
              {result.riskLevel}
            </span>
          </div>
          <div className="result-details">
            <p><strong>Risk Score:</strong> {result.score}/100</p>
            <p><strong>Action:</strong> {result.action}</p>
            <p><strong>Frameworks:</strong> {result.frameworks.join(", ")}</p>
            <p><strong>Findings:</strong> {result.findings.length}</p>
          </div>
        </div>
      )}
    </div>
  )
}
