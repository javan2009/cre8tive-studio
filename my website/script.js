

document.addEventListener('DOMContentLoaded', () => {


  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => preloader.classList.add('hidden'), 1700);
    });
  }


  if (window.innerWidth > 768) {
    const dot  = document.createElement('div');
    const ring = document.createElement('div');
    dot.className  = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left  = mouseX + 'px';
      dot.style.top   = mouseY + 'px';
    });

  
    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    
    document.querySelectorAll('a, button, .btn-primary-custom, .btn-outline-custom, .service-card, .preview-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width  = '50px';
        ring.style.height = '50px';
        ring.style.borderColor = 'rgba(231,76,60,0.8)';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width  = '30px';
        ring.style.height = '30px';
        ring.style.borderColor = 'rgba(231,76,60,0.5)';
      });
    });
  }


  const navbar = document.querySelector('.navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();


  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });


  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(el => revealObserver.observe(el));
  }


  const typedEl = document.getElementById('typed-text');
  if (typedEl) {
    const words = ['Brand', 'Vision', 'Identity', 'Story'];
    let wordIndex = 0;
    let charIndex  = 0;
    let isDeleting  = false;

    function type() {
      const current = words[wordIndex];
      if (!isDeleting) {
        typedEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(type, 1800);
          return;
        }
      } else {
        typedEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex  = (wordIndex + 1) % words.length;
        }
      }
      setTimeout(type, isDeleting ? 60 : 100);
    }
    setTimeout(type, 1000);
  }


  const counters = document.querySelectorAll('.count-up');

  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el     = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const suffix = el.dataset.suffix || '';
          let current  = 0;
          const step   = Math.ceil(target / 60);

          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(interval);
            }
            el.textContent = current + suffix;
          }, 25);

          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));
  }

 
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    const nameInput    = document.getElementById('name');
    const emailInput   = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const successBanner = document.getElementById('formSuccess');


    function showError(input, msgId, message) {
      input.classList.add('error');
      input.classList.remove('success');
      const msg = document.getElementById(msgId);
      if (msg) { msg.textContent = message; msg.classList.add('show'); }
    }
    function showSuccess(input, msgId) {
      input.classList.remove('error');
      input.classList.add('success');
      const msg = document.getElementById(msgId);
      if (msg) msg.classList.remove('show');
    }
    function clearState(input, msgId) {
      input.classList.remove('error', 'success');
      const msg = document.getElementById(msgId);
      if (msg) msg.classList.remove('show');
    }


    function validateName() {
      const val = nameInput.value.trim();
      if (val === '') {
        showError(nameInput, 'nameError', 'Full name is required.'); return false;
      }
      if (val.length < 2) {
        showError(nameInput, 'nameError', 'Name must be at least 2 characters.'); return false;
      }
      showSuccess(nameInput, 'nameError'); return true;
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (val === '') {
        showError(emailInput, 'emailError', 'Email address is required.'); return false;
      }
      if (!regex.test(val)) {
        showError(emailInput, 'emailError', 'Please enter a valid email address.'); return false;
      }
      showSuccess(emailInput, 'emailError'); return true;
    }

    function validateMessage() {
      const val = messageInput.value.trim();
      if (val === '') {
        showError(messageInput, 'messageError', 'Message is required.'); return false;
      }
      if (val.length < 20) {
        showError(messageInput, 'messageError', `Message too short — ${20 - val.length} more characters needed.`); return false;
      }
      showSuccess(messageInput, 'messageError'); return true;
    }


    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim()) validateName(); else clearState(nameInput, 'nameError');
    });
    emailInput.addEventListener('input', () => {
      if (emailInput.value.trim()) validateEmail(); else clearState(emailInput, 'emailError');
    });
    messageInput.addEventListener('input', () => {
      if (messageInput.value.trim()) validateMessage(); else clearState(messageInput, 'messageError');
    });


    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent default page reload

      const isNameValid    = validateName();
      const isEmailValid   = validateEmail();
      const isMessageValid = validateMessage();

      if (isNameValid && isEmailValid && isMessageValid) {
       
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending…';

        setTimeout(() => {
        
          successBanner.classList.add('show');
          contactForm.reset();
          
          [nameInput, emailInput, messageInput].forEach(el => el.classList.remove('success'));
          if (subjectInput) subjectInput.classList.remove('success');
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fas fa-paper-plane me-2"></i>Send Message';
         
          successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
          
          setTimeout(() => successBanner.classList.remove('show'), 6000);
        }, 1800);
      } else {
        
        const firstError = contactForm.querySelector('.form-control-custom.error');
        if (firstError) {
          firstError.style.animation = 'shake 0.4s ease';
          firstError.addEventListener('animationend', () => firstError.style.animation = '', { once: true });
          firstError.focus();
        }
      }
    });
  }

 
  const backBtn = document.getElementById('back-to-top');
  if (backBtn) {
    window.addEventListener('scroll', () => {
      backBtn.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });
    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  
  document.querySelectorAll('.service-card, .preview-card, .value-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.zIndex = '10';
    });
    card.addEventListener('mouseleave', function() {
      this.style.zIndex = '';
    });
  });

  
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  if (portfolioItems.length) {
    const portObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 80);
          portObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    portfolioItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      portObserver.observe(item);
    });
  }

});


const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-8px); }
    40%       { transform: translateX(8px); }
    60%       { transform: translateX(-5px); }
    80%       { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);
