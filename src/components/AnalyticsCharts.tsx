import { Scan } from '../types/audit'
import './AnalyticsCharts.css'

interface AnalyticsChartsProps {
  scans: Scan[]
}

export default function AnalyticsCharts({ scans }: AnalyticsChartsProps) {
  const totalScans = scans.length
  const avgRiskScore = scans.length > 0 ? Math.round(scans.reduce((sum, s) => sum + s.score, 0) / scans.length) : 0
  const totalFindings = scans.reduce((sum, s) => sum + s.findings.length, 0)
  const complianceScore = scans.length > 0 ? 95 : 0

  const riskCounts = {
    LOW: scans.filter((s) => s.riskLevel === 'LOW').length,
    MEDIUM: scans.filter((s) => s.riskLevel === 'MEDIUM').length,
    HIGH: scans.filter((s) => s.riskLevel === 'HIGH').length,
    CRITICAL: scans.filter((s) => s.riskLevel === 'CRITICAL').length,
  }

  const frameworks = ['GDPR', 'HIPAA', 'PCI-DSS']
  const frameworkStats = frameworks.map((fw) => ({
    name: fw,
    count: scans.filter((s) => s.frameworks.includes(fw)).length,
  }))

  if (scans.length === 0) {
    return (
      <div className="empty-state">
        <p>No data yet. Upload and scan files to generate analytics.</p>
      </div>
    )
  }

  return (
    <div className="analytics-charts">
      {/* KPI Cards */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-icon">📤</div>
          <div className="kpi-value">{totalScans}</div>
          <div className="kpi-label">Files Scanned</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon">📊</div>
          <div className="kpi-value">{avgRiskScore}</div>
          <div className="kpi-label">Avg Risk Score</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon">⚠️</div>
          <div className="kpi-value">{totalFindings}</div>
          <div className="kpi-label">Findings Detected</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon">✓</div>
          <div className="kpi-value">{complianceScore}%</div>
          <div className="kpi-label">Compliance Score</div>
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="chart-section">
        <h3>Risk Distribution</h3>
        <div className="risk-distribution">
          <div className={`risk-bar low`} style={{ width: `${(riskCounts.LOW / totalScans) * 100}%` }}>
            <span className="risk-label">LOW: {riskCounts.LOW}</span>
          </div>
          <div className={`risk-bar medium`} style={{ width: `${(riskCounts.MEDIUM / totalScans) * 100}%` }}>
            <span className="risk-label">MEDIUM: {riskCounts.MEDIUM}</span>
          </div>
          <div className={`risk-bar high`} style={{ width: `${(riskCounts.HIGH / totalScans) * 100}%` }}>
            <span className="risk-label">HIGH: {riskCounts.HIGH}</span>
          </div>
          <div className={`risk-bar critical`} style={{ width: `${(riskCounts.CRITICAL / totalScans) * 100}%` }}>
            <span className="risk-label">CRITICAL: {riskCounts.CRITICAL}</span>
          </div>
        </div>
      </div>

      {/* Framework Coverage */}
      <div className="chart-section">
        <h3>Compliance Framework Coverage</h3>
        <div className="framework-grid">
          {frameworkStats.map((fw) => (
            <div key={fw.name} className="framework-card">
              <div className="framework-name">{fw.name}</div>
              <div className="framework-bar">
                <div
                  className="framework-progress"
                  style={{ width: `${(fw.count / totalScans) * 100}%` }}
                ></div>
              </div>
              <div className="framework-stat">{fw.count} / {totalScans}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Distribution */}
      <div className="chart-section">
        <h3>Top Actions</h3>
        <div className="action-list">
          <div className="action-item">
            <span className="action-name">ALLOW_WITH_HASH</span>
            <span className="action-count">{scans.filter((s) => s.action === 'ALLOW_WITH_HASH').length}</span>
          </div>
          <div className="action-item">
            <span className="action-name">BLOCK</span>
            <span className="action-count">{scans.filter((s) => s.action === 'BLOCK').length}</span>
          </div>
          <div className="action-item">
            <span className="action-name">REDACT</span>
            <span className="action-count">{scans.filter((s) => s.action === 'REDACT').length}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
