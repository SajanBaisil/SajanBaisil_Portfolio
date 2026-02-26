/* ═══════════════════════════════════════════════════════════
   Sajan Baisil — Premium Portfolio v4 · GSAP + Lenis
   ═══════════════════════════════════════════════════════════ */
;(function () {
  'use strict'
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return

  gsap.registerPlugin(ScrollTrigger)

  /* ── Lenis ── */
  const lenis = new Lenis({ lerp: 0.08, smoothWheel: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)

  /* ── Year ── */
  const y = document.getElementById('year')
  if (y) y.textContent = new Date().getFullYear()

  /* ═══════ PROGRESS BAR ═══════ */
  const bar = document.getElementById('progressBar')
  if (bar) {
    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top', end: 'bottom bottom',
      onUpdate: s => { bar.style.width = (s.progress * 100) + '%' }
    })
  }

  /* ═══════ NAV ═══════ */
  const nav = document.getElementById('nav')
  ScrollTrigger.create({
    start: 'top -60',
    onUpdate: s => nav && nav.classList.toggle('scrolled', s.progress > 0),
  })

  /* Mobile menu */
  const burger = document.getElementById('navBurger')
  const mob = document.getElementById('mobMenu')
  if (burger && mob) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open')
      mob.classList.toggle('open')
      document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : ''
    })
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('open'); mob.classList.remove('open')
      document.body.style.overflow = ''
    }))
  }

  /* ═══════ HERO ═══════ */
  const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } })
  heroTl
    .to('.hero .anim-title', { y: 0, duration: 1, stagger: 0.1 }, .25)
    .to('.hero .hero-tag', { opacity: 1, y: 0, duration: .7 }, .15)
    .to('.hero .hero-desc', { opacity: 1, y: 0, duration: .7 }, .55)
    .to('.hero .hero-actions', { opacity: 1, y: 0, duration: .7 }, .65)
    .to('.hero .anim-img', { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out' }, .3)
    .to('.hero .anim-badge', { opacity: 1, y: 0, scale: 1, duration: .7, ease: 'back.out(2)' }, .8)

  /* Photo parallax */
  gsap.to('.hero-img', {
    y: -60, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  })
  gsap.to('.blob-1', { y: -100, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
  gsap.to('.blob-2', { y: -60, x: 30, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })

  /* ═══════ ABOUT ═══════ */
  /* Statement word-by-word color reveal */
  const statement = document.querySelector('.about-statement')
  if (statement) {
    splitWords(statement)
    const words = statement.querySelectorAll('.w-inner')
    gsap.fromTo(words,
      { color: 'rgba(136,134,160,0.3)' },
      {
        color: (i, el) => el.closest('em') ? '#e8b83d' : '#f0eef5',
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: { trigger: statement, start: 'top 78%', end: 'bottom 50%', scrub: true }
      }
    )
  }

  /* About cards stagger */
  gsap.utils.toArray('.about-card').forEach((card, i) => {
    gsap.from(card, {
      opacity: 0, y: 30, duration: .6, delay: i * .08, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none reverse' }
    })
  })

  /* ═══════ STATS ═══════ */
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target, 10)
    if (isNaN(target)) return
    gsap.from(el, {
      textContent: 0, duration: 1.8, ease: 'power1.inOut',
      snap: { textContent: 1 },
      scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' }
    })
  })

  /* ═══════ WORK ═══════ */
  /* Section title */
  const wTitle = document.querySelector('.work .section-title')
  if (wTitle) {
    gsap.from(wTitle, {
      opacity: 0, y: 30, duration: .7, ease: 'power3.out',
      scrollTrigger: { trigger: wTitle, start: 'top 85%', toggleActions: 'play none none reverse' }
    })
  }

  /* Project showcases */
  gsap.utils.toArray('.project').forEach(proj => {
    gsap.to(proj, {
      opacity: 1, y: 0, duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: proj, start: 'top 82%', toggleActions: 'play none none reverse' }
    })

    /* Phone 3D tilt on scroll */
    const phone = proj.querySelector('.project-phone')
    if (phone) {
      gsap.from(phone, {
        rotateY: 8, rotateX: -4, scale: .9, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: proj, start: 'top 82%', toggleActions: 'play none none reverse' }
      })
    }
  })

  /* ═══════ SKILLS ═══════ */
  gsap.utils.toArray('.skill-card').forEach((card, i) => {
    gsap.to(card, {
      opacity: 1, y: 0, duration: .6, delay: i * .06, ease: 'power3.out',
      scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none reverse' }
    })
  })

  /* ═══════ CONTACT ═══════ */
  const cTitle = document.querySelector('.contact-h2')
  if (cTitle) {
    gsap.to(cTitle.querySelectorAll('.line-inner'), {
      y: 0, duration: 1, stagger: .1, ease: 'power4.out',
      scrollTrigger: { trigger: cTitle, start: 'top 80%', toggleActions: 'play none none reverse' }
    })
  }
  const cDesc = document.querySelector('.contact-desc')
  if (cDesc) {
    gsap.from(cDesc, {
      opacity: 0, y: 20, duration: .7, ease: 'power3.out',
      scrollTrigger: { trigger: cDesc, start: 'top 85%', toggleActions: 'play none none reverse' }
    })
  }
  const cCards = document.querySelector('.contact-cards')
  if (cCards) {
    gsap.from(cCards, {
      opacity: 0, y: 20, duration: .7, ease: 'power3.out',
      scrollTrigger: { trigger: cCards, start: 'top 85%', toggleActions: 'play none none reverse' }
    })
  }

  /* ═══════ TEXT SPLITTER ═══════ */
  function splitWords (el) {
    const walk = (node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment()
        node.textContent.split(/(\s+)/).forEach(w => {
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return }
          if (!w) return
          const outer = document.createElement('span')
          outer.className = 'w-wrap'
          outer.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;margin-right:.18em'
          const inner = document.createElement('span')
          inner.className = 'w-inner'
          inner.style.display = 'inline-block'
          inner.textContent = w
          outer.appendChild(inner)
          frag.appendChild(outer)
        })
        return frag
      }
      if (node.nodeType === 1) {
        const clone = node.cloneNode(false)
        Array.from(node.childNodes).forEach(c => clone.appendChild(walk(c)))
        return clone
      }
      return node.cloneNode(true)
    }
    const temp = document.createElement('div')
    temp.innerHTML = el.innerHTML
    el.innerHTML = ''
    Array.from(temp.childNodes).forEach(c => el.appendChild(walk(c)))
  }

  /* ═══════ PHONE SHOWCASE — Premium fanned gallery ═══════ */
  document.querySelectorAll('[data-showcase]').forEach(showcase => {
    const phones = showcase.querySelectorAll('.showcase-phone')
    const dots = showcase.querySelectorAll('.showcase-dot')
    const prevBtn = showcase.querySelector('.showcase-prev')
    const nextBtn = showcase.querySelector('.showcase-next')
    if (!phones.length) return

    const total = phones.length
    let current = 0
    let interval

    const positions = ['far-left', 'left', 'center', 'right', 'far-right']

    function arrange () {
      phones.forEach(p => p.removeAttribute('data-position'))
      dots.forEach((d, i) => d.classList.toggle('active', i === current))

      // Map positions relative to current
      for (let offset = -2; offset <= 2; offset++) {
        const idx = ((current + offset) % total + total) % total
        const posName = positions[offset + 2]
        phones[idx].setAttribute('data-position', posName)
      }
    }

    function goTo (idx) {
      current = ((idx % total) + total) % total
      arrange()
    }

    function next () { goTo(current + 1) }
    function prev () { goTo(current - 1) }

    function startAuto () {
      clearInterval(interval)
      interval = setInterval(next, 3500)
    }

    // Arrow buttons
    if (prevBtn) prevBtn.addEventListener('click', () => { prev(); startAuto() })
    if (nextBtn) nextBtn.addEventListener('click', () => { next(); startAuto() })

    // Dot clicks
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        goTo(parseInt(dot.dataset.index, 10))
        startAuto()
      })
    })

    // Click on side phones to navigate
    phones.forEach(phone => {
      phone.addEventListener('click', () => {
        const pos = phone.getAttribute('data-position')
        if (pos === 'left' || pos === 'far-left') { prev(); startAuto() }
        else if (pos === 'right' || pos === 'far-right') { next(); startAuto() }
      })
    })

    // Swipe support
    let touchX = 0
    showcase.addEventListener('touchstart', e => { touchX = e.touches[0].clientX }, { passive: true })
    showcase.addEventListener('touchend', e => {
      const diff = touchX - e.changedTouches[0].clientX
      if (Math.abs(diff) > 40) {
        diff > 0 ? next() : prev()
        startAuto()
      }
    }, { passive: true })

    arrange()
    startAuto()
  })

})()
