# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Task management mobile app built with Expo and React Native using TypeScript.

## Development Commands

```bash
# Install dependencies
bun install

# Start development server
bun start
# or
npx expo start

# Run on specific platform
npx expo start --ios
npx expo start --android

# Lint
bun run lint

# Type check
bunx tsc --noEmit
```

## Architecture

### Routing
Uses Expo Router with file-based routing. Tab navigation is in `app/(tabs)/`.

### State Management
- `contexts/TaskContext.tsx` - Global task state using React Context

### Data Layer
- `utils/storage.ts` - AsyncStorage persistence
- `types/task.ts` - TypeScript type definitions

### UI
- `constants/colors.ts` - Theme colors
- `utils/date.ts` - Date formatting utilities
