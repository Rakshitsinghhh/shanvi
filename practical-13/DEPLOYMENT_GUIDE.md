# Cloud Deployment Guide (GitHub, Vercel, Render & Netlify)
**Student:** Shanvi (Roll No: 23BCON1740)  
**Subject:** Web Development Using AI Lab (VII Semester)

## Step 1: Git Version Control Setup
```bash
git init
git add .
git commit -m "feat: complete production full-stack AI web app"
git branch -M main
git remote add origin https://github.com/shanvi-singh/practical-13-cloud-deploy.git
git push -u origin main
```

## Step 2: Deployment on Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. From the repository root, run `vercel link`, `vercel dev`, then `vercel` for preview.
3. Root `vercel.json` routes this service under `/practical-13/`. After preview verification, run `vercel --prod`.
4. For a standalone project only, copy `vercel.standalone.example.json` to `vercel.json` in an isolated copy of Practical 13.

## Step 3: Deployment on Render
1. Connect your GitHub repository to Render dashboard.
2. Select "Web Service", Runtime: `Node`, Build Command: `npm install`, Start Command: `node server.js`.
3. Configuration is pre-wired in `render.yaml`.
