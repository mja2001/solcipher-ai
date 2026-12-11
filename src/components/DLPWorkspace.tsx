import { useState } from 'react'
import { User } from '../types/auth'
import { Scan } from '../types/audit'
import FileUpload from './FileUpload'
import ScanHistory from './ScanHistory'
import AuditCompliance from './AuditCompliance'
import AnalyticsCharts from './AnalyticsCharts'
import './DLPWorkspace.css'

interface DLPWorkspaceProps {
  user: User
}

type TabType = 'scan' | 'history' | 'audit' | 'analytics'

export default function DLPWorkspace({ user }: DLPWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<TabType>('scan')
  const [scans, setScans] = useState<Scan[]>([])

  const handleScanComplete = (scan: Scan) => {
    setScans((prev) => [scan, ...prev])
  }

  return (
    <div className="workspace">
      <div className="workspace-container">
        <h1>DLP Workspace</h1>
        
        {/* Tab Navigation */}
        <div className="tab-bar">
          <button
            className={`tab-btn ${activeTab === 'scan' ? 'active' : ''}`}
            onClick={() => setActiveTab('scan')}
          >
            📤 Scan
          </button>
          <button
            className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            📋 History
          </button>
          <button
            className={`tab-btn ${activeTab === 'audit' ? 'active' : ''}`}
            onClick={() => setActiveTab('audit')}
          >
            ✅ Audit & Compliance
          </button>
          <button
            className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            📊 Analytics
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'scan' && (
            <FileUpload onScanComplete={handleScanComplete} />
          )}
          {activeTab === 'history' && (
            <ScanHistory scans={scans} />
          )}
          {activeTab === 'audit' && (
            <AuditCompliance scans={scans} />
          )}
          {activeTab === 'analytics' && (
            <AnalyticsCharts scans={scans} />
          )}
        </div>
      </div>
    </div>
  )
}
