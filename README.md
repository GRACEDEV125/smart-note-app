# 📝 Smart Note - Modern Note-Taking App

Aplikasi catatan modern dengan fitur lengkap.

## 🚀 Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Setup Supabase:
   - Buat project di https://supabase.com
   - Jalankan SQL dari file `database-setup.sql`
   - Copy credentials ke `.env.local`

3. Generate VAPID Keys untuk notifikasi:
```bash
npx web-push generate-vapid-keys
```

4. Jalankan development server:
```bash
npm run dev
```

5. Buka http://localhost:3000

## ✨ Fitur
- 🔐 Autentikasi JWT & Supabase
- 📝 CRUD Notes dengan Markdown
- 💾 Auto-save setiap 5 detik
- 🔔 Web Push Notifications
- 🎨 Glassmorphism UI
- ⏰ Real-time Clock
- 📱 Fully Responsive
