# 🎨 How to Add Your Logo

## Quick Steps

1. **Save your logo file as:** `logo.png`
   - Can be PNG, JPG, or SVG
   - PNG with transparent background works best

2. **Put it in this folder:**
   ```
   klarux-website-clean/
   └── public/
       └── logo.png    ← Put your logo here
   ```

3. **Open this file in any text editor:**
   ```
   klarux-website-clean/app/page.jsx
   ```

4. **Find these lines (appears twice - in navigation and footer):**
   ```jsx
   {/* ADD YOUR LOGO HERE: Put logo.png in public/ folder, then uncomment below */}
   {/* <img src="/logo.png" alt="Klarux" className="h-10 w-auto" /> */}
   
   {/* Temporary text logo - delete this when you add your image */}
   <span className="text-2xl font-bold text-gray-900">
     KLARUX
   </span>
   ```

5. **Delete the temporary text and uncomment the image:**
   ```jsx
   {/* ADD YOUR LOGO HERE: Put logo.png in public/ folder, then uncomment below */}
   <img src="/logo.png" alt="Klarux" className="h-10 w-auto" />
   ```

6. **Save the file**

7. **Deploy to Vercel!**

---

## That's It!

Your logo will now appear:
- ✅ In the navigation bar (top)
- ✅ In the footer (bottom)

---

## Adjusting Logo Size

If your logo is too big or small, change the `h-10` class:

- `h-8` = 32px height (smaller)
- `h-10` = 40px height (default)
- `h-12` = 48px height (bigger)
- `h-16` = 64px height (extra large)

Example:
```jsx
<img src="/logo.png" alt="Klarux" className="h-12 w-auto" />
```

---

## Troubleshooting

**Logo not showing?**
- Make sure the file is named exactly `logo.png`
- Make sure it's in the `public/` folder
- Clear browser cache (Ctrl + Shift + R)

**Wrong filename?**
If your logo is called something else like `klarux-logo.png`, change this line:
```jsx
<img src="/klarux-logo.png" alt="Klarux" className="h-10 w-auto" />
```

---

## Ready to Deploy!

Once your logo is added:
1. Upload the entire `klarux-website-clean` folder to Vercel
2. Your logo will automatically appear
3. Done! 🚀
