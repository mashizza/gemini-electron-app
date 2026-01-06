# Gemini Chat App

A modern desktop application for chatting with Google's Gemini AI, built with Electron and Webpack.

## Features

- ✨ **Beautiful UI** - Clean, dark-themed interface with smooth animations
- 🔐 **Secure** - API key stored in local `.env` file
- ⚡ **Real-time Chat** - Fast responses from Gemini 2.5 Flash model
- 🎨 **LESS Styling** - Modular, maintainable styles with variables and mixins
- 🔥 **Hot Reload** - Instant updates during development
- 🛠️ **Modern Stack** - Electron 39 + Webpack + Electron Forge

## Prerequisites

- Node.js 16+ and npm
- Google Gemini API key ([Get one free](https://makersuite.google.com/app/apikey))

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Key

Create a `.env` file in the root directory:

```env
GEMINI_API_KEY=your_api_key_here
```

Or copy the example file:

```bash
cp .env.example .env
# Then edit .env and add your API key
```

### 3. Run the App

```bash
npm start
```

The app will launch with DevTools open for debugging.

## Development

### Available Scripts

- `npm start` - Start the app in development mode with hot reload
- `npm run package` - Package the app for distribution
- `npm run make` - Create distributable packages for your platform

### Project Structure

```
gemini-chat-app/
├── src/
│   ├── main.js              # Electron main process
│   ├── preload.js           # Secure IPC bridge
│   ├── renderer.js          # Frontend logic
│   ├── index.html           # UI template
│   └── styles/              # LESS stylesheets
│       ├── main.less        # Main entry point
│       ├── variables.less   # Color & spacing variables
│       ├── mixins.less      # Reusable LESS mixins
│       ├── base.less        # Base styles & reset
│       ├── components.less  # UI component styles
│       └── animations.less  # Keyframe animations
├── forge.config.js          # Electron Forge configuration
├── webpack.*.config.js      # Webpack configurations
└── .env                     # Environment variables (gitignored)
```

### Styling with LESS

The app uses LESS for maintainable, modular CSS. Edit files in `src/styles/`:

- **Variables** - Colors, spacing, fonts in `variables.less`
- **Mixins** - Reusable patterns in `mixins.less`
- **Components** - UI components in `components.less`

Webpack automatically compiles LESS to CSS with hot reload.

### Modifying the UI

1. Edit LESS files in `src/styles/`
2. Changes apply instantly with webpack hot reload
3. Use browser DevTools to inspect and test styles

## Keyboard Shortcuts

- **Enter** - Send message
- **Shift + Enter** - New line in textarea
- **Cmd/Ctrl + Q** - Quit application
- **Cmd/Ctrl + Z/X/C/V** - Undo/Cut/Copy/Paste

## API Configuration

The app uses the Gemini 2.5 Flash model by default. To change the model, edit `src/main.js`:

```javascript
const response = await ai.models.generateContent({
  model: 'gemini-2.5-flash', // Change this
  contents: prompt
});
```

Available models:
- `gemini-2.5-flash` - Fast, efficient (default)
- `gemini-2.5-pro` - More capable, slower
- `gemini-1.5-flash` - Previous generation

## Building for Production

### Package the App

```bash
npm run package
```

This creates an unpackaged application in the `out` directory.

### Create Installers

```bash
npm run make
```

This creates platform-specific installers:
- **macOS**: `.dmg` and `.zip`
- **Windows**: `.exe` installer
- **Linux**: `.deb` and `.rpm`

## Troubleshooting

### Port Already in Use

If you see `EADDRINUSE: address already in use :::3005`:

1. Change the port in `forge.config.js`:
   ```javascript
   port: 3006, // Use a different port
   ```

2. Or kill the process using that port:
   ```bash
   lsof -ti:3005 | xargs kill -9
   ```

### API Key Not Working

- Verify your `.env` file exists in the project root
- Check the API key is valid at [Google AI Studio](https://makersuite.google.com/app/apikey)
- Ensure the `.env` file has no extra quotes or spaces:
  ```env
  GEMINI_API_KEY=AIza...
  ```

### Webpack Build Errors

If webpack fails to compile:

1. Clear the build cache:
   ```bash
   rm -rf .webpack
   ```

2. Reinstall dependencies:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

### DevTools Console Errors

Errors like `Autofill.enable failed` are harmless Chrome DevTools warnings and don't affect functionality.

## Technologies

- **[Electron](https://electronjs.org)** 39 - Desktop app framework
- **[Electron Forge](https://electronforge.io)** - Build tooling
- **[Webpack](https://webpack.js.org)** 5 - Module bundler
- **[LESS](https://lesscss.org)** - CSS preprocessor
- **[@google/genai](https://www.npmjs.com/package/@google/genai)** - Gemini API SDK
- **[dotenv](https://www.npmjs.com/package/dotenv)** - Environment variables

## Security

- API keys are stored in `.env` and never committed to version control
- Context isolation enabled in renderer process
- Node integration disabled for security
- Content Security Policy enforced

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Support

- [Google Gemini API Documentation](https://ai.google.dev/docs)
- [Electron Documentation](https://electronjs.org/docs)
- [Report Issues](https://github.com/yourusername/gemini-chat-app/issues)
