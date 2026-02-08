# 🔧 Troubleshooting Guide

Common issues and solutions for Roomezes Mobile.

---

## 🚨 Installation Issues

### Issue: `npm install` fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Issue: Expo CLI not found

**Solution:**
```bash
npm install -g expo-cli
# OR use npx
npx expo start
```

---

## 🔐 Authentication Issues

### Issue: "Invalid login credentials"

**Possible causes:**
1. User doesn't exist in database
2. Wrong password
3. Supabase connection issue

**Solution:**
```bash
# Check Supabase dashboard
# Go to Authentication → Users
# Verify user exists

# Test connection
# Check .env file has correct credentials
```

### Issue: Session not persisting

**Solution:**
- Check AsyncStorage permissions
- Clear app data and try again
- Verify AuthContext is wrapping app correctly

### Issue: "User already registered"

**Solution:**
- Email already exists in Supabase
- Try login instead
- Or use different email

---

## 🗄️ Database Issues

### Issue: "relation 'users' does not exist"

**Solution:**
```sql
-- Run this in Supabase SQL Editor
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT,
  name TEXT,
  phone TEXT,
  role TEXT DEFAULT 'student',
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Issue: "permission denied for table"

**Solution:**
```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Add policy
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);
```

### Issue: No canteens showing

**Solution:**
```sql
-- Insert sample data
INSERT INTO canteens (name, description, timing, owner_phone) VALUES
('Atharva Canteen', 'Main campus canteen', '8:00 AM - 8:00 PM', '+919876543210'),
('Bistro', 'Quick bites', '9:00 AM - 6:00 PM', '+919876543211');
```

---

## 💳 Payment Issues

### Issue: Razorpay modal not opening

**Possible causes:**
1. Invalid Razorpay key
2. react-native-razorpay not installed
3. Android permissions

**Solution:**
```bash
# Reinstall Razorpay
npm install react-native-razorpay

# Check .env
EXPO_PUBLIC_RAZORPAY_KEY=rzp_test_xxxxx

# Restart app
expo start -c
```

### Issue: Payment succeeds but order not updating

**Solution:**
- Check Supabase logs
- Verify order ID is correct
- Check RLS policies on orders table
- Ensure user_id matches

### Issue: "Payment failed" error

**Solution:**
- Use test card: 4111 1111 1111 1111
- Check Razorpay dashboard for errors
- Verify key is test mode key
- Check internet connection

---

## 📱 App Issues

### Issue: App crashes on startup

**Solution:**
```bash
# Clear cache
expo start -c

# Check for errors in terminal
# Fix any import errors

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Issue: "Unable to resolve module"

**Solution:**
```bash
# Clear Metro bundler cache
expo start -c

# Or
npx react-native start --reset-cache
```

### Issue: White screen on Android

**Solution:**
- Check for JavaScript errors in console
- Verify all imports are correct
- Check if Supabase URL is accessible
- Try on different device/emulator

---

## 🔔 Notification Issues

### Issue: WhatsApp notification not sent

**Possible causes:**
1. Edge function not deployed
2. Twilio credentials missing
3. Phone number format wrong

**Solution:**
```bash
# Deploy edge function
supabase functions deploy send-order-notification

# Check Supabase logs
# Go to Edge Functions → Logs

# Verify phone format: +919876543210
```

### Issue: Edge function error

**Solution:**
- Check function logs in Supabase
- Verify environment variables set
- Test function manually from dashboard
- Check Twilio account balance

---

## 🏗️ Build Issues

### Issue: EAS build fails

**Solution:**
```bash
# Login again
eas login

# Configure build
eas build:configure

# Try building again
eas build --platform android --profile preview
```

### Issue: "Invalid package name"

**Solution:**
- Check app.json
- Package name format: com.company.app
- No spaces or special characters
- Must be unique

### Issue: Build succeeds but APK won't install

**Solution:**
- Check Android version (minimum 5.0)
- Enable "Install from unknown sources"
- Check if previous version installed
- Try uninstalling old version first

---

## 🌐 Network Issues

### Issue: "Network request failed"

**Solution:**
- Check internet connection
- Verify Supabase URL is correct
- Check if Supabase project is paused
- Try on different network

### Issue: Slow loading

**Solution:**
- Check internet speed
- Optimize images
- Add loading indicators
- Implement pagination

---

## 🎨 UI Issues

### Issue: Icons not showing

**Solution:**
- Using emoji icons (should work)
- If custom icons, check import
- Verify assets folder exists

### Issue: Layout broken on different devices

**Solution:**
- Use flex layouts
- Test on multiple screen sizes
- Use SafeAreaView for notches
- Check responsive design

---

## 📦 Dependency Issues

### Issue: Version conflicts

**Solution:**
```bash
# Check for updates
npm outdated

# Update specific package
npm update package-name

# Or use exact versions from package.json
```

### Issue: Peer dependency warnings

**Solution:**
- Usually safe to ignore
- Or install suggested peer dependencies
- Use --legacy-peer-deps if needed

---

## 🔍 Debugging Tips

### Enable Debug Mode

```bash
# Start with debug
expo start --dev-client

# View logs
expo start --android --dev-client
```

### Check Logs

**Supabase:**
- Dashboard → Logs
- Filter by table/function

**Razorpay:**
- Dashboard → Payments
- Check payment status

**Expo:**
- Terminal shows all logs
- Use console.log() liberally

### Common Debug Commands

```bash
# Clear everything
expo start -c

# Reset Metro bundler
npx react-native start --reset-cache

# Check Expo doctor
expo doctor

# Upgrade Expo
expo upgrade
```

---

## 🆘 Still Stuck?

### Check Documentation
1. README.md - Full docs
2. QUICKSTART.md - Setup guide
3. PROJECT_SUMMARY.md - Architecture

### Check External Docs
- Expo: https://docs.expo.dev
- Supabase: https://supabase.com/docs
- Razorpay: https://razorpay.com/docs

### Community Help
- Expo Forums: https://forums.expo.dev
- Supabase Discord: https://discord.supabase.com
- Stack Overflow: Tag with 'expo', 'supabase'

### Debug Checklist
- [ ] .env file exists and has correct values
- [ ] Database tables created
- [ ] RLS policies enabled
- [ ] Sample data inserted
- [ ] Internet connection working
- [ ] Supabase project active
- [ ] Razorpay key valid
- [ ] Dependencies installed
- [ ] Cache cleared
- [ ] App restarted

---

## 📝 Reporting Issues

When reporting issues, include:

1. **Error message** (full text)
2. **Steps to reproduce**
3. **Expected behavior**
4. **Actual behavior**
5. **Environment:**
   - OS: Windows/Mac/Linux
   - Node version: `node -v`
   - Expo version: `expo --version`
   - Device: Android/iOS version

---

## 💡 Pro Tips

1. **Always clear cache first** when something breaks
2. **Check Supabase logs** for backend issues
3. **Use test mode** for payments until confident
4. **Test on real device** before building
5. **Keep dependencies updated** regularly
6. **Backup database** before major changes
7. **Use version control** (git) for code
8. **Test payment flow** thoroughly
9. **Monitor logs** after deployment
10. **Have rollback plan** ready

---

**Most issues are solved by:**
1. Clearing cache: `expo start -c`
2. Reinstalling: `rm -rf node_modules && npm install`
3. Checking .env file
4. Verifying database setup

**Good luck! 🚀**
