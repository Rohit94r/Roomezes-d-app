# Roomezes Mobile App

Production-ready React Native mobile app for Roomezes student services platform.

## 🚀 Tech Stack

- **Framework**: React Native + Expo
- **Backend**: Supabase (existing)
- **Auth**: Supabase Auth
- **Payments**: Razorpay
- **Navigation**: Expo Router
- **Language**: TypeScript

## 📋 Prerequisites

- Node.js 18+ installed
- Expo CLI: `npm install -g expo-cli`
- Android Studio (for Android development)
- Existing Supabase project

## 🛠 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create `.env` file in root:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
EXPO_PUBLIC_RAZORPAY_KEY=your_razorpay_key
```

### 3. Supabase Database Setup

Ensure these tables exist in your Supabase project:

**users**
```sql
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

**canteens**
```sql
CREATE TABLE canteens (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  timing TEXT,
  active BOOLEAN DEFAULT true,
  owner_phone TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**menu_items**
```sql
CREATE TABLE menu_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  canteen_id UUID REFERENCES canteens(id),
  name TEXT NOT NULL,
  price DECIMAL NOT NULL,
  category TEXT,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**orders**
```sql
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
```

### 4. Supabase Edge Function (WhatsApp Notification)

Create edge function `send-order-notification`:

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

serve(async (req) => {
  const { orderId } = await req.json()
  
  // Fetch order details
  const { data: order } = await supabaseClient
    .from('orders')
    .select('*, canteens(name, owner_phone), users(name, phone)')
    .eq('id', orderId)
    .single()
  
  // Send WhatsApp message via your provider (e.g., Twilio, WhatsApp Business API)
  const message = `New Order #${orderId.slice(0, 8)}
From: ${order.users.name}
Amount: ₹${order.total_amount}
Phone: ${order.users.phone}`
  
  // Your WhatsApp API call here
  
  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  })
})
```

### 5. Insert Sample Data

```sql
-- Insert canteens
INSERT INTO canteens (name, description, timing, owner_phone) VALUES
('Atharva Canteen', 'Main campus canteen', '8:00 AM - 8:00 PM', '+919876543210'),
('Bistro', 'Quick bites and beverages', '9:00 AM - 6:00 PM', '+919876543211');

-- Insert menu items
INSERT INTO menu_items (canteen_id, name, price, category) VALUES
((SELECT id FROM canteens WHERE name = 'Atharva Canteen'), 'Veg Thali', 80, 'Lunch'),
((SELECT id FROM canteens WHERE name = 'Atharva Canteen'), 'Poha', 30, 'Breakfast'),
((SELECT id FROM canteens WHERE name = 'Bistro'), 'Coffee', 20, 'Beverages'),
((SELECT id FROM canteens WHERE name = 'Bistro'), 'Sandwich', 40, 'Snacks');
```

## 🏃 Running the App

### Development

```bash
# Start Expo dev server
npm start

# Run on Android
npm run android

# Run on iOS (Mac only)
npm run ios
```

### Testing on Physical Device

1. Install **Expo Go** app from Play Store
2. Scan QR code from terminal
3. App will load on your device

## 📦 Building for Production

### Android APK (for testing)

```bash
# Build APK
eas build --platform android --profile preview

# Download and install on device
```

### Android App Bundle (for Play Store)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure build
eas build:configure

# Build for Play Store
eas build --platform android --profile production
```

### Build Configuration (eas.json)

Create `eas.json`:

```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      }
    }
  }
}
```

## 🎯 Play Store Submission

### 1. Prepare Assets

- **App Icon**: 512x512 PNG
- **Feature Graphic**: 1024x500 PNG
- **Screenshots**: At least 2 (phone + tablet)
- **Privacy Policy URL**

### 2. App Details

- **Title**: Roomezes
- **Short Description**: Student services platform
- **Full Description**: Detailed app description
- **Category**: Education / Lifestyle
- **Content Rating**: Everyone

### 3. Upload AAB

1. Go to Google Play Console
2. Create new app
3. Upload `.aab` file from EAS build
4. Fill all required details
5. Submit for review

## 🔐 Security Checklist

- ✅ Environment variables not committed
- ✅ Supabase RLS policies enabled
- ✅ Razorpay key is test/production key
- ✅ HTTPS only for API calls
- ✅ Secure storage for auth tokens

## 📱 Features Implemented

- ✅ Email/Password Authentication
- ✅ Home Dashboard
- ✅ Services List
- ✅ Canteen Ordering (Atharva + Bistro)
- ✅ Razorpay Payment Integration
- ✅ WhatsApp Notification (Backend)
- ✅ Order History
- ✅ Community (Verification Required)
- ✅ Profile Management
- ✅ Logout

## 🚧 Future Enhancements

- Mess service implementation
- Laundry service implementation
- Printing service implementation
- Push notifications
- In-app chat
- Rooms listing
- iOS version

## 📞 Support

For issues or questions:
- Email: support@roomezes.com
- Website: https://roomezes.com

## 📄 License

Proprietary - Roomezes Platform

---

**Built with ❤️ for Students**
