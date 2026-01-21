# Auth Store Implementation

## Task: Create auth.store.ts and update all files to use it

### Steps:
- [x] 1. Create `frontend/src/stores/auth.store.ts` - In-memory token storage (Pinia)
- [x] 2. Update `frontend/src/router/index.ts` - Use auth store for auth checks
- [x] 3. Update `frontend/src/views/Login.vue` - Use auth.store for login
- [ ] 4. Update `frontend/src/views/Signup.vue` - Update to use auth store pattern (not needed - no token stored)
- [ ] 5. Test the implementation

## Notes:
- Token stored in-memory only (Pinia reactive state)
- No localStorage/sessionStorage - tokens lost on refresh
- Trade-off: Better security, less convenience

## Files Created/Modified:
1. `frontend/src/stores/auth.store.ts` - NEW (auth store with login/logout actions)
2. `frontend/src/router/index.ts` - MODIFIED (uses authStore.isAuthenticated)
3. `frontend/src/views/Login.vue` - MODIFIED (uses authStore.login())

