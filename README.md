# Web Development Using AI - Lab Practicals & Documentation
**Student Name:** Shanvi  
**Roll Number:** 23BCON1740  
**Institution:** JECRC University  
**Program:** B.Tech Computer Science & Engineering (VII Semester)  
**Course Code:** AI-701 [0-0-2]

---

## Deploy the complete repository on Vercel

The root `vercel.json` configures **10 services**, covering all 15 practicals on one domain. The six frontend-only practicals (01–04, 11–12) are served by the `app` service. The other nine are independent Express services. Vercel service identifiers spell out the numbers (for example, `practical-five`), while directories and public paths retain digits (`practical-05`). All practicals are public by design; there are no backend-to-backend calls, so no service bindings or custom environment variables are needed for the existing demos.

### Run and test locally (Node.js 22)

```bash
npm ci
npm test
npm start
```

Open `http://localhost:3000/` for the complete dashboard. Individual Express practicals can still run with `npm ci` and `npm start` inside their directories on their original ports. Static practicals can still be opened directly. If editing a static practical, run `npm run sync:static` to refresh its deployed copy in `public/` before committing.

### Deploy with Vercel

1. Push the extracted repository contents to GitHub (the repository root must contain `vercel.json` and `package.json`).
2. Import the repository at https://vercel.com/new. Leave Root Directory set to the repository root (`.`); do not select an individual practical. Use Node.js 22.
3. Vercel Services must be available to your account/project. Do not override the individual service framework/build settings at the project level. The root config defines them.
4. Deploy a preview and open the dashboard and all 15 practicals. For CLI deployment, use the commands below.

```bash
npm install -g vercel@latest
vercel login
vercel link
vercel dev
vercel
# After checking the preview:
vercel --prod
```

For architecture, routes, validation scope and demo limitations, see `VERCEL_DEPLOYMENT.md`.

---

## 📄 Word Lab File
The complete formatted Word document is ready:
- **File Name:** [`Web_Development_Using_AI_Lab_File_Shanvi_Singh_23BCON1740.docx`](file:///home/shanvi/projects/practical/Web_Development_Using_AI_Lab_File_Shanvi_Singh_23BCON1740.docx)
- **Format:** Exactly matches the official JECRC sample file:
  - Official JECRC University logo & header
  - Student details prefilled: **Shanvi**, Roll No: **23BCON1740**, VII Semester
  - Lab file preparation guidelines & 3-column suggested format table
  - Complete list of all 15 experiments & Course Outcomes (CO1, CO2)
  - All 15 Experiments with official titles, high-resolution custom architecture diagrams, workflow stages, technologies used, AI tools used, main prompts used, and designated styled screenshot placeholder boxes ready for you to paste your running browser output!

---

## 🚀 Quick Execution Guide for All 15 Practicals

Each practical is isolated in its own separate directory. You can run them and take screenshots to paste into the Word document:

| Experiment # | Project Folder | Type | Port / File | How to Run |
|---|---|---|---|---|
| **Practical 01** | `practical-01` | Frontend | `index.html` | Open `practical-01/index.html` in your browser |
| **Practical 02** | `practical-02` | Frontend | `index.html` | Open `practical-02/index.html` in your browser |
| **Practical 03** | `practical-03` | Frontend | `index.html` | Open `practical-03/index.html` in your browser |
| **Practical 04** | `practical-04` | Frontend | `index.html` | Open `practical-04/index.html` in your browser |
| **Practical 05** | `practical-05` | Full Stack | Port `3005` | Run `node practical-05/server.js` → Open `http://localhost:3005` |
| **Practical 06** | `practical-06` | Full Stack | Port `3006` | Run `node practical-06/server.js` → Open `http://localhost:3006` |
| **Practical 07** | `practical-07` | REST API | Port `3007` | Run `node practical-07/server.js` → Open `http://localhost:3007` |
| **Practical 08** | `practical-08` | Full Stack | Port `3008` | Run `node practical-08/server.js` → Open `http://localhost:3008` |
| **Practical 09** | `practical-09` | Full Stack | Port `3009` | Run `node practical-09/server.js` → Open `http://localhost:3009` |
| **Practical 10** | `practical-10` | Full Stack | Port `3010` | Run `node practical-10/server.js` → Open `http://localhost:3010` |
| **Practical 11** | `practical-11` | Frontend | `index.html` | Open `practical-11/index.html` in your browser |
| **Practical 12** | `practical-12` | Frontend | `index.html` | Open `practical-12/index.html` in your browser |
| **Practical 13** | `practical-13` | Full Stack | Port `3013` | Run `node practical-13/server.js` → Open `http://localhost:3013` |
| **Practical 14** | `practical-14` | Full Stack | Port `3014` | Run `node practical-14/server.js` → Open `http://localhost:3014` |
| **Practical 15** | `practical-15` | Full Stack | Port `3015` | Run `node practical-15/server.js` → Open `http://localhost:3015` |

---

## 📸 Adding Your Screenshots
1. Open any practical (in browser or start its `node server.js`).
2. Take a screenshot of the application running (`Win + Shift + S` or `PrintScreen`).
3. Open `Web_Development_Using_AI_Lab_File_Shanvi_Singh_23BCON1740.docx` in Microsoft Word or WPS Office.
4. Navigate to the corresponding experiment's **Output / Homepage** section and paste (`Ctrl + V`) directly into the marked box.
# shanvi
