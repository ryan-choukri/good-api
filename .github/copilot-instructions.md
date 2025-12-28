# AI Assistant Instructions for good-api

## Project Overview

This is a minimal Express.js API server that acts as a RequestBin-style webhook receiver. The project uses ES modules (`"type": "module"` in package.json) and is designed for development simplicity with hot-reload capabilities.

## Architecture & Key Components

### Core Structure

- **Entry Point**: [src/index.js](src/index.js) - Single-file Express server setup
- **Dependencies**: Express.js for server, CORS for cross-origin requests
- **Module System**: ES modules (import/export syntax)

### Key Endpoints

- `GET /` - Health check endpoint returning "🔥 Express backend running"
- `POST /contact` - Main webhook endpoint that logs and echoes back received data

## Development Workflow

### Essential Commands

```bash
npm run dev     # Start with nodemon hot-reload (primary development command)
npm start       # Production start with node
```

### Project Conventions

- **Logging Pattern**: Console logs use emoji prefixes (🔥, 📩, 🚀) for visual clarity
- **Response Format**: JSON responses follow `{ success: boolean, received: object }` pattern
- **Port**: Fixed to 3000 (hardcoded in index.js)
- **Middleware Order**: CORS → express.json() → routes

## Code Patterns & Standards

### Response Handling

Always return structured JSON responses:

```javascript
res.json({
  success: true,
  received: req.body,
});
```

### Logging Convention

Use emoji-prefixed console.log for different event types:

- 🔥 for server status
- 📩 for incoming requests
- 🚀 for startup messages

### ES Module Usage

- Use `import`/`export` syntax throughout
- No CommonJS (`require`) patterns

## Integration Points

- **CORS**: Enabled for all origins (development-focused)
- **JSON Parsing**: Automatic body parsing for POST requests
- **No Database**: All data is ephemeral (logged to console only)

## Development Notes

- This is a webhook receiver/testing tool, not a full API
- No authentication or validation implemented
- Single-file architecture - avoid breaking into modules unless significantly expanding
- Hot-reload via nodemon is the primary development experience

## When Adding Features

- Maintain the simple logging approach for new endpoints
- Keep JSON response structure consistent
- Add new routes directly in index.js unless complexity requires refactoring
- Consider environment variables for configuration if adding persistence or external services
