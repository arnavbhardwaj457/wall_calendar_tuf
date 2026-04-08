# wall_calendar_tuf

Dynamic wall calendar application built with Next.js and TypeScript.

## Project Overview

This repository contains an interactive wall calendar app with:

- Month-based calendar navigation
- Date range selection
- Notes support
- Responsive layout
- Month-themed visuals

Main app source is located in `wall-calendar/`.

## Run Locally

1. Open a terminal in `wall-calendar/`
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open:

```text
http://localhost:3000
```

## Tech Stack

- Next.js
- TypeScript
- CSS modules / global styles

## Repository Structure

- `wall-calendar/app` - Next.js app router pages and layout
- `wall-calendar/components` - UI components
- `wall-calendar/hooks` - React hooks for calendar/date/notes logic
- `wall-calendar/lib` - utility helpers and theme/image mapping
- `wall-calendar/styles` - component-level styles
