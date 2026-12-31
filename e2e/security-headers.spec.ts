import { test, expect } from '@playwright/test'

test('las respuestas HTTPS incluyen las cabeceras de seguridad', async ({ request }) => {
  const response = await request.get('/', { maxRedirects: 5 })
  expect(new URL(response.url()).protocol).toBe('https:')
  const headers = response.headers()
  expect(headers['strict-transport-security']).toMatch(/max-age=\d+/i)
  expect(headers['content-security-policy']).toMatch(/frame-ancestors\s+'self'/i)
  expect(headers['x-frame-options']).toBe('SAMEORIGIN')
})
