/**
 * Finding detected during DLP scan
 */
export interface Finding {
  id: string
  type: string // 'PII', 'SECRET', 'CREDIT_CARD', etc.
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  description: string
  location?: string // line number or position
}

/**
 * Result of a file scan
 */
export interface Scan {
  id: string
  fileName: string
  fileSize: number
  mimeType: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  score: number // 0-100
  action: 'ALLOW_WITH_HASH' | 'BLOCK' | 'REDACT' | 'ALLOW'
  findings: Finding[]
  frameworks: string[] // ['GDPR', 'HIPAA', 'PCI-DSS']
  timestamp: number // ms since epoch
  fileHash: string
  encrypted: boolean
  redactedAvailable: boolean
  engineMode: 'local-zero-upload'
  walletSigned: boolean
  signature?: string
}

/**
 * Compliance framework tracking
 */
export interface ComplianceFramework {
  name: 'GDPR' | 'HIPAA' | 'PCI-DSS'
  isCompliant: boolean
  triggeredCount: number
  percentage: number // % of scans that triggered this
}
