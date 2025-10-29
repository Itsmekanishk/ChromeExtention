Kanishk AI Assistant - Chrome Extension (Manifest V3)

Files:
- manifest.json
- popup.html
- styles/popup.css
- scripts/popup.js
- scripts/background.js

Load the extension:
1) Open Chrome and go to chrome://extensions/
2) Toggle on Developer mode (top right)
3) Click "Load unpacked" and select this folder: /Users/kanishkdongardive/Desktop/Chrome Extention

Optional keyboard shortcut:
- Ctrl+Shift+K (Windows/Linux) or Cmd+Shift+K (Mac)

Features:
- Voice command button: prioritize tabs, close duplicates, group similar, sort A→Z, search web, save/open/delete workspaces.
- Workspace manager: save current window tabs, open a saved set in a new window, delete saved sets.
- Chat area: shows responses and speaks them back.

Notes:
- Speech recognition uses the browser's Web Speech API (webkitSpeechRecognition). If unavailable, use buttons/text.
- Icons are not included. You may add PNGs under an `icons/` folder and wire them in manifest if desired.
