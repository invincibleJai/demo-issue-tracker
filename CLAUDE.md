# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A minimal kanban-style issue tracker built with Next.js 15 and React 19. Issues are stored in-memory and reset on server restart (not production-ready persistence).

## Development Commands

```bash
# Install dependencies
bun install

# Start dev server (http://localhost:3000)
bun run dev

# Type checking
bun run typecheck

# Build for production
bun run build

# Start production server
bun run start
```

## Architecture

### Data Flow

1. **In-Memory Store** (`lib/store.ts`): Singleton `IssueStore` class backed by a `Map<string, Issue>`. Persists across Next.js hot-reloads in dev via `globalThis` but resets on server restart.

2. **API Layer** (`app/api/`): Next.js route handlers that delegate to the store singleton. All routes assume JSON payloads.

3. **Client State** (`components/Board.tsx`): React state mirrors server data. Optimistic updates happen during drag operations, then sync to server via API on `dragEnd`.

### State Management Pattern

- Issues are fetched once on mount
- Local state (`useState`) manages the board in `Board.tsx`
- `byStatus` memo groups issues by column
- Drag handlers update local state optimistically, then call API to persist
- When status changes, the store auto-assigns `order` as the next available index in the target column

### Drag and Drop

Uses `@dnd-kit` with:
- `closestCorners` collision detection
- `PointerSensor` with 4px activation threshold (prevents accidental drags)
- `onDragOver`: optimistic UI update when crossing column boundaries
- `onDragEnd`: reorder within column using `arrayMove`, then persist via `PUT /api/columns/:status/reorder`

### Key Types

- `Status`: `"backlog" | "todo" | "in_progress" | "done"`
- `Issue`: `{ id, title, description, status, order, createdAt }`
- Order is a per-column integer; reordering recalculates all indices in that column

## API Reference

- `GET /api/issues` — list all issues
- `POST /api/issues` — create; body: `{ title: string, description?: string, status?: Status }`
- `PATCH /api/issues/:id` — update; body: `{ title?, description?, status?, order? }`
- `DELETE /api/issues/:id` — delete issue
- `PUT /api/columns/:status/reorder` — reorder column; body: `{ orderedIds: string[] }`

## File Structure

```
app/
  api/issues/          # CRUD routes
  api/columns/         # Reorder route
  layout.tsx           # Root layout
  page.tsx             # Home page (renders Board)
components/
  Board.tsx            # Main kanban board with DnD context
  Column.tsx           # Droppable column container
  IssueCard.tsx        # Draggable issue card
lib/
  store.ts             # In-memory issue store (singleton)
  types.ts             # TypeScript types and status definitions
```

## Important Constraints

- **No database**: Data lives in `IssueStore` instance. Server restart clears all issues (except seed data).
- **No authentication**: Single-user assumed.
- **Order management**: When moving an issue to a new status without explicit `order`, the store assigns `nextOrder(status)` automatically. The client must send the full `orderedIds` array when reordering within a column.
- **Hot-reload persistence**: The store survives Next.js dev hot-reloads via `globalThis.__issueStore`, but only in development.
