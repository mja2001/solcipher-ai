import { Scan } from '../types/audit'
import './AuditCompliance.css'

interface AuditComplianceProps {
  scans: Scan[]
}

export default function AuditCompliance({ scans }: AuditComplianceProps) {
  const complianceFrameworks = ['GDPR', 'HIPAA', 'PCI-DSS']
  const complianceStatus = complianceFrameworks.map((fw) => ({
    name: fw,
    isCompliant: scans.length > 0,
    percentage: scans.filter((s) => s.frameworks.includes(fw)).length,
  }))

  if (scans.length === 0) {
    return (
      <div className="empty-state">
        <p>No audit records yet. Upload and scan files to generate compliance reports.</p>
      </div>
    )
  }

  return (
    <div className="audit-compliance">
      {/* Compliance Status Cards */}
      <div className="compliance-cards">
        {complianceStatus.map((fw) => (
          <div key={fw.name} className="compliance-card">
            <div className="card-check">{fw.isCompliant ? '✓' : '✗'}</div>
            <h4>{fw.name}</h4>
            <p className="compliance-percentage">{fw.percentage} scans</p>
          </div>
        ))}
      </div>

      {/* Audit Table */}
      <div className="audit-table-section">
        <h3>Audit Records</h3>
        <table className="audit-table">
          <thead>
            <tr>
              <th>File Name</th>
              <th>Risk Level</th>
              <th>Findings</th>
              <th>Frameworks</th>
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
                <td>{scan.findings.length}</td>
                <td>{scan.frameworks.join(', ')}</td>
                <td>{scan.action}</td>
                <td>{new Date(scan.timestamp).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
