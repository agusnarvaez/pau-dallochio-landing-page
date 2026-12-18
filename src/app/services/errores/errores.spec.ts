import { iniciarErrores, limpiar, reportarPeticion } from './errores'

describe('errores', () => {
  it('sin DSN no inicia nada', () => {
    expect(iniciarErrores('', 'dev')).toBeFalse()
  })

  it('limpiar saca datos del visitante y la query de la URL', () => {
    const ev = limpiar({
      type: undefined,
      request: { url: 'https://x.com/contacto?email=a@b.com', data: '{"email":"a@b.com"}', cookies: { a: '1' }, query_string: 'email=a@b.com' },
      user: { email: 'a@b.com' },
    })
    expect(ev.request).toEqual({ url: 'https://x.com/contacto' })
    expect(ev.user).toBeUndefined()
  })

  it('reporta red caída y 5xx con los tags de la Bandeja, no los 4xx', () => {
    const spy = jasmine.createSpy('captureException')
    reportarPeticion({ status: 422, url: 'https://api/mail/form' }, 'POST', spy)
    expect(spy).not.toHaveBeenCalled()
    reportarPeticion({ status: 502, url: 'https://api/mail/form?x=1' }, 'POST', spy)
    expect(spy.calls.mostRecent().args[1]).toEqual({ tags: { 'http.method': 'POST', url: 'https://api/mail/form', 'http.status_code': '502' } })
    reportarPeticion({ status: 0, url: null }, 'POST', spy)
    expect(spy).toHaveBeenCalledTimes(2)
  })
})
