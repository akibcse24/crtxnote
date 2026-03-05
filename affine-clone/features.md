# AFFiNE Clone - Feature Tracking Matrix

## Core Setup
- [x] Project Initialization (Vite, React, TypeScript)
- [x] State Management (Jotai)
- [x] Block Editor Framework (BlockSuite native integration)
- [x] Full TypeScript Data Models (User, Workspace, Document, etc)
- [x] Backend Sink Interface Setup (Firestore + Cloudflare R2 structure)

## Page Mode (Block Editor)
- [x] `/` Slash Commands Menu Native UI
- [x] Rich Text Paragraphs
- [x] Headings (H1-H6)
- [x] Bullet Lists
- [x] Numbered Lists
- [x] Task/Checkbox Lists
- [x] Toggles/Accordion Lists
- [x] Blockquote & Callouts
- [x] Code Blocks
- [x] Dividers
- [ ] Tables (Requires complex block extension)
- [ ] Database/Kanban (Requires specialized views block extension)
- [ ] Media Uploads (Hooked to R2 interface, UI needed)

## Edgeless Mode (Infinite Canvas)
- [x] Canvas Native Engine Initialization
- [x] Bottom Floating Toolbar UI
- [x] Pan/Zoom controls
- [x] Select / Multi-Select Tool
- [x] Basic Shapes (Rectangle, Circle, Triangle, Diamond, Line)
- [x] Text Frames
- [x] Sticky Notes (Supported natively by blocksuite `affine:note`)
- [ ] Advanced Flowchart Shapes (Custom SVG node extension required)
- [ ] Connector Auto-Routing (Straight, Curved, Orthogonal native support mapped)
- [ ] Frame Presentations
- [ ] Minimap View
- [ ] Canvas Grid Snapping Options

## User Interface & Layout Shell
- [x] Left Sidebar (Collapsible with smooth animation)
- [x] Navigation Links (Home, Workspace Docs, Trash, Settings)
- [x] Top Bar (Context-aware path routing)
- [x] Mode Toggle (Page vs Edgeless Switch)
- [x] Share/Export menu structure
- [x] Complete Color Theme mapped to exact HEX values in Tailwind Config

## AI Assistant Layer (Placeholder)
- [x] Slide-in right panel UI
- [x] Simulated Chat flow interface
- [x] Context actions mapped (Summarize, Mindmap, Auto-Layout)

## Collaboration & Sync
- [x] SyncManager architectural pattern integrated
- [x] YJS abstract connection prepared
- [ ] Real-time cursor multiplayer implementation (requires live backend)
