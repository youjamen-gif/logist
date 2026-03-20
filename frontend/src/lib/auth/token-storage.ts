const ACCESS_TOKEN_KEY = 'logist_access_token'

function setCookie(name: string, value: string, days = 7) {
  if (typeof document === 'undefined') return
  const maxAge = days * 24 * 60 * 60

  document.cookie = `${name}=${encodeURIComponent(
    value,
  )}; path=/; max-age=${maxAge}; samesite=lax`
}

function deleteCookie(name: string) {
  if (typeof document === 'undefined') return
  document.cookie = `${name}=; path=/; max-age=0; samesite=lax`
}

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function getRefreshToken(): string | null {
  return null
}

export function setTokens(accessToken: string, _refreshToken?: string) {
  if (typeof window === 'undefined') return

  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
  setCookie(ACCESS_TOKEN_KEY, accessToken)
}

export function setAccessToken(accessToken: string) {
  if (typeof window === 'undefined') return

  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
  setCookie(ACCESS_TOKEN_KEY, accessToken)
}

export function clearTokens() {
  if (typeof window === 'undefined') return

  localStorage.removeItem(ACCESS_TOKEN_KEY)
  deleteCookie(ACCESS_TOKEN_KEY)
}