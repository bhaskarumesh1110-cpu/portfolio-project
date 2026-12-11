# Bhaskar M. — Personal Portfolio

Personal portfolio website for **Bhaskar M.**, B.Tech Artificial Intelligence and Machine Learning student at **REVA University, Bengaluru** (Class of 2029).

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customization Checklist

1. **Email Address**: Update `emailPlaceholder` in `src/data/portfolioData.ts`.
2. **Project Descriptions & GitHub Links**: Edit project copy and set `githubUrl` in `src/data/portfolioData.ts` as repositories are published.
3. **Final Resume PDF**: Place your finalized PDF inside `public/Bhaskar_M_Resume.pdf` and point the download button in `src/components/Hero.tsx` and `src/components/ResumeSection.tsx` to `/Bhaskar_M_Resume.pdf` (replacing the generated placeholder PDF).

## Deploying on Vercel

### Option 1: Vercel Dashboard (GitHub Import)
1. Push this repository to GitHub (`https://github.com/bhaskarumesh1110-cpu`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import your GitHub repository.
4. Vercel detects Vite automatically via `vercel.json`:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm install -g vercel
vercel
vercel --prod
```
