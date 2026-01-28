# Railway Deployment - MediaMind Organizer

## Quick Deploy to Railway

### 1. **Connect Repository**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and link project
railway login
railway link
```

### 2. **Deploy Frontend**  
- Service: **Static Site**
- Root Directory: `/client`
- Build Command: `npm run build`
- Output Directory: `build`
- Install Command: `npm install`

### 3. **Environment Variables**
```env
# Frontend Service  
REACT_APP_API_URL=https://your-api-backend.railway.app/api
NODE_ENV=production
```

### 4. **One-Click Deploy**
[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template/react)

## 🚀 **Railway Benefits**
- ✅ Automatic HTTPS
- ✅ Custom domains  
- ✅ Zero config deployments
- ✅ Git-based deployments
- ✅ Generous free tier
- ✅ CDN distribution

Your MediaMind Organizer frontend will be live in minutes! 🎉