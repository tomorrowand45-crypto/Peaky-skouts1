# Peaky Scouts Management System

## 🎯 System Overview
Professional multi-role recruitment management system with secure access control.

## 👥 User Roles

### 1. Co-Founder (Super Admin)
- **Email:** thomasamir244@gmail.com
- **Password:** Thomas2024!
- **Capabilities:**
  - Add/Delete/Manage CEOs
  - Control CEO permissions (5 toggle switches)
  - Approve/Reject all registrations
  - Edit offers and commissions
  - Full system access

### 2. CEO
- Managed by Co-Founder
- Permissions controlled by toggles:
  - View Statistics
  - Manage Offers
  - Edit Commissions
  - View Users
  - Approve Users

### 3. Team Leader
- Requires Founder Code: `FOUNDER2024`
- Can view their own team
- Can view offers/commissions (read-only)

### 4. Recruiter
- Requires Team Leader Code
- Can view own data only
- Can view offers/commissions (read-only)

## 🚀 Deployment Instructions

### Option 1: Netlify (Recommended - FREE)
1. Go to [netlify.com](https://netlify.com) and sign up
2. Click "Add new site" → "Deploy manually"
3. Drag and drop the `peaky_scouts_system` folder
4. Your site will be live instantly at: `https://your-site.netlify.app`
5. Optional: Set custom domain in site settings

### Option 2: Vercel (FREE)
1. Go to [vercel.com](https://vercel.com) and sign up
2. Click "Add New..." → "Project"
3. Import from GitHub OR upload folder directly
4. Deploy instantly

### Option 3: GitHub Pages (FREE)
1. Create new repository on GitHub
2. Upload all files to repository
3. Go to Settings → Pages
4. Select "Deploy from branch" → main branch
5. Your site will be at: `https://yourusername.github.io/repo-name`

### Option 4: Firebase Hosting (FREE)
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init hosting`
4. Deploy: `firebase deploy`

## 🌍 Language Support
- Full English and Arabic support
- RTL layout for Arabic
- Language switcher in header
- Preference saved per user

## 🎨 Design Features
- Dark purple neon theme (matching Peaky Scouts logo)
- Professional SaaS dashboard layout
- Responsive design (mobile-friendly)
- No AI branding or watermarks
- "Made with Thomas" on login page

## 🔐 Security Notes
- Co-Founder credentials are pre-stored
- All registrations require approval
- Role-based access control
- LocalStorage used for demo (replace with backend for production)

## 📁 File Structure
```
peaky_scouts_system/
├── index.html              # Login page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── main.js            # Main JavaScript
└── pages/
    ├── cofounder-dashboard.html
    ├── ceo-dashboard.html
    ├── teamleader-dashboard.html
    ├── recruiter-dashboard.html
    ├── register-teamleader.html
    └── register-recruiter.html
```

## ⚡ Quick Start
1. Open `index.html` in browser for local testing
2. Login as Co-Founder:
   - Email: thomasamir244@gmail.com
   - Password: Thomas2024!
   - Select: Co-Founder role
3. Add CEOs and manage permissions
4. Register Team Leaders/Recruiters
5. Approve registrations

## 🔄 To Convert to Production
For real production use, connect to backend:
- Replace LocalStorage with database (Firebase, MongoDB, MySQL)
- Add authentication tokens (JWT)
- Add HTTPS security
- Add email notifications
- Add data encryption

## 📧 Support
System created for Peaky Scouts recruitment team.
