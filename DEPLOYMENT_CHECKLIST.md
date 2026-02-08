# 🚀 Deployment Checklist

## Day 1-2: Setup & Configuration

### Environment Setup
- [ ] Install Node.js 18+
- [ ] Install Expo CLI: `npm install -g expo-cli`
- [ ] Install EAS CLI: `npm install -g eas-cli`
- [ ] Clone/setup project
- [ ] Run `npm install`

### Configuration
- [ ] Copy `.env.example` to `.env`
- [ ] Add `EXPO_PUBLIC_SUPABASE_URL`
- [ ] Add `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Add `EXPO_PUBLIC_RAZORPAY_KEY` (test mode first)

### Database Setup
- [ ] Run users table SQL
- [ ] Run canteens table SQL
- [ ] Run menu_items table SQL
- [ ] Run orders table SQL
- [ ] Enable RLS on all tables
- [ ] Create RLS policies
- [ ] Insert sample canteen data (Atharva & Bistro)
- [ ] Insert sample menu items

---

## Day 3-4: Testing

### Local Testing
- [ ] Run `npm start`
- [ ] Test on Android emulator OR Expo Go
- [ ] Register new account
- [ ] Login with account
- [ ] Browse home screen
- [ ] Navigate to canteen
- [ ] Add items to cart
- [ ] Test cart increment/decrement
- [ ] Test checkout flow
- [ ] Complete test payment (use test card)
- [ ] Verify order appears in Orders tab
- [ ] Test logout
- [ ] Test login again (session persistence)

### Edge Function Setup
- [ ] Deploy `send-order-notification` function to Supabase
- [ ] Add Twilio credentials (or WhatsApp API)
- [ ] Test notification trigger
- [ ] Verify WhatsApp message received

---

## Day 5-6: Branding & Assets

### App Assets
- [ ] Create app icon (1024x1024)
- [ ] Create adaptive icon (1024x1024)
- [ ] Create splash screen (1284x2778)
- [ ] Add favicon (48x48)
- [ ] Place all in `assets/` folder

### App Configuration
- [ ] Update `app.json` with correct app name
- [ ] Update package name: `com.roomezes.app`
- [ ] Update version: `1.0.0`
- [ ] Set correct colors (red: #EF4444)

---

## Day 7-8: Build & Pre-Production

### Switch to Production
- [ ] Change Razorpay key to production key
- [ ] Verify Supabase is production project
- [ ] Test payment with real card (small amount)
- [ ] Verify WhatsApp notification works

### Build APK (Testing)
- [ ] Run `eas login`
- [ ] Run `eas build:configure`
- [ ] Run `eas build --platform android --profile preview`
- [ ] Download APK
- [ ] Install on physical Android device
- [ ] Test complete flow on device
- [ ] Fix any device-specific issues

---

## Day 9-10: Play Store Preparation

### Google Play Console
- [ ] Create Google Play Console account ($25 one-time)
- [ ] Create new app
- [ ] Fill app details
  - [ ] App name: Roomezes
  - [ ] Short description (80 chars)
  - [ ] Full description (4000 chars)
  - [ ] Category: Education
  - [ ] Email: support@roomezes.com

### Store Listing
- [ ] Upload app icon (512x512)
- [ ] Upload feature graphic (1024x500)
- [ ] Upload screenshots (minimum 2)
  - [ ] Home screen
  - [ ] Canteen menu
  - [ ] Cart/checkout
  - [ ] Orders list
- [ ] Add privacy policy URL
- [ ] Complete content rating questionnaire

---

## Day 11-12: Production Build & Submit

### Build AAB
- [ ] Run `eas build --platform android --profile production`
- [ ] Wait for build to complete (~15-20 min)
- [ ] Download AAB file

### Submit to Play Store
- [ ] Upload AAB to Play Console
- [ ] Set release name: "1.0.0 - Initial Release"
- [ ] Add release notes
- [ ] Choose release track: Internal Testing first
- [ ] Review and submit

### Internal Testing
- [ ] Add test users (email addresses)
- [ ] Share test link with 5-10 users
- [ ] Collect feedback
- [ ] Fix critical bugs
- [ ] Submit updated build if needed

---

## Day 13-14: Production Release

### Final Checks
- [ ] All test feedback addressed
- [ ] No critical bugs
- [ ] Payment flow working 100%
- [ ] WhatsApp notifications working
- [ ] Database has real canteen data
- [ ] All menu items updated

### Promote to Production
- [ ] Move from Internal Testing to Production
- [ ] Submit for review
- [ ] Wait for Google approval (1-3 days)
- [ ] Monitor review status

### Post-Launch
- [ ] App goes live on Play Store
- [ ] Share Play Store link
- [ ] Monitor Supabase dashboard
- [ ] Monitor Razorpay dashboard
- [ ] Check for crashes/errors
- [ ] Respond to user reviews

---

## Ongoing Maintenance

### Daily (First Week)
- [ ] Check Supabase logs
- [ ] Monitor payment success rate
- [ ] Check for app crashes
- [ ] Respond to user feedback

### Weekly
- [ ] Review analytics
- [ ] Plan feature updates
- [ ] Fix reported bugs
- [ ] Update menu items if needed

### Monthly
- [ ] Release minor updates
- [ ] Add new features
- [ ] Optimize performance
- [ ] Review user retention

---

## Emergency Contacts

**Supabase Issues**
- Dashboard: https://app.supabase.com
- Docs: https://supabase.com/docs

**Razorpay Issues**
- Dashboard: https://dashboard.razorpay.com
- Support: support@razorpay.com

**Play Store Issues**
- Console: https://play.google.com/console
- Support: Google Play Developer Support

**Expo Issues**
- Docs: https://docs.expo.dev
- Forums: https://forums.expo.dev

---

## Success Criteria

✅ App installs without errors  
✅ Users can register and login  
✅ Canteen ordering works end-to-end  
✅ Payments process successfully  
✅ WhatsApp notifications sent  
✅ Orders appear in history  
✅ No crashes on common devices  
✅ Play Store listing looks professional  
✅ App approved by Google  

---

## Notes

- Keep test mode active until you're 100% confident
- Start with internal testing, don't rush to production
- Have at least 5 test users before public launch
- Monitor first 24 hours closely
- Be ready to push hotfix if critical bug found

**Good luck! 🚀**
