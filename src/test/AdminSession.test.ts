import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'

const clients: SupabaseClient[] = []
const email = 'staff@example.org'
const password = 'test-only-session-password'
const storageKey = 'sb-session-test-auth-token'
const user = {
  id: '0d4e3b57-cf54-4a83-a5f8-6768c24b01e0',
  aud: 'authenticated',
  role: 'authenticated',
  email,
  app_metadata: {},
  user_metadata: {},
  created_at: '2026-01-01T00:00:00Z',
}

async function loadClient() {
  vi.resetModules()
  const { adminClient } = await import('../admin/supabase')
  if (!adminClient) throw new Error('The test Supabase project was not configured')
  clients.push(adminClient)
  await adminClient.auth.getSession()
  return adminClient
}

beforeEach(() => {
  vi.stubEnv('VITE_SUPABASE_URL', 'https://session-test.supabase.co')
  vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_session_test')
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
      if (url.includes('/auth/v1/token?grant_type=password')) {
        return new Response(
          JSON.stringify({
            access_token: 'test-only-access-token',
            refresh_token: 'test-only-refresh-token',
            token_type: 'bearer',
            expires_in: 3600,
            user,
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        )
      }
      if (url.includes('/auth/v1/logout')) return new Response(null, { status: 204 })
      throw new Error(`Unexpected network request in the session test: ${url}`)
    }),
  )
})

afterEach(async () => {
  for (const client of clients) await client.auth.dispose()
  clients.length = 0
  vi.unstubAllEnvs()
})

describe('admin session persistence', () => {
  it('restores a signed-in session through a fresh app client after a page reload', async () => {
    const original = await loadClient()
    const result = await original.auth.signInWithPassword({ email, password })
    expect(result.error).toBeNull()
    const saved = localStorage.getItem(storageKey)
    expect(saved).toContain('test-only-refresh-token')
    expect(saved).not.toContain(password)
    await original.auth.dispose()

    const reloaded = await loadClient()
    const { data, error } = await reloaded.auth.getSession()
    expect(error).toBeNull()
    expect(data.session?.user.id).toBe(user.id)
    expect(data.session?.access_token).toBe('test-only-access-token')
    expect(fetch).toHaveBeenCalledTimes(1)
  })

  it('keeps the account signed out after sign-out followed by a page reload', async () => {
    const original = await loadClient()
    await original.auth.signInWithPassword({ email, password })
    expect((await original.auth.signOut({ scope: 'local' })).error).toBeNull()
    expect(localStorage.getItem(storageKey)).toBeNull()
    await original.auth.dispose()

    const reloaded = await loadClient()
    expect((await reloaded.auth.getSession()).data.session).toBeNull()
  })
})
