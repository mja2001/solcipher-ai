import nacl from 'tweetnacl'

/**
 * Encrypted data package
 */
export interface EncryptedData {
  ciphertext: Uint8Array
  nonce: Uint8Array
  key: Uint8Array
}

/**
 * Generate a random AES-256-GCM encryption key (32 bytes)
 * @returns Random key suitable for nacl.secretbox
 */
export function generateKey(): Uint8Array {
  return nacl.randomBytes(32)
}

/**
 * Generate a random nonce (24 bytes)
 * @returns Random nonce for nacl.secretbox
 */
function generateNonce(): Uint8Array {
  return nacl.randomBytes(24)
}

/**
 * Encrypt file data using AES-256-GCM via libsodium
 * @param fileData - File content as ArrayBuffer
 * @param key - Encryption key (32 bytes)
 * @returns EncryptedData object with ciphertext, nonce, and key
 * @throws Error if key is not 32 bytes or fileData is invalid
 */
export function encryptFile(fileData: ArrayBuffer, key: Uint8Array): EncryptedData {
  if (key.length !== 32) {
    throw new Error('Key must be 32 bytes for AES-256-GCM')
  }

  if (!fileData || fileData.byteLength === 0) {
    throw new Error('File data cannot be empty')
  }

  const fileBytes = new Uint8Array(fileData)
  const nonce = generateNonce()

  // Use nacl.secretbox for authenticated encryption
  const ciphertext = nacl.secretbox(fileBytes, nonce, key)

  if (!ciphertext) {
    throw new Error('Encryption failed')
  }

  return {
    ciphertext,
    nonce,
    key,
  }
}

/**
 * Decrypt file data encrypted with encryptFile()
 * @param encrypted - EncryptedData object from encryptFile()
 * @param key - Encryption key (must match key used for encryption)
 * @returns Decrypted file data as Uint8Array
 * @throws Error if decryption fails (wrong key, corrupted data)
 */
export function decryptFile(encrypted: EncryptedData, key: Uint8Array): Uint8Array {
  if (key.length !== 32) {
    throw new Error('Key must be 32 bytes for AES-256-GCM')
  }

  if (!encrypted.ciphertext || !encrypted.nonce) {
    throw new Error('Invalid encrypted data format')
  }

  // Use nacl.secretbox.open for authenticated decryption
  const decrypted = nacl.secretbox.open(encrypted.ciphertext, encrypted.nonce, key)

  if (!decrypted) {
    throw new Error('Decryption failed - wrong key or corrupted data')
  }

  return decrypted
}

/**
 * Convert EncryptedData to JSON-serializable format (for storage)
 * @param encrypted - EncryptedData object
 * @returns JSON object with base64-encoded values
 */
export function encryptedDataToJSON(encrypted: EncryptedData): {
  ciphertext: string
  nonce: string
  key: string
} {
  return {
    ciphertext: btoa(String.fromCharCode(...encrypted.ciphertext)),
    nonce: btoa(String.fromCharCode(...encrypted.nonce)),
    key: btoa(String.fromCharCode(...encrypted.key)),
  }
}

/**
 * Convert JSON format back to EncryptedData
 * @param json - JSON object from encryptedDataToJSON()
 * @returns EncryptedData object
 */
export function jsonToEncryptedData(json: {
  ciphertext: string
  nonce: string
  key: string
}): EncryptedData {
  return {
    ciphertext: new Uint8Array(atob(json.ciphertext).split('').map((c) => c.charCodeAt(0))),
    nonce: new Uint8Array(atob(json.nonce).split('').map((c) => c.charCodeAt(0))),
    key: new Uint8Array(atob(json.key).split('').map((c) => c.charCodeAt(0))),
  }
}

/**
 * Compute SHA-256 hash of file content
 * @param fileData - File content as ArrayBuffer
 * @returns Hex-encoded SHA-256 hash
 */
export async function sha256Hash(fileData: ArrayBuffer): Promise<string> {
  const hashBuffer = await crypto.subtle.digest('SHA-256', fileData)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}
