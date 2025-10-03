# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a mobile-first leaderboard web app for tracking shared activities (gym, etc.) between friends. Built for a short competition with an extremely lean tech stack.

**Tech Stack:**
- Next.js 15 (App Router)
- React 18 with TypeScript
- Tailwind CSS for styling
- Target: Supabase/Firebase for backend (not yet integrated)

## Development Commands

```bash
# Start development server (default: http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Architecture

**Next.js App Router Structure:**
- `app/layout.tsx` - Root layout with metadata and global styles
- `app/page.tsx` - Home page with leaderboard and activity logging sections
- `app/globals.css` - Tailwind imports and global styles

**Path Aliases:**
- `@/*` maps to project root (e.g., `@/app`, `@/components`)

## Planned Features (Not Yet Implemented)

1. Supabase integration for database/auth
2. Activity logging with scoring algorithm
3. Real-time leaderboard updates
4. Image/voice input for logging scores (OpenAI Vision API or Web Speech API)

## Key Constraints

- Keep tech stack minimal (no unnecessary dependencies)
- Mobile-first responsive design
- Fast iteration for competition timeline
