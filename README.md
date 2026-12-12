# MD. Ali Azher - Portfolio

## Run locally
Unzip, then double-click `index.html`. Or run `python -m http.server` in this folder and open http://localhost:8000
Internet is needed for fonts and icons.

## Edit personal information
Open the matching .html file in VS Code and change the text. The menu and footer are repeated in all 7 pages, so use "Replace in Files" (Ctrl+Shift+H). Colors are at the top of css/style.css.

## Images (put in images/ with exactly these names)
Already added: profile.jpg, cert-*.jpg
To add: university.jpg, college.jpg, school.jpg, mikrotik-certificate.jpg,
student-management.png, dsa.png, dbms.png, compiler.png, dld.png, circuits.png
(networking-project.png: for a future networking project.)

## Add a certificate
Copy one <article class="card">...</article> block in certificates.html, then change image, title and date.
For MikroTik, also replace "add date here".

## Add a GitHub link
In projects.html set data-github="https://github.com/your-name/repo" on that project's button.

## Add a networking project
Copy a project card and set data-cat="networking".

## Update the CV
Replace assets/Ali_Azher_CV.pdf, keeping the same name.

## GitHub Pages
1. Create a public repository. 2. Upload the CONTENTS of this folder (index.html at the top).
3. Settings > Pages > Deploy from a branch > main / root > Save.

## Netlify
Go to app.netlify.com/drop and drag this folder onto the page.

## Privacy
Your CV shows your phone number. Do not upload SSC/HSC transcripts: they show date of birth, roll, registration and parents' names.
