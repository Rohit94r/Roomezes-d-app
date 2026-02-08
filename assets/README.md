# Assets Required

Place the following image files in this directory:

## Required Files

1. **icon.png** (1024x1024)
   - App icon for iOS/Android
   - Square, no transparency
   - PNG format

2. **adaptive-icon.png** (1024x1024)
   - Android adaptive icon
   - Foreground layer
   - PNG with transparency

3. **splash.png** (1284x2778)
   - Splash screen image
   - PNG format
   - Background: #EF4444 (red)

4. **favicon.png** (48x48)
   - Web favicon
   - PNG format

## Quick Generate

Use online tools:
- https://www.appicon.co/
- https://makeappicon.com/

Or use Expo's asset generator:
```bash
npx expo-optimize
```

## Temporary Solution

If you don't have assets yet, Expo will use default placeholders.
The app will still work, but you should add proper branding before Play Store submission.
