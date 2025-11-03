diff --git a/README.md b/README.md
index 30cf9270df630eaeac0fc5740a6bad7aac7950a0..1d3e2b70691ed38b4307d07464444bf506c76243 100644
--- a/README.md
+++ b/README.md
@@ -1,2 +1,44 @@
-# My-Portfolio
-A personal portfolio website showcasing my projects, skills, and experience.
+# Minimal Galaxy Portfolio (Student Edition)
+
+A beginner-friendly, four-page portfolio for **Momin Munna**, styled with a calm "minimal galaxy" theme. The layout and
+content are intentionally simple, highly commented, and ready for students to customise as their skills grow.
+
+## Pages
+
+- `index.html` – Home page with hero introduction and learning highlights.
+- `projects.html` – Project cards that load from `assets/data/projects.json` so updates are quick.
+- `qualifications.html` – Education timeline and "Skills I’m Learning" badges.
+- `contact.html` – Accessible contact form with client-side validation and a mailto fallback button.
+
+All pages share the same sticky navigation, footer, and background starfield for a consistent experience.
+
+## Features
+
+- **Student tone** – Content reflects a Level 3 BTEC IT learner aiming for Software Engineering at university.
+- **Accessible navigation** – Skip link, keyboard-friendly focus states, and clear ARIA labels.
+- **Responsive design** – Mobile-first layout with subtle hover animations and smooth scroll interactions.
+- **JSON-powered projects** – Edit a single file to add or adjust project cards.
+- **Helpful TODOs** – Comments throughout the markup explain where to personalise copy and links.
+
+## Customising the Site
+
+1. Update the `TODO` comments inside each HTML file with your own details (tagline, bio, study years, links, etc.).
+2. Edit `assets/data/projects.json` to describe your actual work. Replace placeholder images inside
+   `assets/img/placeholders/` if you have screenshots.
+3. Adjust colours, spacing, or fonts by editing `assets/css/styles.css`.
+4. Personalise the form mail address inside `assets/js/main.js` (look for `TODO@example.com`).
+
+## Running the Site Locally
+
+Because the projects page fetches a JSON file, use a lightweight local server while testing:
+
+```bash
+python -m http.server
+```
+
+Then open <http://localhost:8000> and navigate through the pages. For quick previews that do not require the JSON data,
+you can also open each HTML file directly in your browser.
+
+## License
+
+This project remains under the MIT License. Feel free to fork it and continue learning!
