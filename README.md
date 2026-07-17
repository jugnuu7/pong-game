# 🎮 PONG GAME - Classic Arcade Game

A modern recreation of the classic Pong arcade game using HTML5 Canvas, CSS3, and Vanilla JavaScript. Play against a computer AI opponent!

## 🚀 Features

✅ **Responsive Design** - Works on desktop and mobile devices  
✅ **Smooth Gameplay** - 60 FPS game loop for fluid motion  
✅ **Dual Controls** - Mouse or Arrow keys to control paddle  
✅ **AI Opponent** - Computer player with intelligent ball tracking  
✅ **Ball Physics** - Realistic bouncing with spin mechanics  
✅ **Collision Detection** - Accurate paddle and wall collisions  
✅ **Score Tracking** - Real-time scoreboard  
✅ **Beautiful UI** - Modern design with glowing effects  

---

## 📋 How to Run

### **Option 1: Direct File Opening (EASIEST - No Setup Required)**

#### Windows:
1. Download/Clone this repository
2. Navigate to the repository folder
3. **Double-click `index.html`** → Game opens in your default browser!

#### Mac:
1. Download/Clone this repository
2. Open repository folder
3. **Double-click `index.html`** → Game launches automatically!

#### Linux:
1. Download/Clone this repository
2. Open terminal in repository folder
3. Run: `xdg-open index.html`

---

### **Option 2: Using a Local Server (RECOMMENDED for Development)**

#### Using Python 3 (Most systems have Python):
```bash
# Navigate to repository folder
cd pong-game

# Start local server
python -m http.server 8000
```
Then open: **http://localhost:8000**

#### Using Python 2:
```bash
cd pong-game
python -m SimpleHTTPServer 8000
```
Then open: **http://localhost:8000**

#### Using Node.js (if installed):
```bash
# Install http-server (one time)
npm install -g http-server

# Run in repository folder
cd pong-game
http-server
```
Then open: **http://localhost:8080**

#### Using VS Code Live Server:
1. Install **Live Server** extension in VS Code
2. Right-click on `index.html`
3. Click **"Open with Live Server"**
4. Game opens automatically!

#### Using PHP (if installed):
```bash
cd pong-game
php -S localhost:8000
```
Then open: **http://localhost:8000**

---

### **Option 3: GitHub Pages (Deploy Online)**

1. Push this repository to GitHub
2. Go to **Settings** → **Pages**
3. Select **Main branch** as source
4. Your game will be live at: `https://yourusername.github.io/pong-game`

---

## 🎮 Game Controls

| Action | Control |
|--------|----------|
| **Move Left Paddle Up** | ⬆️ Arrow Up Key OR Mouse Move Up |
| **Move Left Paddle Down** | ⬇️ Arrow Down Key OR Mouse Move Down |
| **Start Playing** | Open `index.html` in any web browser |

---

## 🎯 Game Rules

- **Left Paddle** 👤: You control (Player)
- **Right Paddle** 🤖: Computer AI opponent
- **Goal**: Get the ball past opponent's paddle to score 1 point
- **Spin**: Hit ball at paddle edges for angle adjustments
- **Speed**: Ball gradually speeds up as you play
- **Score to Win**: First to any score (no limit)

---

## 📁 Project Structure

```
pong-game/
├── index.html      ← Main game file (Open this!)
├── styles.css      ← Game styling and animations
├── script.js       ← Game logic and physics
└── README.md       ← This file
```

---

## ⚙️ Technical Details

### Technologies Used
- **HTML5** - Structure and Canvas element
- **CSS3** - Styling with gradients and effects
- **JavaScript (Vanilla)** - Pure JS, no frameworks
- **Canvas 2D API** - Graphics rendering

### Game Features

1. **Ball Physics**
   - Constant velocity with direction vectors
   - Reflection off walls and paddles
   - Speed capping to prevent acceleration runaway
   - Spin mechanics based on hit position

2. **Collision Detection**
   - Rectangle-circle collision for paddles
   - Boundary checking for walls
   - Auto-reset on scoring

3. **AI Algorithm**
   - Tracks ball position
   - Intelligent movement with reaction delay
   - Difficulty scaling via deadzone
   - Beatable but challenging

4. **Input System**
   - Keyboard events (Arrow keys)
   - Mouse movement tracking
   - Dual control support

---

## 🎨 Customization

### Change Ball Speed:
Edit `script.js`:
```javascript
const BASE_BALL_SPEED = 5;      // Initial speed (increase = faster)
const MAX_BALL_SPEED = BASE_BALL_SPEED * 1.8;  // Speed limit
```

### Change AI Difficulty:
Edit `script.js`:
```javascript
const AI_DEADZONE = 35;      // Larger = Slower reaction (easier to beat)
const AI_SPEED_FACTOR = 0.8; // Smaller = Slower AI movement
```

### Change Colors:
Edit `styles.css`:
```css
#667eea  /* Primary blue color */
#764ba2  /* Secondary purple color */
```

### Change Canvas Size:
Edit `index.html`:
```html
<canvas id="gameCanvas" width="800" height="400"></canvas>
```

---

## 🌐 Browser Compatibility

| Browser | Status |
|---------|--------|
| Chrome | ✅ Full Support |
| Firefox | ✅ Full Support |
| Safari | ✅ Full Support |
| Edge | ✅ Full Support |
| IE 11 | ⚠️ Limited |
| Mobile | ✅ Full Support |

---

## 🐛 Troubleshooting

### Game doesn't load:
- ✓ Make sure all 3 files are in same folder
- ✓ Try opening in Chrome or Firefox
- ✓ Check browser console (F12 → Console)

### Paddle doesn't respond:
- ✓ Click inside the game canvas first
- ✓ Try arrow keys instead of mouse
- ✓ Refresh the page (Ctrl+R or Cmd+R)

### Ball moves too fast:
- ✓ Reduce `BASE_BALL_SPEED` in script.js
- ✓ Reduce `MAX_BALL_SPEED` limit

### AI is too difficult:
- ✓ Increase `AI_DEADZONE` value
- ✓ Decrease `AI_SPEED_FACTOR` value
- ✓ Both changes make AI slower/easier

---

## 💡 Tips to Win

1. ✨ Position paddle at center initially
2. ✨ Use paddle edges to angle ball
3. ✨ Predict ball trajectory
4. ✨ Move early and react quickly
5. ✨ Practice your timing!

---

## 📝 License

MIT License - Free to use, modify, and share!

---

## 🎮 Have Fun Playing!

Enjoy this classic arcade game! May the best player win! 🏓🎮
