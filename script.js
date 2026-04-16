
    // ─── Register GSAP ScrollTrigger ───────────────────────────────────
    gsap.registerPlugin(ScrollTrigger);

    // ─── Nav scroll effect ─────────────────────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // ─── Mobile menu ───────────────────────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });

    // ─── Hero Entrance Animation ───────────────────────────────────────
    const heroTl = gsap.timeline({ delay: 0.2 });

    heroTl
      .from('#hero-tag', {
        opacity: 0, x: -30, duration: 0.8, ease: 'power3.out'
      })
      .from('.line-1', {
        opacity: 0, y: 60, duration: 1, ease: 'power3.out'
      }, '-=0.4')
      .from('.line-2', {
        opacity: 0, y: 60, duration: 1, ease: 'power3.out'
      }, '-=0.75')
      .from('.line-3', {
        opacity: 0, y: 60, duration: 1, ease: 'power3.out'
      }, '-=0.75')
      .from('#hero-role', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out'
      }, '-=0.5')
      .from('#hero-desc', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out'
      }, '-=0.5')
      .from('#hero-ctas', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out'
      }, '-=0.4')
      .from('.scroll-indicator', {
        opacity: 0, duration: 0.8, ease: 'power2.out'
      }, '-=0.2')
      .from('.blob', {
        opacity: 0, scale: 0.6, duration: 1.5, ease: 'power2.out', stagger: 0.2
      }, 0)
      .from('.hero-line', {
        scaleY: 0, duration: 1.2, ease: 'power3.out', transformOrigin: 'top'
      }, 0.3);

    // ─── Scroll Reveal: generic .reveal elements ───────────────────────
    gsap.utils.toArray('.reveal').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 45 },
        {
          opacity: 1, y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // ─── Skill bars animate on scroll ─────────────────────────────────
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
      const targetWidth = bar.getAttribute('data-width') + '%';
      ScrollTrigger.create({
        trigger: bar,
        start: 'top 85%',
        onEnter: () => {
          gsap.to(bar, { width: targetWidth, duration: 1.3, ease: 'power3.out' });
        }
      });
    });

    // ─── Project cards stagger ─────────────────────────────────────────
    gsap.from('.project-card', {
      opacity: 0,
      y: 60,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.projects-grid',
        start: 'top 80%'
      }
    });

    // ─── Skills section number counter ────────────────────────────────
    // Animate stat numbers
    document.querySelectorAll('.stat-number').forEach(el => {
      const text = el.textContent.trim();
      const num  = parseFloat(text);
      const suffix = text.replace(/[\d.]/g, '');
      if (!isNaN(num)) {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          onEnter: () => {
            gsap.from({ val: 0 }, {
              val: num,
              duration: 1.5,
              ease: 'power2.out',
              onUpdate: function() {
                el.textContent = (num % 1 !== 0
                  ? this.targets()[0].val.toFixed(2)
                  : Math.floor(this.targets()[0].val)) + suffix;
              }
            });
          }
        });
      }
    });

    // ─── Achievement cards hover parallax ─────────────────────────────
    document.querySelectorAll('.ach-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        gsap.to(card, { rotateY: x * 4, duration: 0.4, ease: 'power2.out' });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotateY: 0, duration: 0.6, ease: 'power3.out' });
      });
    });

    // ─── Form submit handler ───────────────────────────────────────────
    function handleFormSubmit() {
      const name    = document.getElementById('name').value.trim();
      const email   = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const msg     = document.getElementById('formMsg');

      if (!name || !email || !message) {
        msg.style.display = 'block';
        msg.style.color = '#E05050';
        msg.textContent  = 'Please fill in your name, email, and message.';
        return;
      }

      // Simulate submission
      const btn = document.getElementById('sendBtn');
      btn.textContent = 'Sending…';
      setTimeout(() => {
        msg.style.display = 'block';
        msg.style.color = 'var(--rose)';
        msg.textContent = '✓ Message sent! I\'ll get back to you soon.';
        btn.innerHTML = 'Sent ✓';
        btn.style.background = '#5A8A3C';
        document.getElementById('name').value = '';
        document.getElementById('email').value = '';
        document.getElementById('subject').value = '';
        document.getElementById('message').value = '';
      }, 1000);
    }

    // ─── Smooth parallax on hero blobs ────────────────────────────────
    document.addEventListener('mousemove', e => {
      const xPct = (e.clientX / window.innerWidth - 0.5) * 30;
      const yPct = (e.clientY / window.innerHeight - 0.5) * 20;
      gsap.to('.blob-1', { x: xPct, y: yPct, duration: 1.5, ease: 'power2.out' });
      gsap.to('.blob-2', { x: -xPct * 0.5, y: -yPct * 0.5, duration: 2, ease: 'power2.out' });
    });
  