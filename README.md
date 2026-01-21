# Odyssey Monorepo

A versioned assets management system built with Convex, featuring an admin panel and a demo app.

## Live Demo

**[hal.lgandecki.net](https://hal.lgandecki.net/)**

![HAL 9000 Music Player](docs/screenshot.webp)

## Prerequisites

- [Bun](https://bun.sh/)

## Quick Start

### 1. Install Dependencies

```bash
bun install
```

### 2. Set Up Convex

Run the Convex development server. On first run, this will prompt you to create a new project:

```bash
bunx convex dev
```

Follow the prompts to:
- Log in to Convex (or create an account)
- Create a new project or link to an existing one

### 3. Run Setup

This generates an admin key, prompts for your admin email, and configures Convex automatically:

```bash
bun run setup
```

### 4. Download Music Files (Optional)

If you want to use the demo music files:

```bash
bun run download:music
```

This downloads the music files to the `music/` folder.

### 5. Start Development

Run all services (Convex, Admin UI, and Odyssey App):

```bash
bun run dev
```

This starts:
- **Convex** - Backend sync
- **Admin UI** - http://localhost:3001/admin
- **Odyssey App** - http://localhost:5173

> **Note:** If ports 5173 or 3001 are already in use, check the console for the correct links

## Upload Music to Admin

1. Open the Admin UI at http://localhost:3001/admin
2. Sign up/sign in with the email you configured in `ADMIN_EMAILS`
3. Create a folder called `odyssey-music`
4. Drag and drop the MP3 files from the `music/` folder into the admin panel

## Project Structure

```
odyssey-monorepo/
├── apps/
│   ├── admin-ui/       # Next.js admin panel for managing assets
│   └── odyssey-app/    # Vite + React demo application
├── convex/             # Convex backend (schema, functions, auth)
├── music/              # Downloaded music files
└── package.json        # Root workspace configuration
```

## Apps

### Admin UI (`apps/admin-ui`)

A generic versioned asset management panel built with Next.js. Features:
- Folder-based organization
- Drag-and-drop uploads
- Version history for all assets
- Image/video/audio previews

### Odyssey App (`apps/odyssey-app`)

A demo application showcasing the versioned assets system.

## Development Commands

```bash
# Initial setup (run once after linking Convex)
bun run setup

# Run everything
bun run dev

# Run individual services
bun run dev:convex    # Just Convex
bun run dev:admin     # Just Admin UI
bun run dev:app       # Just Odyssey App

# Download music files
bun run download:music

# Linting
bun run lint
bun run lint:fix
```

## Troubleshooting

### "useSyncExternalStoreWithSelector" error

If you see this error, clear the Vite cache and reinstall:

```bash
rm -rf apps/odyssey-app/node_modules/.vite node_modules/.vite
bun install
```

### Port already in use

If port 5173 is taken, the Odyssey App will automatically use the next available port. Check the terminal output for the actual URL.

### Auth not working

Make sure:
1. You've run `bun run setup` after linking the Convex project
2. You're signing in with the exact email you entered during setup
