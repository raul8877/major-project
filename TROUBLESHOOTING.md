# 🔍 Troubleshooting White Screen

If you're seeing a white screen, follow these steps:

## Step 1: Check Browser Console

1. Open your browser (Chrome/Firefox/Safari)
2. Press `F12` or `Right-click → Inspect`
3. Click on the **Console** tab
4. Look for RED error messages

## Step 2: Common Issues & Solutions

### Issue: "Cannot find module" or "Failed to resolve import"
**Solution:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
npm run dev
```

### Issue: "Uncaught SyntaxError"
**Solution:** There's a syntax error in a component file
- Check the console for the file name
- Look at the line number mentioned

### Issue: Tailwind CSS not loading (page has no styling)
**Solution:**
```bash
# Make sure Tailwind is configured
npx tailwindcss init -p
npm run dev
```

### Issue: Port already in use
**Solution:** The app is running on port 3001 instead of 3000
- Check http://localhost:3001 instead

## Step 3: Test with Minimal App

I've added explicit `.jsx` extensions to all imports in `App.jsx`. Restart the dev server:

```bash
# Stop the current server (Ctrl+C)
# Then run:
npm run dev
```

## Step 4: Check Network Tab

1. In Browser DevTools, go to **Network** tab
2. Reload the page
3. Look for failed requests (RED status codes)

## Step 5: Verify Files Exist

```bash
ls -la src/pages/Landing.jsx
ls -la src/components/Button.jsx
```

All files should show up with sizes > 0 bytes.

## Step 6: Clear Browser Cache

1. Hard reload: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
2. Or clear browser cache completely

## Step 7: Test Individual Components

Create a simple test file to isolate the issue:

**src/TestApp.jsx:**
```jsx
function TestApp() {
  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1 style={{ color: 'green', fontSize: '48px' }}>✅ React is Working!</h1>
      <p style={{ fontSize: '24px' }}>If you see this, the issue is in routing or imports.</p>
    </div>
  );
}

export default TestApp;
```

Then temporarily change `src/main.jsx`:
```jsx
import TestApp from './TestApp.jsx'
// ...
<TestApp />  // instead of <App />
```

## What to Share With Me

If still not working, please share:
1. **Console errors** (copy the exact error message)
2. **Network tab** (any failed requests?)
3. **Which browser** you're using
4. **Screenshot** of the white screen with DevTools open

## Quick Fix Command

Run this to reset everything:
```bash
cd /Users/saimundragodar/Desktop/raul
rm -rf node_modules package-lock.json
npm install
npm run dev
```

Then open: **http://localhost:3001** (note the port!)
