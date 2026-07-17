# Pong Game - Complete Installation & Running Guide

## 🎮 Quick Start (3 Simple Steps)

### Step 1: Get the Files
```bash
# Clone the repository
git clone https://github.com/yourusername/pong-game.git

# Go into the folder
cd pong-game
```

### Step 2: Run the Game

**Option A - Easiest (Double-click):**
- Simply double-click `index.html` file
- Game opens in your browser!

**Option B - Using Python:**
```bash
# Python 3
python -m http.server 8000

# OR Python 2
python -m SimpleHTTPServer 8000
```
Then open: http://localhost:8000

**Option C - Using Node.js:**
```bash
npm install -g http-server  # One time setup
http-server
```
Then open: http://localhost:8080

### Step 3: Play!
- Use **Arrow Keys** or **Mouse** to control left paddle
- Beat the computer AI
- Have fun! 🏓

---

## 🎯 Controls

| Control | Action |
|---------|--------|
| ⬆️ Arrow Up / Mouse Up | Move paddle up |
| ⬇️ Arrow Down / Mouse Down | Move paddle down |
| Browser Refresh | Restart game |

---

## 📂 File Structure

```
pong-game/
├── index.html      ← START HERE (Main game file)
├── styles.css      ← Game styling
├── script.js       ← Game logic
├── README.md       ← Full documentation
└── INSTRUCTIONS.md ← This file
```

---

## 🚀 Advanced Setup (Development)

### Using VS Code:
1. Open VS Code
2. Install "Live Server" extension
3. Right-click `index.html`
4. Select "Open with Live Server"

### Using Docker:
```bash
docker run -p 8000:80 -v $(pwd):/usr/local/apache2/htdocs httpd
```
Then open: http://localhost:8000

### Deploying to GitHub Pages:
1. Push repo to GitHub
2. Settings → Pages
3. Select "main" branch
4. Your game is live at: https://yourusername.github.io/pong-game

---

## ⚙️ Customization

### Make AI Easier:
Edit `script.js` lines 11-12:
```javascript
const AI_DEADZONE = 50;      // Increase (was 35)
const AI_SPEED_FACTOR = 0.5; // Decrease (was 0.8)
```

### Make Ball Slower:
Edit `script.js` line 9:
```javascript
const BASE_BALL_SPEED = 3;   // Decrease (was 5)
```

### Change Colors:
Edit `styles.css` - replace `#667eea` with your color

---

## ✅ Verification Checklist

- [ ] All 3 files in same folder (index.html, styles.css, script.js)
- [ ] Browser supports HTML5 (Chrome, Firefox, Safari, Edge)
- [ ] Paddle responds to controls
- [ ] Ball bounces off walls and paddles
- [ ] Score updates when ball passes paddle
- [ ] AI opponent moves toward ball

---

## 🔌 Common Issues

| Problem | Solution |
|---------|----------|
| "File not found" | Make sure all 3 files are together |
| Paddle doesn't move | Click in game area first, try arrow keys |
| Ball stuck in paddle | Refresh page (Ctrl+R) |
| Game too slow/fast | Check script.js speed constants |
| "Cannot find module" | Use local server instead (Python/Node) |

---

## 📊 Game Stats

- **Canvas Size:** 800x400 pixels
- **FPS Target:** 60 FPS
- **Initial Ball Speed:** 5 pixels/frame
- **Paddle Speed:** 6 pixels/frame
- **AI Reaction:** 0.8x player speed (adjustable)

---

## 📚 Learning Resources

- **Canvas API:** https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- **Game Dev:** https://developer.mozilla.org/en-US/docs/Games
- **JavaScript:** https://javascript.info

---

## 💪 Tips & Tricks

✨ Hit ball at paddle edges for better angles  
✨ Predict where ball will go  
✨ Keep paddle centered when ball approaches  
✨ Use edges defensively  
✨ Practice reaction timing  

---

## 📞 Support

If stuck:
1. Read README.md completely
2. Check browser console (F12)
3. Try refreshing page
4. Try different browser
5. Check file paths are correct

---

## ✨ Enjoy the Game!

Have fun playing Pong! Beat the AI! 🏓🎮
