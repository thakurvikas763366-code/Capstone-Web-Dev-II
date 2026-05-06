# CodePlayground 🚀

A multi-file coding playground built with React and Vite.
Edit HTML, CSS, and JavaScript separately and preview everything in one place.

---

## 🧩 Overview

Work with three files:

* index.html
* styles.css
* app.js

All files are combined and rendered live inside the browser.

---

## ✨ Features

* Multi-file editing (HTML, CSS, JS)
* Live preview rendering
* Clean UI
* Dark mode support

---

## 🛠️ Tech Stack

* React
* Vite
* Tailwind CSS

---

## 📁 Project Structure

```
src/
├── pages/
│   └── Playground.jsx
├── editor/
│   ├── CodeEditor.jsx
│   ├── FileBrowser.jsx
│   └── PreviewPanel.jsx
├── layout/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   └── Header.jsx
├── contexts/
│   └── ThemeContext.jsx
└── ui/
    └── DarkModeToggle.jsx
```

---

## ⚙️ How It Works

The app generates a single document:

```html
<style>/* CSS */</style>
<!-- HTML -->
<script>/* JS */</script>
```

Rendered using:

```js
srcDoc={generatedCode}
```

---

## 🚀 Getting Started

```bash
git clone https://github.com/your-username/codeplayground.git
cd codeplayground
npm install
npm run dev
```

---

## 📌 Notes

* Designed for simplicity
* Supports basic HTML, CSS, and JS execution
* No module bundling or React execution in preview
