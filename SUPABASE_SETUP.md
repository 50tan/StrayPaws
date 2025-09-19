# 🗄️ Supabase Database Setup Guide

Follow these steps to connect your StrayPaws application to a real Supabase database and exit demo mode.

## 📋 Prerequisites
- A Supabase account (free tier available)
- Access to your project's environment variables

## 🚀 Step-by-Step Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" and sign up/login
3. Click "New Project"
4. Fill in:
   - **Project Name**: `straypaws-ngo` (or your preferred name)
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your location
5. Click "Create new project"
6. Wait 2-3 minutes for project setup to complete

### 2. Get Your Project Credentials
Once your project is ready:

1. Go to **Settings** → **API** in your Supabase dashboard
2. Copy these values:
   - **Project URL** (looks like: `https://abcdefghijklmnop.supabase.co`)
   - **Project API Key** (anon/public key - starts with `eyJ...`)

### 3. Configure Environment Variables
In your project, you need to set up the `.env` file:

1. **Create/Update `.env` file** in your project root:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

2. **Replace the placeholder values** with your actual Supabase credentials:
   - Replace `https://your-project-id.supabase.co` with your Project URL
   - Replace `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` with your API Key

### 4. Set Up Database Schema
The database migration file is already created. You need to run it in Supabase:

1. Go to **SQL Editor** in your Supabase dashboard
2. Click "New Query"
3. Copy the contents from `supabase/migrations/20250917162026_teal_dust.sql`
4. Paste it into the SQL editor
5. Click "Run" to execute the migration
6. You should see "Success. No rows returned" message

### 5. Verify Connection
1. **Restart your development server**:
   ```bash
   npm run dev
   ```
2. **Check the top-right corner** - you should see "Database Connected" instead of "Demo Mode"
3. **Test functionality**:
   - Try submitting a volunteer application
   - Check the admin dashboard at `/admin`
   - Verify data persists between page refreshes

## 🔧 Troubleshooting

### "Demo Mode" Still Showing?
- ✅ Check `.env` file exists in project root
- ✅ Verify environment variable names are exactly: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- ✅ Restart development server after changing `.env`
- ✅ Check browser console for any connection errors

### Database Connection Errors?
- ✅ Verify Project URL is correct (no trailing slash)
- ✅ Ensure API key is the "anon/public" key, not service role key
- ✅ Check if Supabase project is active (not paused)
- ✅ Verify database migration ran successfully

### RLS (Row Level Security) Issues?
- ✅ The migration includes public access policies
- ✅ Most tables allow public read/write for demo purposes
- ✅ Check Supabase Auth settings if needed

## 🎯 What You'll Get After Setup

### ✅ Real Database Storage
- Volunteer applications saved permanently
- Donation records tracked
- Incident reports stored
- Dog profiles maintained

### ✅ Admin Dashboard
- Real volunteer data management
- Task assignment with persistence
- Fundraising analytics
- Incident heatmap with real data

### ✅ Full Functionality
- QR code scanning with database lookup
- Adoption applications processing
- Volunteer task management
- Donation campaign tracking

## 🔒 Security Notes
- The `.env` file contains sensitive credentials
- Never commit `.env` to version control
- Use environment-specific configurations for production
- Consider upgrading to Supabase Pro for production use

## 📞 Need Help?
If you encounter issues:
1. Check Supabase project status in dashboard
2. Verify environment variables are set correctly
3. Look at browser console for specific error messages
4. Ensure database migration completed successfully

---

Once connected, your StrayPaws platform will have full database functionality with real data persistence! 🚀