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
2. Run command: `vercel --prod`
3. Config file `vercel.json` automatically manages node serverless routing.

## Step 3: Deployment on Render
1. Connect your GitHub repository to Render dashboard.
2. Select "Web Service", Runtime: `Node`, Build Command: `npm install`, Start Command: `node server.js`.
3. Configuration is pre-wired in `render.yaml`.
