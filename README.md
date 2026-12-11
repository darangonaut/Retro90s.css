# Retro90s.css 🎨

A nostalgic CSS framework that brings back the glory days of 1990s web design. Perfect for creating retro-styled websites, throwback projects, or just having fun with web aesthetics from the dial-up era.

## ✨ Features

- **Authentic 90s Design Elements**
  - Blinking text animations
  - Marquee scrolling text
  - 3D beveled buttons with inset/outset effects
  - Rainbow horizontal rules
  - Visitor counters with green monospace digits
  - "Under Construction" banners

- **Classic Typography**
  - Comic Sans MS titles with colorful text shadows
  - Times New Roman body text
  - Blue underlined hyperlinks (purple when visited) via `.retro-link`
  - Courier New for form inputs (`.retro-input`, `.retro-textarea`)

- **Retro Components**
  - Table layouts with alternating row colors
  - Guestbook-style forms (combine `.retro-input` / `.retro-textarea` with `.retro-bg-gradient`)
  - Webring navigation buttons
  - Badge animations (spinning, bouncing, pulsing)
  - Starry night backgrounds
  - Ridge/groove/inset borders
  - Navigation bar with retro buttons
  - Tabs with switchable content (requires retro90s.js)
  - Windows 95-style modal dialogs (requires retro90s.js)
  - Chunky segmented progress bars

- **Ready-to-Use Classes**
  - Layout utilities (text alignment, margins)
  - Multiple background styles
  - Form elements styled like Windows 95
  - Animated effects

## 🚀 Quick Start

### Using a CDN (easiest)

Drop these into your page — no build step, no dependencies. `retro90s.js` is **optional** and only needed for tabs and modals.

```html
<!-- Latest (handy for prototyping) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/darangonaut/Retro90s.css/retro90s.css">
<script src="https://cdn.jsdelivr.net/gh/darangonaut/Retro90s.css/retro90s.js" defer></script>

<!-- Or pin a version (recommended) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/darangonaut/Retro90s.css@v1.2.0/retro90s.css">
```

### Manual

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <link rel="stylesheet" href="retro90s.css">
</head>
<body>
    <div class="retro-container">
        <h1 class="retro-title">Welcome to 1999!</h1>
        <button class="retro-button">Click Me!</button>
    </div>
    <script src="retro90s.js"></script>
</body>
</html>
```

## 📦 Main Classes

### Typography
- `.retro-title` - Comic Sans title with colorful shadow
- `.retro-heading` - Blue underlined heading
- `.retro-text` - Standard body text
- `.retro-blink` - Blinking animation (like good old `<blink>` tag)
- `.retro-comic` - Comic Sans MS font override
- `a.retro-link` - Blue underlined link (purple when visited, red on hover)

### Components
- `.retro-button` - 3D beveled button
- `.retro-table` - 90s-style data table
- `.retro-marquee` - Scrolling text banner
- `.retro-counter` - Visitor counter display
- `.retro-badge` - Animated badge (NEW!, HOT!, COOL!)
- `.retro-hr` - Rainbow horizontal rule
- `.retro-construction` - Under construction banner
- `.retro-progress` / `.retro-progress-bar` - Chunky Windows 95 progress bar
- `.retro-modal-overlay` / `.retro-modal` - Windows 95-style dialog box (requires retro90s.js)

### Containers
- `.retro-container` - Main content wrapper with ridge border
- `.retro-box` - Content box with groove border
- `.retro-frame` - Inset frame container

### Animations
- `.retro-spin` - Endless rotation
- `.retro-bounce` - Bouncing up and down

### Utilities
- `.text-left`, `.text-center`, `.text-right` - Text alignment
- `.mt-20`, `.mb-20`, `.my-20` - 20px top / bottom / vertical margin

### Backgrounds
- `.retro-bg-stars` - Starry night background
- `.retro-bg-gradient` - Magenta to cyan gradient

### Forms
- `.retro-input` - Text input with inset border
- `.retro-textarea` - Textarea element
- `.retro-webring` - Webring navigation component

### Navigation
- `.retro-nav` - Horizontal navigation bar with beveled buttons

### Tabs
- `.retro-tabs` - Tab bar with selectable tabs
- `.retro-tab` - Individual tab element (link it to a panel with `data-tab="panel-id"`)
- `.retro-tab-content` - Associated tab content panel (shown/hidden via retro90s.js)

Tabs are keyboard-accessible out of the box (Arrow keys, Home/End, Enter/Space) and `retro90s.js` wires up every `.retro-tabs` group on the page automatically — no per-page setup.

## 🎯 Usage Examples

### Blinking Text
```html
<p class="retro-blink">NEW CONTENT ADDED!</p>
```

### Marquee Banner
```html
<div class="retro-marquee">
    <div class="retro-marquee-content">
        ★ Welcome to my homepage! ★
    </div>
