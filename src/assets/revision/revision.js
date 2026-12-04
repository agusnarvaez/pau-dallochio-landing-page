// Generado por fuente/tool.mjs desde la herramienta de revisión de map. No editar a mano.
document.body.insertAdjacentHTML("beforeend", "<div id=\"rv\" data-api=\"https://mailing-api.bapps.com.ar\" hidden>\n  <button id=\"rv-start\" type=\"button\" class=\"rv-fab\">\n    <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 20l1-5L16 4l4 4L9 19z\"></path></svg>Iniciar revisión\n  </button>\n\n  <div id=\"rv-bar\" class=\"rv-bar\" hidden>\n    <p class=\"rv-count\">\n      <strong id=\"rv-n\">0</strong> <span id=\"rv-n-label\">marcas</span> en esta revisión\n    </p>\n    <div class=\"rv-actions\">\n      <button type=\"button\" id=\"rv-mark\" class=\"rv-primary\">\n        <svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14M5 12h14\"></path></svg>Marcar zona\n      </button>\n      <button type=\"button\" id=\"rv-send\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 11l18-8-8 18-2-8z\"></path></svg>\n        Enviar revisión\n      </button>\n      <button type=\"button\" id=\"rv-undo\" class=\"rv-link\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 7L4 12l5 5\"></path><path d=\"M4 12h11a5 5 0 0 1 0 10\"></path></svg>Borrar la última</button>\n<button type=\"button\" id=\"rv-discard\" class=\"rv-link\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13\"></path></svg>\n        Descartar\n      </button>\n    </div>\n    <p id=\"rv-bar-status\" class=\"rv-status\" role=\"status\"></p>\n  </div>\n\n  <div id=\"rv-layer\" class=\"rv-layer\" hidden>\n    <p class=\"rv-hint\">Arrastrá o tocá para marcar una zona</p>\n    <div id=\"rv-box\" class=\"rv-box\" hidden></div>\n<button type=\"button\" id=\"rv-exit\" class=\"rv-exit\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg>Salir</button>\n  </div>\n\n  <form id=\"rv-form\" class=\"rv-panel\" hidden>\n    <fieldset class=\"rv-votes\"><legend>¿Qué te parece esta zona?</legend>\n      <label><input type=\"radio\" name=\"vote\" value=\"si\" required /><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 11v9H3v-9z\"></path><path d=\"M7 11l4-8a3 3 0 0 1 3 3v3h5a2 2 0 0 1 2 2.300l-1.200 7A2 2 0 0 1 17.800 20H7\"></path></svg>Esto me gusta</label>\n      <label><input type=\"radio\" name=\"vote\" value=\"no\" required /><svg style=\"transform:rotate(180deg)\" aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 11v9H3v-9z\"></path><path d=\"M7 11l4-8a3 3 0 0 1 3 3v3h5a2 2 0 0 1 2 2.300l-1.200 7A2 2 0 0 1 17.800 20H7\"></path></svg>Esto no</label>\n    </fieldset>\n    <label>\n      <span id=\"rv-text-label\">Comentario (opcional)</span><textarea name=\"text\" rows=\"3\" maxlength=\"1500\"></textarea>\n    </label>\n    <div class=\"rv-actions\">\n      <button type=\"button\" data-cancel><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg>Cancelar\n      </button>\n      <button type=\"submit\" class=\"rv-primary\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 12l6 6L20 6\"></path></svg>Guardar\n      </button>\n    </div>\n    <p class=\"rv-status\" role=\"status\"></p>\n  </form>\n\n  <!-- Aviso / confirmación con el estilo de la herramienta (reemplaza alert y confirm del navegador). -->\n  <dialog id=\"rv-dialog\" class=\"rv-dialog\">\n    <form method=\"dialog\">\n      <p id=\"rv-dialog-icon\" class=\"rv-dialog-icon\" aria-hidden=\"true\"></p>\n      <p id=\"rv-dialog-title\" class=\"rv-title\"></p>\n      <p id=\"rv-dialog-text\"></p>\n      <div class=\"rv-actions\">\n        <button value=\"cancel\" id=\"rv-dialog-cancel\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg><span>Cancelar</span>\n        </button>\n        <button value=\"ok\" id=\"rv-dialog-ok\" class=\"rv-primary\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 12l6 6L20 6\"></path></svg><span>Aceptar</span>\n        </button>\n      </div>\n    </form>\n  </dialog>\n\n  <form id=\"rv-send-form\" class=\"rv-panel rv-panel-corner\" hidden>\n    <p class=\"rv-title\">\n      Enviar <span id=\"rv-send-n\"></span>\n    </p>\n    <label>\n      Tu nombre <input name=\"name\" required maxlength=\"60\" autocomplete=\"name\" />\n    </label>\n    <div class=\"rv-actions\">\n      <button type=\"button\" data-cancel><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6l12 12M18 6L6 18\"></path></svg>Cancelar\n      </button>\n      <button type=\"submit\" class=\"rv-primary\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 11l18-8-8 18-2-8z\"></path></svg>Enviar\n      </button>\n    </div>\n    <p class=\"rv-status\" role=\"status\"></p>\n<button type=\"button\" id=\"rv-copy\" class=\"rv-copy\" hidden><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"2\"></rect><path d=\"M4 16V4h12\"></path></svg>Copiar la revisión</button>\n  </form>\n</div>")
// Arma la descripción de la zona marcada en la herramienta de revisión (los renglones del mail).
                                                          
                                               

const TAGS = new Set([
  'H1',
  'H2',
  'H3',
  'H4',
  'P',
  'A',
  'BUTTON',
  'IMG',
  'LI',
  'LABEL',
  'SPAN',
  'DT',
  'DD',
  'FIGCAPTION',
])

function describeZone(
  rect      ,
  scroll                          ,
  view                          ,
  pick      ,
) {
  const cx = rect.x + rect.w / 2
  const cy = rect.y + rect.h / 2
  // Muestras en el centro y las esquinas de la zona: lo que hay "debajo" del recorte.
  const points                     = [
    [cx, cy],
    [rect.x + 4, rect.y + 4],
    [rect.x + rect.w - 4, rect.y + 4],
    [rect.x + 4, rect.y + rect.h - 4],
    [rect.x + rect.w - 4, rect.y + rect.h - 4],
  ]
  const texts           = []
  for (const [x, y] of points) {
    const el = pick(x, y).find((e) => TAGS.has(e.tagName))
    const t = el ? label(el) : ''
    if (t && !texts.includes(t)) texts.push(t)
  }
  const section = pick(cx, cy).find(
    (e) => e.tagName === 'SECTION' || e.tagName === 'HEADER' || e.tagName === 'FOOTER',
  )
  // innerText respeta los <br> del título ("Puertas<br>de diseño" → "Puertas de diseño"); textContent los pega.
  const h = section?.querySelector             ('h1, h2')
  const heading = (h?.innerText ?? h?.textContent)?.trim().replace(/\s+/g, ' ').slice(0, 80)
  return [
    {
      label: 'Zona marcada',
      value: `x ${Math.round(rect.x + scroll.x)}, y ${Math.round(rect.y + scroll.y)} · ${Math.round(rect.w)}×${Math.round(rect.h)} px (desde arriba de la página)`,
    },
    { label: 'Pantalla', value: `${view.w}×${view.h} px${view.w < 768 ? ' (celular)' : ''}` },
    ...(heading ? [{ label: 'Sección', value: heading }] : []),
    { label: 'Qué hay en la zona', value: texts.slice(0, 4).join(' | ') || '(sin texto: fondo o imagen)' },
  ]
}

function label(el         )         {
  if (el.tagName === 'IMG') return `Imagen: ${(el                    ).alt || '(sin alt)'}`
  const t = (el.textContent ?? '').trim().replace(/\s+/g, ' ')
  return t ? `${el.tagName.toLowerCase()}: "${t.slice(0, 90)}${t.length > 90 ? '…' : ''}"` : ''
}

// Parte la revisión en envíos que entren en mailing-api: hasta 20 comentarios y ~800 KB por pedido (el body admite 1 MB).
                                                                 

function chunkItems(items              , maxItems = 20, maxBytes = 800_000)                 {
  const chunks                 = []
  let current               = []
  let size = 0
  for (const it of items) {
    const s = JSON.stringify(it).length
    if (current.length && (current.length >= maxItems || size + s > maxBytes)) {
      chunks.push(current)
      current = []
      size = 0
    }
    current.push(it)
    size += s
  }
  if (current.length) chunks.push(current)
  return chunks
}

    
  const $ =                        (id        ) => document.getElementById(id)     
  const root = $('rv')
  const start = $                   ('rv-start')
  const bar = $('rv-bar')
  const layer = $('rv-layer')
  const box = $('rv-box')
  const form = $                 ('rv-form')
  const sendForm = $                 ('rv-send-form')
  const barStatus = $('rv-bar-status')
  const nameInput = sendForm.elements.namedItem('name')                    
  const textInput = form.elements.namedItem('text')                       
  root.hidden = false

  // ---------- estado (guardado en el navegador para sobrevivir a la navegación entre páginas) ----------
  const KEY = 'pau-rv-session'
                                                         
  let session          = { active: false, items: [] }
  let memoryOnly = false
  try {
    session = JSON.parse(localStorage.getItem(KEY) ?? 'null') ?? session
    nameInput.value = localStorage.getItem('pau-rv-name') ?? ''
  } catch {}
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(session))
      memoryOnly = false
    } catch {
      memoryOnly = true // sin espacio: la revisión vive solo en esta pestaña hasta enviarla
    }
  }

  // ---------- "ocupado": bloquea todos los botones y muestra el loader (evita envíos repetidos) ----------
  let busy = false
  const say = (el         , msg        , spinning = false) => {
    el.innerHTML = ''
    if (spinning) el.append(Object.assign(document.createElement('span'), { className: 'rv-spin' }))
    if (msg) el.append(msg)
  }
  const setBusy = (on         ) => {
    busy = on
    root.querySelectorAll('button').forEach((b) => (b.disabled = on))
  }

  const render = () => {
    const n = session.items.length
    start.hidden = session.active
    bar.hidden = !session.active || !form.hidden || !sendForm.hidden || !layer.hidden
    $('rv-n').textContent = String(n)
    $('rv-n-label').textContent = n === 1 ? 'marca' : 'marcas'
    $                   ('rv-send').disabled = $                   ('rv-undo').disabled = busy || n === 0
    if (memoryOnly && !busy)
      say(barStatus, 'Ojo: no se pudo guardar en el navegador. Enviá antes de cambiar de página.')
  }

  // ---------- marcar zona ----------
  let from                                  = null
  let rect = { x: 0, y: 0, w: 0, h: 0 }

  const vote = () => (form.elements.namedItem('vote')                 ).value
  // "Esto no" pide decir qué cambiar; "Me gusta" puede ir sin comentario.
  const needText = () => {
    textInput.required = vote() === 'no'
    $('rv-text-label').textContent = vote() === 'no' ? '¿Qué cambiarías?' : 'Comentario (opcional)'
  }
  form.addEventListener('change', needText)
  $('rv-exit').addEventListener('click', () => closeMarking())
  $('rv-exit').addEventListener('pointerdown', (e) => e.stopPropagation())
  $('rv-undo').addEventListener('click', () => {
    session.items.pop()
    save()
    say(barStatus, 'Se borró la última marca.')
    render()
  })
  const total = (items              ) => {
    const no = items.filter((i) => i.label.startsWith('[ESTO NO]')).length
    return `${items.length - no} me gusta, ${no} esto no`
  }
  $('rv-copy').addEventListener('click', async () => {
    const t = ['Revisión de la web: ' + total(session.items), ...session.items.map((i) => i.label + '\n' + i.text)].join('\n\n')
    const st = sendForm.querySelector('.rv-status') 
    try {
      await navigator.clipboard.writeText(t)
      say(st, 'Copiada. Pegala en WhatsApp (va sin las fotos).')
    } catch {
      say(st, 'No se pudo copiar.')
    }
  })

  const closeMarking = () => {
    layer.style.pointerEvents = ''
    layer.hidden = true
    box.hidden = true
    form.hidden = true
    form.reset()
    needText()
    say(form.querySelector('.rv-status') , '')
    from = null
    render()
  }

  start.addEventListener('click', () => {
    session = { active: true, items: [] }
    save()
    render()
  })
  $('rv-mark').addEventListener('click', () => {
    say(barStatus, '')
    layer.hidden = false
    render()
  })
  $('rv-discard').addEventListener('click', async () => {
    const n = session.items.length
    if (
      n &&
      !(await modal({
        icon: '!',
        title: '¿Descartar la revisión?',
        text: `Se borran ${n} ${n === 1 ? 'marca' : 'marcas'} sin enviar.`,
        ok: 'Descartar',
        cancel: 'Seguir revisando',
      }))
    )
      return
    session = { active: false, items: [] }
    save()
    say(barStatus, '')
    render()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || busy) return
    if (!sendForm.hidden) sendForm.hidden = true
    closeMarking()
  })
  form.querySelector('[data-cancel]') .addEventListener('click', closeMarking)

  layer.addEventListener('pointerdown', (e) => {
    from = { x: e.clientX, y: e.clientY }
    rect = { x: from.x, y: from.y, w: 0, h: 0 }
    layer.setPointerCapture(e.pointerId)
    box.hidden = false
    Object.assign(box.style, { left: `${from.x}px`, top: `${from.y}px`, width: '0px', height: '0px' })
  })
  layer.addEventListener('pointermove', (e) => {
    if (!from) return
    rect = {
      x: Math.min(from.x, e.clientX),
      y: Math.min(from.y, e.clientY),
      w: Math.abs(e.clientX - from.x),
      h: Math.abs(e.clientY - from.y),
    }
    Object.assign(box.style, {
      left: `${rect.x}px`,
      top: `${rect.y}px`,
      width: `${rect.w}px`,
      height: `${rect.h}px`,
    })
  })
  layer.addEventListener('pointerup', (e) => {
    if (!from) return
    // Un clic sin arrastrar marca un punto: zona chica alrededor.
    if (rect.w < 8 || rect.h < 8) rect = { x: e.clientX - 20, y: e.clientY - 20, w: 40, h: 40 }
    from = null
    layer.style.pointerEvents = 'none' // deja leer los elementos de abajo y escribir en el form
    form.hidden = false
    const top = rect.y + rect.h + 12
    form.style.left = `${Math.max(16, Math.min(rect.x, innerWidth - form.offsetWidth - 16))}px`
    form.style.top = `${top + form.offsetHeight > innerHeight ? Math.max(16, rect.y - form.offsetHeight - 12) : top}px`
    form.querySelector                  ('input[name=vote]') .focus()
  })

  // ---------- captura de la zona ----------
  // La librería se carga recién acá: el resto del sitio no la baja nunca. Solo se dibujan las fotos que caen en la
  // zona (las demás van como pixel vacío, sin mover el layout). Si algo falla, el comentario se guarda sin foto.
  const assetPath = (u        ) => {
    try {
      return new URL(u, location.href).pathname
    } catch {
      return u
    }
  }
  async function capture(r             )                         {
    try {
      const { domToCanvas } = await import('./modern-screenshot.js')
      const M = 24
      const zx = Math.max(0, r.x - M)
      const zy = Math.max(0, r.y - M)
      const zw = Math.min(innerWidth - zx, r.w + 2 * M)
      const zh = Math.min(innerHeight - zy, r.h + 2 * M)
      const doc = document.documentElement
      const inZone = new Set(
        [...document.images]
          .filter((img) => {
            const b = img.getBoundingClientRect()
            return b.right > zx && b.left < zx + zw && b.bottom > zy && b.top < zy + zh
          })
          .map((img) => assetPath(img.currentSrc || img.src)),
      )
      const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='
      const page = await domToCanvas(doc, {
        scale: 1,
        backgroundColor: '#FFFFFF',
        width: doc.scrollWidth,
        height: doc.scrollHeight,
        filter: (n) => n !== root,
        // La misma foto llega con distintos tamaños (srcset): se compara por la ruta del asset, sin la query.
        fetchFn: async (url) =>
          /^https?:/.test(url) && !inZone.has(assetPath(url)) && !/\.woff2/.test(url) ? BLANK : false,
        timeout: 3000,
      })
      // Más chica que una captura suelta: entran varias por mail (el body de la API admite 1 MB).
      const k = Math.min(1, 900 / zw)
      const out = document.createElement('canvas')
      out.width = Math.round(zw * k)
      out.height = Math.round(zh * k)
      out.getContext('2d') .drawImage(page, zx + scrollX, zy + scrollY, zw, zh, 0, 0, out.width, out.height)
      for (const q of [0.72, 0.55, 0.4]) {
        const url = out.toDataURL('image/jpeg', q)
        if (url.length < 250_000) return url
      }
      return null
    } catch {
      return null
    }
  }

  // ---------- guardar un comentario ----------
  form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (busy) return
    const status = form.querySelector('.rv-status') 
    const zone = describeZone(rect, { x: scrollX, y: scrollY }, { w: innerWidth, h: innerHeight }, (x, y) =>
      document.elementsFromPoint(x, y).filter((el) => !root.contains(el)),
    )
    setBusy(true)
    say(status, 'Guardando la captura de la zona…', true)
    const image = await capture(rect)
    const section = zone.find((z) => z.label === 'Sección')?.value
    session.items.push({
      label: `${vote() === 'no' ? '[ESTO NO]' : '[ME GUSTA]'} ${document.title}${section ? ` · ${section}` : ''}`.slice(0, 150),
      text: [textInput.value.trim() || 'Sin comentario', `Página: ${location.pathname}`, '', ...zone.map((z) => `${z.label}: ${z.value}`)]
        .join('\n')
        .slice(0, 2000),
      ...(image && { image }),
    })
    save()
    setBusy(false)
    closeMarking()
    say(barStatus, `Marca ${session.items.length} guardada${image ? '' : ' (sin foto)'}.`)
    render()
  })

  // ---------- enviar la revisión ----------
  $('rv-send').addEventListener('click', () => {
    const n = session.items.length
    $('rv-send-n').textContent = `${n} ${n === 1 ? 'marca' : 'marcas'}`
    sendForm.hidden = false
    say(sendForm.querySelector('.rv-status') , '')
    render()
    nameInput.focus()
  })
  sendForm.querySelector('[data-cancel]') .addEventListener('click', () => {
    sendForm.hidden = true
    render()
  })
  sendForm.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (busy || !session.items.length) return
    const status = sendForm.querySelector('.rv-status') 
    const name = nameInput.value.trim()
    try {
      localStorage.setItem('pau-rv-name', name)
    } catch {}
    const chunks = chunkItems(session.items)
    setBusy(true)
    try {
      for (const [i, chunk] of chunks.entries()) {
        say(
          status,
          chunks.length > 1 ? `Enviando parte ${i + 1} de ${chunks.length}…` : 'Enviando la revisión…',
          true,
        )
        const part = chunks.length > 1 ? ` (parte ${i + 1}/${chunks.length})` : ''
        const res = await fetch(`${root.dataset.api}/mail/form`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            site: 'pauladallochio',
            subject: `Revisión de la web: ${total(chunk)}${part}`,
            name,
            fields: [
              {
                label: 'Pantalla',
                value: `${innerWidth}×${innerHeight} px${innerWidth < 768 ? ' (celular)' : ''}`,
              },
              { label: 'Navegador', value: navigator.userAgent.slice(0, 200) },
            ],
            items: chunk,
          }),
          signal: AbortSignal.timeout(30000),
        })
        if (!res.ok) throw new Error(String(res.status))
        // Lo enviado sale de la revisión: si falla una parte, reintentar no repite lo que ya llegó.
        session.items = session.items.slice(chunk.length)
        save()
      }
      session = { active: false, items: [] }
      save()
      setBusy(false)
      sendForm.hidden = true
      render()
      say(barStatus, '')
      await modal({
        icon: '✓',
        title: '¡Revisión enviada!',
        text: 'Gracias. Agustín va a recibir tus marcas por mail.',
        ok: 'Listo',
      })
    } catch {
      setBusy(false)
      say(status, 'No se pudo enviar. Tus marcas siguen guardadas: probá de nuevo o copialas.')
      $('rv-copy').hidden = false
      render()
    }
  })

  // Modal propio (<dialog>): con `cancel` es una confirmación y devuelve true si se acepta; sin él, un aviso.
  function modal(o                                                                            ) {
    const d = $                   ('rv-dialog')
    $('rv-dialog-icon').textContent = o.icon
    $('rv-dialog-title').textContent = o.title
    $('rv-dialog-text').textContent = o.text
    $('rv-dialog-ok').querySelector('span') .textContent = o.ok
    const cancel = $('rv-dialog-cancel')
    cancel.hidden = !o.cancel
    cancel.querySelector('span') .textContent = o.cancel ?? ''
    d.returnValue = ''
    d.showModal()
    $('rv-dialog-ok').focus()
    return new Promise         ((resolve) =>
      d.addEventListener('close', () => resolve(d.returnValue === 'ok'), { once: true }),
    )
  }

  render()
