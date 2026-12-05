// Add real client quotes here to show the Testimonials section, e.g.
// { text: 'A quote from a client.', name: 'Client Name, Sunny Isles Beach' }
const TESTIMONIALS = []

// Photos: set as backgrounds only if the file exists, so a missing file never shows a broken icon.
document.querySelectorAll('.img[data-src]').forEach((el) => {
  const src = el.dataset.src
  const probe = new Image()
  probe.onload = () => { el.style.backgroundImage = `url("${src}")`; el.dataset.photo = src }
  // Portfolio tiles without a photo yet stay out of the grid instead of showing an empty box.
  probe.onerror = () => { const tile = el.closest('.tile'); if (tile) tile.hidden = true
    // No portrait yet: About becomes a single centered column.
    if (el.classList.contains('about-img')) { el.hidden = true; el.closest('.about-grid').classList.add('no-photo') } }
  probe.src = src
})

// Nav: solid after scroll, mobile menu
const nav = document.getElementById('nav')
const burger = document.getElementById('burger')
const menu = document.getElementById('menu')
const onScroll = () => nav.classList.toggle('solid', window.scrollY > 60)
onScroll(); addEventListener('scroll', onScroll, { passive: true })
const setMenu = (open) => {
  menu.classList.toggle('open', open)
  burger.setAttribute('aria-expanded', open)
  document.body.classList.toggle('menu-open', open)
  document.body.style.overflow = open ? 'hidden' : ''
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')))
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)))

// Slow fade-ins
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
  : null
document.querySelectorAll('.fade').forEach((el) => io ? io.observe(el) : el.classList.add('in'))

// Testimonials (only with real quotes)
if (TESTIMONIALS.length) {
  const box = document.getElementById('quotes')
  TESTIMONIALS.forEach((t) => {
    const q = document.createElement('blockquote'); q.className = 'quote'
    const p = document.createElement('p'); p.textContent = `“${t.text}”`
    const c = document.createElement('cite'); c.textContent = t.name
    q.append(p, c); box.append(q)
  })
  document.getElementById('testimonials').hidden = false
  document.getElementById('navTestimonials').hidden = false
}

// Lightbox for portfolio photos
const lb = document.getElementById('lightbox')
const lbImg = lb.querySelector('img')
document.querySelectorAll('.tile').forEach((t) => t.addEventListener('click', () => {
  const src = t.querySelector('.img').dataset.photo
  if (!src) return
  lbImg.src = src; lbImg.alt = t.querySelector('.img').getAttribute('aria-label') || ''
  lb.hidden = false
}))
lb.addEventListener('click', () => { lb.hidden = true })
addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.hidden = true })

// Contact form: opens the visitor's email app with the message ready (no server needed)
document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault()
  const f = e.target
  const bad = [...f.querySelectorAll('[required]')].filter((i) => !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)))
  f.querySelectorAll('.err').forEach((i) => i.classList.remove('err'))
  bad.forEach((i) => i.classList.add('err'))
  if (bad.length) { document.getElementById('formNote').textContent = 'Please complete the highlighted fields.'; bad[0].focus(); return }
  const v = (n) => f.elements[n].value.trim()
  const body = `Name: ${v('name')}\nEmail: ${v('email')}\nPhone: ${v('phone')}\nProject: ${v('type')}\n\n${v('message')}`
  location.href = `mailto:Nerouchvaleriya11@gmail.com?subject=${encodeURIComponent('Inquiry from ' + v('name'))}&body=${encodeURIComponent(body)}`
  document.getElementById('formNote').textContent = 'Thank you. Your email app should open with your message ready to send.'
})
document.getElementById('yr').textContent = new Date().getFullYear()
