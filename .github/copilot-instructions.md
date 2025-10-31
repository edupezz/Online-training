# Keirus Admin - AI Assistant Guide

## Project Overview
Keirus Admin is a React-based admin panel built with Vite, TypeScript, and Material-UI for managing learning content and courses. The application follows a component-based architecture with context-driven state management.

## Key Architecture Patterns

### Authentication & Authorization
- Authentication flow uses `AuthContext` (`src/context/AuthContext/index.tsx`)
- Protected routes managed through `RouterProtector` component
- Login state persisted in localStorage, cleared on logout
- API calls require CSRF token obtained via `/admin/login`

### State Management
- Context-based state management with multiple specialized contexts:
  - `AuthContext`: User authentication state
  - `LayoutContext`: UI layout visibility and scroll controls
  - `TableContext`: Reusable table component state
  - `ObservableContext`: Intersection observer utilities
  - `EditorContext`: Course/lesson content editor state

### Component Structure
- Atomic design pattern (`src/ui/`):
  - atoms/: Base components (Button, Input, etc.)
  - molecules/: Compound components
  - organisms/: Complex components
  - templates/: Page layouts
  - pages/: Full page components

### API Integration
- Axios-based HTTP client (`src/services/http-client.ts`)
- Service-based API calls organized by domain
- React Query for data fetching and caching

## Common Workflows

### Content Editing
```typescript
// Course editing flow example:
const CourseEdit = () => {
  const save = useCourseStore((state) => state.save);
  const { toogleLayoutVisibilite } = useLayoutContext();
  // Layout visibility toggled on mount
  useLayoutEffect(() => {
    toogleLayoutVisibilite(false)();
  }, []);
}
```

### Table Components
```typescript
// Reusable table pattern:
<TableDefault
  headers={headers}
  data={data}
  customHeaders={customHeaders}
  customTableCells={customTableCells}
  tableCellStyles={styles}
/>
```

## Project Structure
- `/src/assets/`: Static assets (icons, images)
- `/src/context/`: React context definitions
- `/src/hooks/`: Custom React hooks
- `/src/lib/`: Reusable libraries
- `/src/models/`: TypeScript interfaces/types
- `/src/services/`: API services
- `/src/ui/`: UI components
- `/src/utils/`: Utility functions

## Development Workflow
1. Run dev server: `yarn dev`
2. Build: `yarn build`
3. Required host entry: `127.0.0.1 admin.staging.keirusglobal.com`
4. Access at: `https://admin.staging.keirusglobal.com:3000/`

## Environment Variables
- `VITE_API_URL`: Base API URL
- `VITE_URL_CSRF`: CSRF token endpoint
- `VITE_LERN_PORTAL`: Learn center redirect URL
- `VITE_API_MEDIA`: Media API base URL
- `APP_HOST`: App hostname

## Best Practices
1. Use provided hooks for common patterns:
   - `useAuth()` for authentication
   - `useLayoutContext()` for layout control
   - `useToggle()` for boolean state
   - `useHandlerError()` for error handling
2. Follow atomic design pattern for new UI components
3. Implement protected routes through `RouterProtector`
4. Use type-safe API services with proper TypeScript interfaces