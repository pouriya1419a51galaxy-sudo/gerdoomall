import { cookies } from 'next/headers'

const COOKIE_NAME = 'gerdoomall_admin_session'

// Uses the Web Crypto API (globalThis.crypto.subtle) instead of Node's
// `crypto` module so this code works on Cloudflare's Edge runtime, on
// Node.js, and in the browser without any changes.

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function base64Encode(value: string): string {
  const bytes = new TextEncoder().encode(value)
  let binary = ''
  bytes.forEach((b) => (binary += String.fromCharCode(b)))
  return btoa(binary)
}

function base64Decode(value: string): string {
  const binary = atob(value)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return new TextDecoder().decode(bytes)
}

async function sign(value: string): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET || 'fallback-secret-change-me'
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value))
  return toHex(signature)
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let result = 0
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return result === 0
}

export async function createSessionToken(): Promise<string> {
  const payload = `admin:${Date.now()}`
  const signature = await sign(payload)
  return `${base64Encode(payload)}.${signature}`
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false
  const [encodedPayload, signature] = token.split('.')
  if (!encodedPayload || !signature) return false
  let payload: string
  try {
    payload = base64Decode(encodedPayload)
  } catch {
    return false
  }
  const expected = await sign(payload)
  return timingSafeEqual(signature, expected)
}

export async function isAdminLoggedIn(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  return verifySessionToken(token)
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME
