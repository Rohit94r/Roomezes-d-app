# 📱 Roomezes Mobile - App Flow

Visual guide to understand the complete user journey.

---

## 🔐 Authentication Flow

```
┌─────────────────┐
│   App Launch    │
└────────┬────────┘
         │
         ▼
    Has Session?
         │
    ┌────┴────┐
    │         │
   YES       NO
    │         │
    │         ▼
    │   ┌──────────┐
    │   │  Login   │
    │   └────┬─────┘
    │        │
    │        ▼
    │   Enter Email
    │   & Password
    │        │
    │        ▼
    │   Authenticate
    │        │
    │   ┌────┴────┐
    │   │         │
    │ Success   Fail
    │   │         │
    │   │         ▼
    │   │    Show Error
    │   │         │
    │   │         └──┐
    │   │            │
    ▼   ▼            ▼
┌──────────────┐  ┌──────────┐
│  Home Screen │  │ Register │
└──────────────┘  └──────────┘
```

---

## 🏠 Home Screen Navigation

```
┌─────────────────────────────┐
│        Home Screen          │
│                             │
│  Welcome back! 👋          │
│  user@email.com            │
│                             │
│  ┌─────────┬─────────┐    │
│  │ Canteen │  Mess   │    │
│  │   🍽️    │   🍛    │    │
│  └─────────┴─────────┘    │
│  ┌─────────┬─────────┐    │
│  │ Laundry │ Printing│    │
│  │   👕    │   🖨️    │    │
│  └─────────┴─────────┘    │
│                             │
│  🎓 Join Community         │
└─────────────────────────────┘
         │
    ┌────┼────┐
    │    │    │
    ▼    ▼    ▼
Canteen Mess Others
```

---

## 🍽️ Canteen Ordering Flow (CRITICAL)

```
┌──────────────┐
│ Canteen List │
└──────┬───────┘
       │
       ▼
┌──────────────────┐
│ Choose Canteen:  │
│ • Atharva        │
│ • Bistro         │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│   Menu Screen    │
│                  │
│ Breakfast        │
│ • Poha - ₹30     │
│                  │
│ Lunch            │
│ • Thali - ₹80    │
│                  │
│ Snacks           │
│ • Samosa - ₹15   │
└──────┬───────────┘
       │
       ▼
   Add to Cart
       │
       ▼
┌──────────────────┐
│  Cart Summary    │
│                  │
│ Poha x2 = ₹60   │
│ Thali x1 = ₹80  │
│                  │
│ Total: ₹140     │
│                  │
│ [Checkout]       │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Create Order     │
│ (status: pending)│
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Razorpay Modal   │
│                  │
│ Enter Card:      │
│ 4111 1111 1111   │
│ CVV: 123         │
│ Exp: 12/25       │
│                  │
│ [Pay ₹140]      │
└──────┬───────────┘
       │
       ▼
  Payment Success
       │
       ▼
┌──────────────────┐
│ Update Order     │
│ (status:         │
│  confirmed)      │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Trigger Edge     │
│ Function         │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Send WhatsApp    │
│ to Canteen Owner │
│ (Automatic)      │
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Show Success     │
│ "Order Confirmed"│
└──────┬───────────┘
       │
       ▼
┌──────────────────┐
│ Redirect to      │
│ Orders Page      │
└──────────────────┘
```

---

## 📦 Orders Screen

```
┌─────────────────────────────┐
│       My Orders             │
│                             │
│ ┌─────────────────────────┐│
│ │ Atharva Canteen         ││
│ │ Status: Confirmed       ││
│ │ 15 Jan 2026, 2:30 PM   ││
│ │ ₹140        #abc123    ││
│ └─────────────────────────┘│
│                             │
│ ┌─────────────────────────┐│
│ │ Bistro                  ││
│ │ Status: Completed       ││
│ │ 14 Jan 2026, 1:15 PM   ││
│ │ ₹60         #def456    ││
│ └─────────────────────────┘│
│                             │
│ Pull to refresh ↓          │
└─────────────────────────────┘
```

---

## 👥 Community Screen

```
┌─────────────────────────────┐
│      Community              │
│      ✓ Verified             │
│                             │
│ ┌─────────────────────────┐│
│ │ 🔍 Lost & Found         ││
│ │    Report lost items    ││
│ └─────────────────────────┘│
│                             │
│ ┌─────────────────────────┐│
│ │ 🛒 Buy & Sell           ││
│ │    Marketplace          ││
│ └─────────────────────────┘│
│                             │
│ ┌─────────────────────────┐│
│ │ 💬 Discussions          ││
│ │    College topics       ││
│ └─────────────────────────┘│
│                             │
│ ┌─────────────────────────┐│
│ │ 🎯 Skill Showcase       ││
│ │    Share your skills    ││
│ └─────────────────────────┘│
└─────────────────────────────┘
```

### If Not Verified:

```
┌─────────────────────────────┐
│                             │
│         🔒                  │
│                             │
│  Verification Required      │
│                             │
│  Complete your student      │
│  verification to access     │
│  community features         │
│                             │
│  [Get Verified]            │
│                             │
└─────────────────────────────┘
```

---

## 👤 Profile Screen

```
┌─────────────────────────────┐
│                             │
│         ┌───┐               │
│         │ R │               │
│         └───┘               │
│                             │
│      Rohit Kumar            │
│   rohit@example.com         │
│   ✓ Verified Student        │
│                             │
│ ┌─────────────────────────┐│
│ │ Account Info            ││
│ │                         ││
│ │ Phone: +91 9876543210  ││
│ │ Role: Student          ││
│ │ Member Since: Jan 2026 ││
│ └─────────────────────────┘│
│                             │
│ 📝 Edit Profile            │
│ 🔔 Notifications           │
│ ❓ Help & Support          │
│                             │
│ 🚪 Logout                  │
│                             │
│ Version 1.0.0              │
└─────────────────────────────┘
```

---

## 🗺️ Bottom Tab Navigation

```
┌─────────────────────────────┐
│                             │
│     [Current Screen]        │
│                             │
└─────────────────────────────┘
┌─────┬─────┬─────┬─────┬─────┐
│ 🏠  │ 🛎️  │ 👥  │ 📦  │ 👤  │
│Home │Serv │Comm │Ordr │Prof │
└─────┴─────┴─────┴─────┴─────┘
```

---

## 🔄 Data Flow

```
┌─────────────────┐
│  Mobile App     │
│  (React Native) │
└────────┬────────┘
         │
         │ REST API
         │ Realtime
         │
┌────────▼────────┐
│   Supabase      │
│                 │
│ • Auth          │
│ • Database      │
│ • Edge Funcs    │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
    ▼         ▼
┌────────┐ ┌──────────┐
│Razorpay│ │ WhatsApp │
│Payment │ │   API    │
└────────┘ └──────────┘
```

---

## 📊 Order Status Flow

```
pending
   │
   ▼
confirmed (Payment success)
   │
   ▼
preparing (Canteen starts)
   │
   ▼
ready (Ready for pickup)
   │
   ▼
completed (Order delivered)
```

---

## 🔐 Security Flow

```
User Login
    │
    ▼
Supabase Auth
    │
    ▼
JWT Token
    │
    ▼
AsyncStorage (Secure)
    │
    ▼
Auto-refresh
    │
    ▼
All API Calls
    │
    ▼
RLS Policies Check
    │
    ▼
Data Access Granted
```

---

## 🎯 User Journey (Complete)

```
Day 1: Discovery
├─ Download from Play Store
├─ Register account
├─ Verify email
└─ Explore app

Day 2: First Order
├─ Browse canteen
├─ Add items to cart
├─ Complete payment
├─ Receive confirmation
└─ Pick up order

Day 3+: Regular Use
├─ Quick reorder
├─ Try different canteen
├─ Check order history
├─ Join community
└─ Refer friends
```

---

## 🚀 Launch Flow

```
Development
    │
    ▼
Local Testing
    │
    ▼
Build APK
    │
    ▼
Device Testing
    │
    ▼
Internal Testing
    │
    ▼
Feedback & Fixes
    │
    ▼
Build AAB
    │
    ▼
Play Store Submit
    │
    ▼
Google Review
    │
    ▼
LIVE! 🎉
```

---

## 💡 Key Interactions

### Adding to Cart
```
[Item Card]
    │
    ▼
Click "Add"
    │
    ▼
[- 1 +] appears
    │
    ▼
Click + to increase
Click - to decrease
    │
    ▼
Cart updates in real-time
```

### Payment
```
Click "Checkout"
    │
    ▼
Razorpay Modal Opens
    │
    ▼
Enter Card Details
    │
    ▼
Click "Pay"
    │
    ▼
Processing...
    │
    ▼
Success! ✓
```

### Notification
```
Payment Success
    │
    ▼
Edge Function Triggered
    │
    ▼
WhatsApp API Called
    │
    ▼
Message Sent to Owner
    │
    ▼
Owner Receives:
"New Order #abc123
From: Rohit
Amount: ₹140
Phone: +91 9876543210"
```

---

## 📱 Screen Transitions

```
Login → Home
Home → Canteen List
Canteen List → Menu
Menu → Checkout
Checkout → Payment
Payment → Success
Success → Orders
Orders → Order Detail
```

---

**This visual guide helps understand the complete app flow!**

Refer to this when:
- Planning features
- Testing flows
- Explaining to team
- Debugging issues

---

*Visual guide for Roomezes Mobile v1.0.0*
