# M. Rashid — Portfolio & Electronics Store

Full-stack portfolio with admin dashboard, order management, and electronics marketplace.

**Stack:** React · Bootstrap · Node.js · Express · MongoDB Atlas

---

## 🚀 Local Development

### 1. Install dependencies
```bash
npm run install-all
```

### 2. Configure environment
Edit `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/rashid_portfolio
JWT_SECRET=any_long_secret_key
ADMIN_EMAIL=rashid@portfolio.com
ADMIN_PASSWORD=Admin@123
NODE_ENV=development
```

### 3. Run
```bash
npm run dev
```
- Frontend: http://localhost:3000
- Backend:  http://localhost:5000
- Admin:    http://localhost:3000/admin/login

---

## 🌐 Deploy on Render

### Build Command
```
npm run build
```

### Start Command
```
npm start
```

### Environment Variables (set in Render dashboard)
| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | your Atlas connection string |
| `JWT_SECRET` | any long random string |
| `ADMIN_EMAIL` | your admin email |
| `ADMIN_PASSWORD` | your admin password |
| `PORT` | `5000` |

---

## ✏️ Customize Your Content

All content is in `client/src/data/`:
- `personalInfo.js` — name, email, phone, bio, social links
- `projects.js`     — projects, prices, YouTube video IDs
- `skills.js`       — skill categories and percentages
- `experience.js`   — work history, education, certifications

Images go in `client/public/images/`

---

## 🔐 Admin Panel
URL: `/admin/login`  
Credentials set in environment variables.
