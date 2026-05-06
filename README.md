# Terminal Portfolio

An interactive terminal-style portfolio with real command parsing, autocomplete, and command history.

## Quick Start

### Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

### Deploy to Vercel

1. Push this entire folder to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. Go to vercel.com and import your GitHub repository
3. Vercel will auto-detect the settings and deploy

### Deploy to Netlify

1. Push to GitHub (same as above)
2. Go to netlify.com → "Add new site" → "Import from Git"
3. Select your repository and deploy

### Deploy to GitHub Pages

```bash
npm install
npm run build
# Then follow GitHub Pages deployment steps
```

## Customize Your Portfolio

Edit `src/App.jsx` and update:
- ASCII banner with your name
- `about` command - your bio
- `projects` command - your projects
- `skills` command - your tech stack
- `experience` command - work history
- `contact` command - contact info
- External links (GitHub, LinkedIn, etc.)

## Available Commands

Type `help` in the terminal to see all commands.
