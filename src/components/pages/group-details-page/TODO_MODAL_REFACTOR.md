# Group Details Page - Modal Refactoring Plan

## Objective
Refactor inline delete group modal and leave group modal into reusable components following existing patterns.

## Information Gathered

### Current State
- `GroupDetails.page.vue` contains inline modals for:
  - Delete Group (lines ~285-311)
  - Leave Group (lines ~313-330)
- Both modals share similar structure:
  - Backdrop overlay
  - Modal content with warning text
  - Cancel and confirm buttons
  - Loading state handling

### Existing Component Patterns
- Located in `_components/` directory
- Use `<Teleport to="body">` for proper z-index layering
- Props: `isOpen`, `loading`, and entity-specific props
- Emits: `close`, `submit`/`delete`
- Backdrop with `@click.self="close"` handler
- Consistent Tailwind CSS styling
- Watch `isOpen` prop to reset form state

## Plan

### Step 1: Create DeleteGroupModal.vue
- Location: `frontend/src/components/pages/group-details-page/_components/DeleteGroupModal.vue`
- Props: `isOpen`, `groupId`, `groupName`, `loading`
- Emits: `close`, `delete`
- Features:
  - Teleport to body
  - Red accent color scheme (destructive action)
  - Warning about irreversible action
  - Confirmation button with loading state

### Step 2: Create LeaveGroupModal.vue
- Location: `frontend/src/components/pages/group-details-page/_components/LeaveGroupModal.vue`
- Props: `isOpen`, `groupId`, `groupName`, `loading`
- Emits: `close`, `leave`
- Features:
  - Teleport to body
  - Orange accent color scheme (warning action)
  - Warning about needing re-invite to rejoin
  - Confirmation button with loading state

### Step 3: Update GroupDetails.page.vue
- Remove inline modal HTML (lines ~285-330)
- Import new modal components
- Add modal components to template with props
- Update `handleDeleteGroup` to emit to new component
- Update `handleLeaveGroup` to emit to new component

## Dependent Files to be Edited
1. `frontend/src/components/pages/group-details-page/_components/DeleteGroupModal.vue` (NEW)
2. `frontend/src/components/pages/group-details-page/_components/LeaveGroupModal.vue` (NEW)
3. `frontend/src/components/pages/group-details-page/GroupDetails.page.vue` (UPDATE)

## Followup Steps
- No additional installations needed
- No build required (Vue SFCs are compiled by Vite)
- Test the modals by running the dev server

## Implementation Status
- [x] Create DeleteGroupModal.vue
- [x] Create LeaveGroupModal.vue
- [x] Update GroupDetails.page.vue

