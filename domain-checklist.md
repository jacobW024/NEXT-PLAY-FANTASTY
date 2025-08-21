# Domain Deployment Checklist for nextplayfantasyai.com

## ✅ Pre-Deployment Configuration (COMPLETED)
- [x] CORS configured for production domain in server/auth.ts
- [x] Support for both www and non-www versions
- [x] Email addresses updated (nextplayfantasyai@gmail.com)
- [x] Legal pages reference correct domain

## 📋 Post-Deployment Steps (FOR YOU TO COMPLETE)

### 1. Deploy Your Application
- Click the "Deploy" button in Replit
- Choose "Autoscale" deployment type
- Wait for deployment to complete

### 2. Connect Your Domain
After deployment, in the Replit interface:
1. Go to the **Deployments** tab
2. Click **Settings**
3. Click **Link a domain**
4. Enter: `nextplayfantasyai.com`
5. Replit will provide DNS records

### 3. Configure DNS at Your Domain Registrar
Add these records at your domain registrar (GoDaddy, Namecheap, etc.):
- **A Record**: Point `@` to the IP address Replit provides
- **A Record**: Point `www` to the same IP address
- **TXT Record**: Add the verification TXT record Replit provides

### 4. Wait for DNS Propagation
- Can take 5 minutes to 48 hours (usually under 1 hour)
- Status will show "Verified" in Replit when ready

### 5. SSL Certificate
- Replit automatically provisions SSL certificates
- Your site will be accessible at https://nextplayfantasyai.com

## 🔍 Important Notes
- Make sure NO other A records exist for the domain
- If using Cloudflare, disable proxy (use DNS only)
- Domain must not have AAAA records (IPv6)

## 🚀 Your Domain is Code-Ready!
All application code is configured for nextplayfantasyai.com
