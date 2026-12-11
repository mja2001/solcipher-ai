import { Scan } from '../types/audit'
import './ScanHistory.css'

interface ScanHistoryProps {
  scans: Scan[]
}

export default function ScanHistory({ scans }: ScanHistoryProps) {
  if (scans.length === 0) {
    return (
      <div className="empty-state">
        <p>No scans yet. Upload a file to get started!</p>
      </div>
    )
  }

  return (
    <div className="scan-history">
      <table className="history-table">
        <thead>
          <tr>
            <th>File Name</th>
            <th>Risk Level</th>
            <th>Score</th>
            <th>Findings</th>
            <th>Action</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {scans.map((scan) => (
            <tr key={scan.id}>
              <td className="cell-name">{scan.fileName}</td>
              <td>
                <span className={`badge risk-${scan.riskLevel.toLowerCase()}`}>
                  {scan.riskLevel}
                </span>
              </td>
              <td>{scan.score}/100</td>
              <td>{scan.findings.length}</td>
              <td>{scan.action}</td>
              <td>{new Date(scan.timestamp).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
