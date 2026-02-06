# Kanishk's AI Assistant Chrome Extension

A powerful Chrome extension that brings intelligent tab management, voice commands, and workspace organization to your browsing experience.

## Features

### 🎙️ Voice Commands
- **Prioritize Tabs** - Organize tabs by importance
- **Close Duplicates** - Remove duplicate tabs automatically
- **Group Similar** - Organize tabs into logical groups
- **Sort A→Z** - Alphabetically sort tabs
- **Search Web** - Perform web searches directly

### 💼 Workspace Manager
- **Save Workspaces** - Save your current window's tab configuration with a custom name
- **Open Workspaces** - Restore saved workspaces in a new window
- **Delete Workspaces** - Remove saved workspace configurations
- **Local Storage** - All workspaces are stored locally in your browser

### 🤖 AI Assistant Chat
- Chat interface for responses
- Text-to-speech feedback for assistant replies
- Clean, intuitive interface

## Installation

### Prerequisites
- Google Chrome browser

### Steps

1. **Clone or Download** this repository
   ```bash
   git clone https://github.com/yourusername/ChromeExtention.git
   cd ChromeExtention
   ```

2. **Load the Extension** in Chrome
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in the top right corner)
   - Click **Load unpacked**
   - Select the `Chrome Extention` folder from this project

3. **Verify Installation**
   - You should see "Kanishk's AI Assistant" in your extensions menu
   - Click the extension icon to open the popup

## Usage

### Keyboard Shortcut
- **Windows/Linux**: `Ctrl+Shift+K`
- **Mac**: `Cmd+Shift+K`

### Tab Management
1. Click any button to perform the corresponding action:
   - Prioritize Tabs
   - Close Duplicates
   - Group Similar
   - Sort A→Z

2. Use the search bar to search the web

### Workspace Management
1. **Save a Workspace**:
   - Enter a name in the "Workspace name" input field
   - Click the **Save** button
   - Current window tabs are saved

2. **Open a Workspace**:
   - Select a workspace from the dropdown
   - Click the **Open** button
   - Tabs open in a new window

3. **Delete a Workspace**:
   - Select a workspace from the dropdown
   - Click the **Delete** button

## Technical Details

### Manifest Version
- **Manifest V3** - Latest Chrome extension standard

### Permissions Used
- `tabs` - Access to tab management
- `storage` - Store workspace data locally
- `tabGroups` - Organize tabs into groups
- `activeTab` - Interact with the active tab

### Architecture
- **background.js** - Service worker handling background tasks
- **popup.js** - Frontend logic for the popup interface
- **popup.html** - UI structure
- **popup.css** - Styling

### API Support
- **Web Speech API** - Voice command recognition (when available)
  - Falls back to text input if speech recognition is unavailable

## Version
**1.0.6** - Manifest V3

## Configuration

### Custom Icons (Optional)
To add custom icons to the extension:
1. Create an `icons/` folder in the project root
2. Add PNG images (16x16, 48x48, 128x128 recommended)
3. Update `manifest.json` with icon references:
   ```json
   "icons": {
     "16": "icons/icon-16.png",
     "48": "icons/icon-48.png",
     "128": "icons/icon-128.png"
   }
   ```

## Troubleshooting

### Voice Commands Not Working
- Ensure your browser has permission to access the microphone
- Web Speech API may not be available in all browsers
- Try using the text input and buttons as alternatives

### Workspaces Not Saving
- Check if browser storage is enabled
- Clear browser cache and try again
- Ensure you have adequate storage space

### Extension Not Loading
- Verify you're loading the correct folder path
- Make sure all files are in place (`manifest.json`, `popup.html`, etc.)
- Reload the extension (click the reload icon on the extensions page)

## Browser Support
- **Chrome** 90+ (Manifest V3 support required)
- **Edge** 90+ (Chromium-based)
- **Brave** and other Chromium browsers with V3 support

## Project Structure
```
Chrome Extention/
├── manifest.json          # Extension configuration
├── popup.html            # UI structure
├── popup.css             # Styling
├── scripts/
│   ├── background.js     # Service worker logic
│   └── popup.js          # Popup interaction logic
├── styles/
│   └── popup.css         # CSS styling
└── README.md             # This file
```

## Contributing
Feel free to fork this project and submit pull requests for any improvements!

## License
This project is open source and available under the [MIT License](LICENSE).

## Support
For issues, feature requests, or questions, please open an issue on GitHub.

---

**Kanishk's AI Assistant** - Making tab management intelligent, one command at a time.
