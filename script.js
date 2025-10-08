document.addEventListener('DOMContentLoaded', () => {

  /* ========= 1. Update footer year ========= */
  document.querySelectorAll('#year, #current-year, .year')
    .forEach(el => el.textContent = new Date().getFullYear());

  /* ========= 2. Smooth scroll ========= */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ========= 3. Back to top ========= */
  let backBtn = document.querySelector('#back-to-top');
  if (!backBtn) {
    backBtn = document.createElement('button');
    backBtn.id = 'back-to-top';
    backBtn.textContent = '↑';
    Object.assign(backBtn.style, {
      position: 'fixed',
      right: '20px',
      bottom: '20px',
      display: 'none',
      padding: '8px 12px',
      borderRadius: '6px',
      border: 'none',
      background: '#333',
      color: '#fff',
      cursor: 'pointer',
      zIndex: '1000',
      fontSize: '1.2rem'
    });
    document.body.appendChild(backBtn);
  }

  window.addEventListener('scroll', () => {
    backBtn.style.display = window.scrollY > 400 ? 'block' : 'none';
  });

  backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ========= 4. Project hover ========= */
  document.querySelectorAll('.project, .project-card, .portfolio-item').forEach(proj => {
    proj.addEventListener('mouseenter', () => {
      proj.style.transform = 'scale(1.03)';
      proj.style.transition = 'transform 0.3s, box-shadow 0.3s';
      proj.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    });
    proj.addEventListener('mouseleave', () => {
      proj.style.transform = 'scale(1)';
      proj.style.boxShadow = '';
    });
  });

  /* ========= 5. Contact form validation ========= */
  const form = document.querySelector('form, #contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      const name = form.querySelector('input[name="name"], #name');
      const email = form.querySelector('input[name="email"], #email');
      const message = form.querySelector('textarea[name="message"], #message, textarea');

      let valid = true;
      let errors = '';

      if (name && name.value.trim() === '') { valid = false; errors += 'Name is required.\n'; }
      if (email && !/^\S+@\S+\.\S+$/.test(email.value.trim())) { valid = false; errors += 'Enter a valid email.\n'; }
      if (message && message.value.trim().length < 5) { valid = false; errors += 'Message must be at least 5 characters.\n'; }

      if (!valid) { e.preventDefault(); alert(errors); }
      else alert('Thank you! Your message has been sent successfully.');
    });
  }

  /* ========= 6. Greeting ========= */
  const header = document.querySelector('header, .header, nav');
  if (header && !document.querySelector('#greeting-msg')) {
    const greet = document.createElement('div');
    greet.id = 'greeting-msg';
    greet.style.fontSize = '0.9rem';
    greet.style.textAlign = 'center';
    greet.style.margin = '6px 0';
    const hours = new Date().getHours();
    greet.textContent = hours < 12 ? 'Good morning!' : hours < 18 ? 'Good afternoon!' : 'Good evening!';
    header.insertAdjacentElement('afterend', greet);
  }

  /* ========= 7. Dark / Light Theme ========= */
  (function() {
    let themeBtn = document.querySelector('#theme-toggle');
    if (!themeBtn) {
      themeBtn = document.createElement('button');
      themeBtn.id = 'theme-toggle';
      themeBtn.textContent = '🌙';
      Object.assign(themeBtn.style, {
        position: 'fixed', top: '20px', right: '20px',
        border: 'none', borderRadius: '50%', fontSize: '1.2rem',
        padding: '8px 10px', cursor: 'pointer', zIndex: '1001',
        background: '#eee', color: '#222', boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
      });
      document.body.appendChild(themeBtn);
    }

    if (localStorage.getItem('theme') === 'dark') enableDarkMode();

    themeBtn.addEventListener('click', () => {
      document.body.classList.contains('dark-mode') ? disableDarkMode() : enableDarkMode();
      setTimeout(updateHomeTextColor, 50);
      setTimeout(updateProjectTextColor, 50);
    });

    function enableDarkMode() {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
      themeBtn.textContent = '🌞';
      themeBtn.style.background = '#222';
      themeBtn.style.color = '#fff';
      document.body.style.backgroundColor = '#121212';
      document.body.style.color = '#f5f5f5';
      document.querySelectorAll('header, nav, footer').forEach(el => el.style.backgroundColor = '#1e1e1e');
      document.querySelectorAll('input, textarea').forEach(el => {
        el.style.backgroundColor = '#2b2b2b';
        el.style.border = '1px solid #555';
        el.style.color = '#fff';
      });
      document.querySelectorAll('.project, .portfolio-item').forEach(card => {
        card.style.backgroundColor = '#1c1c1c';
        card.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
      });
      document.querySelectorAll('a').forEach(a => a.style.color = '#80cbc4');
      adjustThemeBtnResponsive();
    }

    function disableDarkMode() {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
      themeBtn.textContent = '🌙';
      themeBtn.style.background = '#eee';
      themeBtn.style.color = '#222';
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
      document.querySelectorAll('header, nav, footer').forEach(el => el.style.backgroundColor = '');
      document.querySelectorAll('input, textarea').forEach(el => {
        el.style.backgroundColor = '';
        el.style.border = '';
        el.style.color = '';
      });
      document.querySelectorAll('.project, .portfolio-item').forEach(card => {
        card.style.backgroundColor = '#e3f2fd';
        card.style.boxShadow = '0 3px 6px rgba(0,0,0,0.1)';
      });
      document.querySelectorAll('a').forEach(a => a.style.color = '');
      adjustThemeBtnResponsive();
    }

    function adjustThemeBtnResponsive() {
      if (window.innerWidth < 500) {
        themeBtn.style.top = '10px';
        themeBtn.style.right = '10px';
        themeBtn.style.fontSize = '1rem';
        themeBtn.style.padding = '6px 8px';
      } else {
        themeBtn.style.top = '20px';
        themeBtn.style.right = '20px';
        themeBtn.style.fontSize = '1.2rem';
        themeBtn.style.padding = '8px 10px';
      }
    }

    window.addEventListener('resize', adjustThemeBtnResponsive);
  })();

  /* ========= 8. Home Text Color ========= */
  function updateHomeTextColor() {
    const homeElements = document.querySelectorAll('.hero-text h1, .tagline, .home p');
    homeElements.forEach(el => {
      el.style.color = '#000000';
      el.style.fontFamily = 'Arial, Helvetica, sans-serif';
    });

    const heroH1 = document.querySelector('.hero-text h1');
    if(heroH1) {
      heroH1.innerHTML = heroH1.textContent.replace('Dawa Zam', '<span style="color:#4A90E2;">Dawa Zam</span>');
    }
  }
  updateHomeTextColor();
  window.addEventListener('resize', updateHomeTextColor);

  /* ========= 9. Project Text Color ========= */
  function updateProjectTextColor() {
    const projectTextElements = document.querySelectorAll('.project, .project p, .portfolio-item');
    projectTextElements.forEach(el => {
      el.style.color = '#000000';
      el.style.fontFamily = 'Arial, Helvetica, sans-serif';
    });
  }
  updateProjectTextColor();
  window.addEventListener('resize', updateProjectTextColor);

  /* ========= 10. Read More / Read Less ========= */
  function addReadMore(sectionSelector, limit = 120) {
    document.querySelectorAll(sectionSelector).forEach(el => {
      const text = el.textContent.trim();
      if (text.length > limit) {
        const shortText = text.slice(0, limit) + '...';
        const fullText = text;

        const span = document.createElement('span');
        span.textContent = shortText;

        const btn = document.createElement('button');
        btn.textContent = 'Read more';
        Object.assign(btn.style, {
          background: 'none', border: 'none', color: '#007BFF',
          cursor: 'pointer', fontSize: '0.9rem', marginLeft: '6px'
        });

        el.textContent = '';
        el.appendChild(span);
        el.appendChild(btn);

        btn.addEventListener('click', () => {
          if (btn.textContent === 'Read more') {
            span.textContent = fullText;
            btn.textContent = ' Read less';
          } else {
            span.textContent = shortText;
            btn.textContent = 'Read more';
          }
        });
      }
    });
  }

  addReadMore('#about p', 150);        // About Me
  addReadMore('#skills ul li', 50);     // Skills
  addReadMore('.project p', 120);       // Projects

  /* ========= 11. Style Project Cards ========= */
  document.querySelectorAll('.project, .portfolio-item').forEach(card => {
    card.style.backgroundColor = '#e3f2fd';
    card.style.borderRadius = '12px';
    card.style.padding = '20px';
    card.style.transition = 'transform 0.3s, box-shadow 0.3s, background-color 0.3s';
    card.style.boxShadow = '0 3px 6px rgba(0,0,0,0.1)';

    card.addEventListener('mouseenter', () => card.style.backgroundColor = '#bbdefb');
    card.addEventListener('mouseleave', () => card.style.backgroundColor = '#e3f2fd');
  });

});
