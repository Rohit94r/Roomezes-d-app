# 🚀 Quick Start Guide - Roomezes Mobile

## ⚡ 5-Minute Setup

### 1. Install Dependencies (2 min)

```bash
npm install
```

### 2. Configure Environment (1 min)

Copy `.env.example` to `.env` and fill:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
EXPO_PUBLIC_RAZORPAY_KEY=rzp_test_xxxxx
```

### 3. Run App (2 min)

```bash
npm start
```

Then:
- Press `a` for Android emulator
- OR scan QR with Expo Go app

---

## 📊 Database Quick Setup

Run these in Supabase SQL Editor:

```sql
-- 1. Users table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT,
  name TEXT,
  phone TEXT,
  role TEXT DEFAULT 'student',
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 2. Canteens table
CREATE TABLE canteens (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  timing TEXT,
  active BOOLEAN DEFAULT true,
  owner_phone TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Menu items table
CREATE TABLE menu_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  canteen_id UUID REFERENCES canteens(id),
  name TEXT NOT NULL,
  price DECIMAL NOT NULL,
  category TEXT,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4. Orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  canteen_id UUID REFERENCES canteens(id),
  items JSONB,
  total_amount DECIMAL,
  status TEXT DEFAULT 'pending',
  payment_id TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 5. Insert sample canteens
INSERT INTO canteens (name, description, timing, owner_phone) VALUES
('Atharva Canteen', 'Main campus canteen', '8:00 AM - 8:00 PM', '+919876543210'),
('Bistro', 'Quick bites and beverages', '9:00 AM - 6:00 PM', '+919876543211');

-- 6. Insert sample menu
INSERT INTO menu_items (canteen_id, name, price, category) VALUES
((SELECT id FROM canteens WHERE name = 'Atharva Canteen'), 'Veg Thali', 80, 'Lunch'),
((SELECT id FROM canteens WHERE name = 'Atharva Canteen'), 'Poha', 30, 'Breakfast'),
((SELECT id FROM canteens WHERE name = 'Atharva Canteen'), 'Samosa', 15, 'Snacks'),
((SELECT id FROM canteens WHERE name = 'Bistro'), 'Coffee', 20, 'Beverages'),
((SELECT id FROM canteens WHERE name = 'Bistro'), 'Sandwich', 40, 'Snacks'),
((SELECT id FROM canteens WHERE name = 'Bistro'), 'Burger', 60, 'Snacks');
```

---

## 🔐 Enable RLS (Row Level Security)

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE canteens ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Users: Can read/update own profile
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Canteens: Public read
CREATE POLICY "Anyone can view canteens" ON canteens
  FOR SELECT USING (true);

-- Menu: Public read
CREATE POLICY "Anyone can view menu" ON menu_items
  FOR SELECT USING (true);

-- Orders: Users can view own orders
CREATE POLICY "Users can view own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

---

## 📱 Test Flow

1. **Register**: Create account with email/password
2. **Login**: Sign in with credentials
3. **Browse**: Navigate to Canteen
4. **Order**: Add items to cart
5. **Pay**: Use Razorpay test card:
   - Card: 4111 1111 1111 1111
   - CVV: Any 3 digits
   - Expiry: Any future date
6. **Verify**: Check Orders tab

---

## 🏗️ Build APK (Testing)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login
eas login

# Build APK
eas build --platform android --profile preview
```

Download APK from link and install on Android device.

---

## 🚀 Deploy to Play Store

```bash
# Build AAB
eas build --platform android --profile production

# Submit to Play Store
eas submit --platform android
```

---

## 🐛 Common Issues

### Issue: "Supabase connection failed"
**Fix**: Check `.env` file has correct URL and key

### Issue: "Razorpay not opening"
**Fix**: Ensure `react-native-razorpay` is installed correctly

### Issue: "App crashes on Android"
**Fix**: Clear cache: `expo start -c`

---

## 📞 Need Help?

- Check `README.md` for detailed docs
- Review Supabase dashboard for data
- Test with Expo Go before building

---

**Ready to launch! 🎉**