</div>
```

### 3D Button
```html
<button class="retro-button">Enter Site</button>
```

### Visitor Counter
```html
<div class="retro-counter">000042069</div>
```

### Data Table
```html
<table class="retro-table">
    <thead>
        <tr>
            <th>Name</th>
            <th>Category</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>GeoCities</td>
            <td>Hosting</td>
        </tr>
    </tbody>
</table>
```

### Navigation Bar
```html
<nav class="retro-nav">
    <a href="#">Home</a>
    <a href="#">Docs</a>
    <a href="#">Gallery</a>
    <a href="#">Contact</a>
</nav>
```

### Tabs with JavaScript
Point each tab at its panel with `data-tab`. The script hides inactive panels for you — no inline `display` styles needed.

```html
<div class="retro-tabs">
    <div class="retro-tab active" data-tab="tab-overview">Overview</div>
    <div class="retro-tab" data-tab="tab-examples">Examples</div>
    <div class="retro-tab" data-tab="tab-changelog">Changelog</div>
</div>

<div id="tab-overview" class="retro-tab-content">Overview content...</div>
<div id="tab-examples" class="retro-tab-content">Examples content...</div>
<div id="tab-changelog" class="retro-tab-content">Changelog content...</div>

<script src="retro90s.js"></script>
```

Without `data-tab`, tabs are matched by order to the `.retro-tab-content` panels that follow the tab bar in the same parent element (up to the next `.retro-tabs`), so several tab groups on one page stay independent.

### Progress Bar
```html
<div class="retro-progress">
    <div class="retro-progress-bar" style="width: 65%;"></div>
</div>
```

### Modal Dialog (Windows 95 style)
A button with `data-modal-open` opens it; the title-bar `×`, any `data-modal-close`, `Esc`, or an overlay click closes it. While it is open, keyboard focus stays inside the dialog and the rest of the page is made `inert`.

```html
<button class="retro-button" data-modal-open="my-modal">Open Dialog</button>

<div class="retro-modal-overlay" id="my-modal" hidden>
    <div class="retro-modal" role="dialog" aria-modal="true">
        <div class="retro-modal-titlebar">
            <span>System Message</span>
            <button class="retro-modal-close" aria-label="Close">×</button>
        </div>
        <div class="retro-modal-body">
            <p>This program has performed an illegal operation.</p>
            <button class="retro-button" data-modal-close>OK</button>
        </div>
    </div>
</div>

<script src="retro90s.js"></script>
```

## 🌈 Color Palette

The framework uses authentic 90s web colors:
- Windows 95 gray: `#c0c0c0`
- Netscape blue: `#0000ff`
- Visited purple: `#800080`
- Matrix green: `#00ff00`
- Hot magenta: `#ff00ff`
- Electric cyan: `#00ffff`

## 🎨 Design Philosophy

Retro90s.css embraces the aesthetic chaos of early web design:
- Tables for layout (ironically, of course)
- Bright, clashing colors
- Comic Sans MS typography
- Animated GIF-inspired effects
- Windows 95 UI elements
- GeoCities-era decorations

## 📱 Browser Support

Works best in modern browsers that support CSS animations and flexbox. Ironically more compatible than actual 90s websites!

- Chrome/Edge ✓
- Firefox ✓
- Safari ✓
- Opera ✓

**Accessibility:** all the looping effects (blink, marquee, spin, bounce, pulse) are switched off automatically for visitors who set `prefers-reduced-motion`, and tabs/modals are fully keyboard-operable. The nostalgia is opt-out.

## 🤝 Contributing

Feel free to submit issues and pull requests! Let's make the web retro again.

## 📜 License

MIT License - Use it, abuse it, make terrible websites with it!

## 🙏 Acknowledgments

Inspired by:
- GeoCities
- Netscape Navigator
- Windows 95/98
- ICQ
- Webring culture
- The golden age of personal homepages

---

**Best viewed at 800x600 resolution** 🖥️

Made with ❤️ and Comic Sans MS
