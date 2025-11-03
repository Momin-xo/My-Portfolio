diff --git a/assets/js/main.js b/assets/js/main.js
new file mode 100644
index 0000000000000000000000000000000000000000..a0bdf1a48951bbfe74871c179f6658225e1f7b3f
--- /dev/null
+++ b/assets/js/main.js
@@ -0,0 +1,176 @@
+// Minimal Galaxy Portfolio utilities
+// The code below stays intentionally small and well-commented for easy learning.
+
+const body = document.body;
+const menuToggle = document.querySelector('.menu-toggle');
+const primaryNav = document.getElementById('primary-nav');
+const navLinks = primaryNav ? primaryNav.querySelectorAll('a') : [];
+const backToTop = document.querySelector('.back-to-top');
+const starfield = document.querySelector('.starfield');
+
+// Highlight the active navigation link based on the current page.
+if (navLinks.length) {
+  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
+  navLinks.forEach((link) => {
+    const linkPath = link.getAttribute('href');
+    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
+      link.classList.add('active');
+    }
+    link.addEventListener('click', () => {
+      body.classList.remove('nav-open');
+      if (menuToggle) {
+        menuToggle.setAttribute('aria-expanded', 'false');
+      }
+    });
+  });
+}
+
+// Mobile navigation toggle behaviour.
+if (menuToggle) {
+  menuToggle.addEventListener('click', () => {
+    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
+    menuToggle.setAttribute('aria-expanded', String(!expanded));
+    body.classList.toggle('nav-open', !expanded);
+  });
+}
+
+// Update the footer year automatically.
+const yearEl = document.getElementById('year');
+if (yearEl) {
+  yearEl.textContent = new Date().getFullYear();
+}
+
+// Smooth scroll back to top button visibility.
+if (backToTop) {
+  backToTop.hidden = window.scrollY < 300;
+  window.addEventListener('scroll', () => {
+    backToTop.hidden = window.scrollY < 300;
+  });
+  backToTop.addEventListener('click', () => {
+    window.scrollTo({ top: 0, behavior: 'smooth' });
+  });
+}
+
+// Gentle parallax effect on the starfield background.
+if (starfield) {
+  window.addEventListener('scroll', () => {
+    const offset = window.scrollY * -0.02;
+    starfield.style.transform = `translateY(${offset}px)`;
+  });
+}
+
+// Load project cards from a JSON file so adding content later is easy.
+const projectsGrid = document.querySelector('[data-projects-grid]');
+if (projectsGrid) {
+  fetch('assets/data/projects.json')
+    .then((response) => {
+      if (!response.ok) throw new Error('Network response was not ok');
+      return response.json();
+    })
+    .then((projects) => {
+      if (!Array.isArray(projects) || projects.length === 0) {
+        projectsGrid.innerHTML = '<p class="loading-message">Projects will appear here soon. <!-- TODO: Add projects --></p>';
+        return;
+      }
+
+      const fragment = document.createDocumentFragment();
+
+      projects.forEach((project) => {
+        const card = document.createElement('article');
+        card.className = 'project-card';
+        card.innerHTML = `
+          <img src="${project.image}" alt="${project.title}" loading="lazy" />
+          <div class="project-card__body">
+            <h2 class="project-card__title">${project.title}</h2>
+            <p>${project.description}</p>
+            <ul class="project-card__tech">
+              ${(project.tech || []).map((tech) => `<li>${tech}</li>`).join('')}
+            </ul>
+            <div class="project-card__links">
+              ${project.live ? `<a href="${project.live}" target="_blank" rel="noreferrer">Live Demo</a>` : ''}
+              ${project.repo ? `<a href="${project.repo}" target="_blank" rel="noreferrer">View Code</a>` : ''}
+            </div>
+          </div>
+        `;
+        fragment.appendChild(card);
+      });
+
+      projectsGrid.innerHTML = '';
+      projectsGrid.appendChild(fragment);
+    })
+    .catch(() => {
+      projectsGrid.innerHTML =
+        '<p class="loading-message">Unable to load projects right now. <!-- TODO: Check file path or run a local server. --></p>';
+    });
+}
+
+// Simple client-side validation for the contact form.
+const contactForm = document.getElementById('contact-form');
+if (contactForm) {
+  const successBanner = document.querySelector('.form-success');
+  const fields = {
+    name: {
+      input: contactForm.querySelector('#name'),
+      error: contactForm.querySelector('#error-name'),
+      message: 'Please enter your name so I know who is saying hello. 😊',
+    },
+    email: {
+      input: contactForm.querySelector('#email'),
+      error: contactForm.querySelector('#error-email'),
+      message: 'Please add a valid email address so I can reply.',
+      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
+    },
+    message: {
+      input: contactForm.querySelector('#message'),
+      error: contactForm.querySelector('#error-message'),
+      message: 'Let me know what you’d like to chat about.',
+    },
+  };
+
+  const showError = (fieldKey) => {
+    const { input, error, message, pattern } = fields[fieldKey];
+    let valid = input.value.trim().length > 0;
+    if (valid && pattern) {
+      valid = pattern.test(input.value.trim());
+    }
+    if (!valid) {
+      error.textContent = message;
+      input.setAttribute('aria-invalid', 'true');
+    } else {
+      error.textContent = '';
+      input.removeAttribute('aria-invalid');
+    }
+    return valid;
+  };
+
+  Object.keys(fields).forEach((key) => {
+    fields[key].input.addEventListener('blur', () => showError(key));
+  });
+
+  contactForm.addEventListener('submit', (event) => {
+    event.preventDefault();
+    const allValid = Object.keys(fields)
+      .map((key) => showError(key))
+      .every(Boolean);
+
+    if (allValid) {
+      contactForm.reset();
+      if (successBanner) {
+        successBanner.hidden = false;
+      }
+    } else if (successBanner) {
+      successBanner.hidden = true;
+    }
+  });
+
+  const mailtoButton = document.querySelector('[data-mailto]');
+  if (mailtoButton) {
+    mailtoButton.addEventListener('click', () => {
+      const subject = encodeURIComponent('Hello from the portfolio site');
+      const body = encodeURIComponent(
+        'Hi Momin,%0D%0A%0D%0A<!-- TODO: Replace this text with your message. -->'
+      );
+      window.location.href = `mailto:TODO@example.com?subject=${subject}&body=${body}`;
+    });
+  }
+}
