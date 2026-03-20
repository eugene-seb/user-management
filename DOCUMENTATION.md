# User Management — Enterprise Angular 20 Reference Implementation

> A production-grade reference application demonstrating Angular 20 enterprise
> architecture, signal-based state management, role-based access control, and
> modern UI patterns with PrimeNG + TailwindCSS.

---

## Table of Contents

1. [Tech Stack & Versions](#1-tech-stack--versions)
2. [Project Structure](#2-project-structure)
3. [Architecture Diagram](#3-architecture-diagram)
4. [Layer Responsibilities & Dependency Rules](#4-layer-responsibilities--dependency-rules)
5. [Angular 20 Best Practices](#5-angular-20-best-practices)
6. [State Management Pattern](#6-state-management-pattern)
7. [HTTP Infrastructure](#7-http-infrastructure)
8. [Authentication & RBAC](#8-authentication--rbac)
9. [Routing Strategy](#9-routing-strategy)
10. [UI & Theming](#10-ui--theming)
11. [Performance Optimizations](#11-performance-optimizations)
12. [Dark Mode](#12-dark-mode)
13. [Mock API](#13-mock-api)
14. [Feature Catalogue](#14-feature-catalogue)

---

## 1. Tech Stack & Versions

| Package | Version | Role |
|---|---|---|
| `@angular/core` | 20.3.17 | Framework core |
| `@angular/cli` | 20.3.19 | Toolchain & scaffolding |
| `@angular/forms` | 20.3.17 | Reactive forms |
| `@angular/router` | 20.3.17 | Client-side routing |
| `primeng` | 20.4.0 | UI component library |
| `tailwindcss` | 4.2.1 | Utility-first CSS |
| `rxjs` | 7.8.0 | Reactive programming |
| `typescript` | 5.9.2 | Type safety |
| `zone.js` | 0.15.0 | Change detection |
| `json-server` | 1.0.0-beta.12 | Mock REST API |
| `concurrently` | 9.2.1 | Parallel dev scripts |

> `@primeng/themes` is bundled inside `primeng` at v20+.
> `@tailwindcss/vite` is bundled inside `tailwindcss` at v4+.

---

## 2. Project Structure

```
src/
└── app/
    ├── core/                         # Global singleton infrastructure
    │   ├── auth/
    │   │   ├── auth.service.ts       # Login, logout, JWT simulation
    │   │   ├── auth.guard.ts         # Protects authenticated routes
    │   │   ├── auth.interceptor.ts   # Attaches JWT to every request
    │   │   └── auth.model.ts         # AuthUser, LoginRequest types
    │   ├── guards/
    │   │   ├── role.guard.ts         # Admin vs Viewer RBAC guard
    │   │   └── no-auth.guard.ts      # Redirects logged-in users from /login
    │   ├── interceptors/
    │   │   ├── auth.interceptor.ts   # Injects Authorization header
    │   │   ├── error.interceptor.ts  # Global HTTP error handling
    │   │   └── logging.interceptor.ts# Logs all HTTP requests with timing
    │   ├── services/
    │   │   ├── api.service.ts        # Base HTTP wrapper (get/post/put/patch/delete)
    │   │   └── theme.service.ts      # Dark mode signal + localStorage persistence
    │   ├── models/
    │   │   └── api-response.model.ts # Generic API envelope types
    │   ├── tokens/
    │   │   └── app-config.token.ts   # InjectionToken<AppConfig>
    │   └── config/
    │       └── app.config.model.ts   # AppConfig interface (apiUrl)
    │
    ├── shared/                       # Reusable, dumb UI — no business logic
    │   ├── components/
    │   │   ├── page-header/          # Title + subtitle shell
    │   │   └── confirm-dialog/       # PrimeNG confirm dialog wrapper
    │   ├── directives/
    │   │   └── has-role.directive.ts # *hasRole="'admin'" structural directive
    │   ├── pipes/
    │   │   └── user-status.pipe.ts   # Maps status → label + severity
    │   └── types/
    │       └── pagination.types.ts   # PaginationParams, PagedResult<T>
    │
    ├── layout/
    │   ├── main-layout/
    │   │   ├── main-layout.component.ts    # Shell: sidebar + topbar + outlet
    │   │   ├── main-layout.routes.ts       # Children: dashboard, users
    │   │   ├── sidebar/
    │   │   │   └── sidebar.component.ts    # Collapsible nav, RBAC-aware
    │   │   └── topbar/
    │   │       └── topbar.component.ts     # Search, status, dark toggle, user
    │   └── auth-layout/
    │       ├── auth-layout.component.ts    # Centered card shell
    │       └── auth-layout.routes.ts       # Children: login
    │
    └── features/
        ├── auth/
        │   ├── pages/
        │   │   └── login.page.ts           # Reactive login form
        │   └── routes.ts
        │
        ├── dashboard/
        │   ├── components/
        │   │   ├── stat-card/              # KPI card (single + split value)
        │   │   ├── growth-chart/           # Chart.js line chart
        │   │   └── role-chart/             # Chart.js donut chart
        │   ├── models/
        │   │   └── dashboard.model.ts
        │   ├── pages/
        │   │   └── dashboard.page.ts       # Overview page
        │   ├── store/
        │   │   └── dashboard.store.ts      # Signal store, computes stats
        │   └── routes.ts
        │
        └── users/
            ├── components/
            │   ├── user-table/             # PrimeNG table, skeleton, RBAC actions
            │   ├── user-form/              # Shared create/edit reactive form
            │   └── user-status-badge/      # Active/Inactive PrimeNG tag
            ├── models/
            │   └── user.model.ts           # User, CreateUserDto, UpdateUserDto, UserFilters
            ├── pages/
            │   ├── user-list.page.ts       # Paginated table + filters
            │   ├── user-create.page.ts     # Create form page
            │   └── user-detail.page.ts     # Edit form page
            ├── services/
            │   └── user.service.ts         # CRUD via ApiService
            ├── store/
            │   └── user.store.ts           # Signal store, all user state
            └── routes.ts
```

---

## 3. Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     Browser / Router                     │
└────────────────────────┬────────────────────────────────┘
                         │
          ┌──────────────▼───────────────┐
          │         app.routes.ts         │
          │  /login → AuthLayout          │
          │  /      → MainLayout          │
          └──────────────┬───────────────┘
                         │
       ┌─────────────────▼──────────────────┐
       │            Layout Layer             │
       │  ┌──────────┐    ┌──────────────┐  │
       │  │ AuthLayout│    │  MainLayout  │  │
       │  │  /login   │    │  /dashboard  │  │
       │  └──────────┘    │  /users      │  │
       │                  └──────────────┘  │
       └─────────────────┬──────────────────┘
                         │
       ┌─────────────────▼──────────────────┐
       │           Features Layer            │
       │  ┌──────────┐  ┌────────────────┐  │
       │  │   Auth   │  │   Dashboard    │  │
       │  │  Feature │  │    Feature     │  │
       │  └──────────┘  └────────────────┘  │
       │         ┌──────────────┐            │
       │         │    Users     │            │
       │         │   Feature    │            │
       │         └──────────────┘            │
       └─────────────────┬──────────────────┘
                         │
       ┌─────────────────▼──────────────────┐
       │            Shared Layer             │
       │   PageHeader · ConfirmDialog        │
       │   HasRoleDirective · StatusPipe     │
       │   PaginationTypes                   │
       └─────────────────┬──────────────────┘
                         │
       ┌─────────────────▼──────────────────┐
       │             Core Layer              │
       │  ApiService    ThemeService         │
       │  AuthService   AuthGuard            │
       │  RoleGuard     NoAuthGuard          │
       │  AuthInterceptor                    │
       │  ErrorInterceptor                   │
       │  LoggingInterceptor                 │
       │  APP_CONFIG Token                   │
       └─────────────────┬──────────────────┘
                         │
       ┌─────────────────▼──────────────────┐
       │           HTTP / json-server        │
       │      localhost:3000 (REST API)      │
       └────────────────────────────────────┘
```

---

## 4. Layer Responsibilities & Dependency Rules

The architecture enforces a strict **one-way dependency flow**:

```
features  →  shared  →  core  →  (nobody)
layout    →  shared  →  core
```

### Rules

| Rule | Detail |
|---|---|
| `core` imports nobody | Core has zero imports from features, shared, or layout |
| `shared` imports only core | Shared can inject core services (e.g. AuthService in HasRoleDirective) |
| `features` import core + shared | Features use ApiService, guards, shared components |
| `layout` imports core + shared | Layout uses AuthService, ThemeService, shared components |
| Features never import each other | Dashboard uses UserService but not UserStore or pages |

### Layer definitions

**Core** — Singleton, application-wide infrastructure. Provided in root.
Everything in core is available globally without explicit import in providers.

**Shared** — Reusable, presentational UI. Must be stateless and contain
no API calls or business logic. Only presentation logic and utilities.

**Layout** — Application shell. Manages routing outlets, sidebar, topbar.
Not a feature — never contains business logic.

**Features** — Self-contained business domains. Each feature owns its
own pages, components, service, store, models, and routes.

---

## 5. Angular 20 Best Practices

### Standalone components throughout

Every component, directive, and pipe in this project is standalone.
There are zero `NgModule` declarations. This eliminates module boilerplate,
enables better tree-shaking, and makes lazy loading trivial.

```ts
@Component({
  standalone: true,     // always present
  imports: [...],       // explicit, traceable dependencies
})
```

### Signal-based inputs and outputs

All components use the Angular 20 signal-based `input()` and `output()` API
instead of `@Input()` and `@Output()` decorators.

```ts
// Old decorator style — avoided
@Input() user!: User;
@Output() formSubmit = new EventEmitter<CreateUserDto>();

// Angular 20 signal style — used throughout
readonly user      = input<User | null>(null);
readonly formSubmit = output<CreateUserDto>();
```

Benefits: inputs are readonly signals, composable with `computed()`,
and outputs are type-safe without `EventEmitter`.

### Route parameter binding via signal inputs

Angular 20's `withComponentInputBinding()` router feature allows route
`:id` params to bind directly as component inputs — no `ActivatedRoute`
injection required.

```ts
// app.config.ts
provideRouter(routes, withComponentInputBinding())

// user-detail.page.ts
readonly id = input.required<string>(); // bound from route :id automatically
```

### OnPush change detection everywhere

Every component declares `ChangeDetectionStrategy.OnPush`. Combined with
signals, this means Angular only checks a component when its signal inputs
change — never on every browser event.

```ts
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### Functional guards and interceptors

All guards and interceptors use the modern functional API introduced in
Angular 15+ and now the only recommended approach in Angular 20.

```ts
// Functional guard — no class, no implements
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.isLoggedIn() ? true : inject(Router).createUrlTree(['/login']);
};

// Functional interceptor
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).getToken();
  return next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` }}) : req);
};
```

### inject() over constructor injection

All services use `inject()` at the field level rather than constructor
parameter injection. This is cleaner, works in functional contexts
(guards, interceptors), and is the Angular 20 recommended pattern.

```ts
// Old style — avoided
constructor(private auth: AuthService) {}

// Angular 20 style — used throughout
private readonly auth = inject(AuthService);
```

### Control flow syntax (@if, @for, @switch)

The new built-in control flow syntax replaces `*ngIf`, `*ngFor`, and
`*ngSwitch` directives. It is faster, type-safe, and eliminates the
need to import `CommonModule` or `NgIf`/`NgFor`.

```html
@if (store.loading()) {
  <p-skeleton />
} @else {
  <app-user-table [users]="store.users()" />
}

@for (item of items(); track item.id) {
  <app-stat-card [value]="item.value" />
}
```

### InjectionToken for configuration

App-wide configuration is provided via a typed `InjectionToken` rather
than environment files or magic strings.

```ts
export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

// provided in app.config.ts
{ provide: APP_CONFIG, useValue: { apiUrl: 'http://localhost:3000' } }

// consumed anywhere
private readonly config = inject(APP_CONFIG);
```

---

## 6. State Management Pattern

This project uses **layered signal-based state management** with no
third-party state library.

```
Component local state  →  signal() / computed() directly in component
Feature state          →  @Injectable() store scoped to page component
Global state           →  AuthService, ThemeService (providedIn: 'root')
```

### Feature Store pattern

Each feature owns a single `@Injectable()` store class that:
- Holds a single `signal<State>` atom
- Exposes `computed()` selectors (never the raw signal)
- Exposes action methods that update state and call services
- Is provided at the **page component level** (not root) to scope its lifecycle

```ts
@Injectable()          // no providedIn — scoped per component
export class UserStore {
  private readonly _state = signal<UserStoreState>(INITIAL_STATE);

  // Selectors — read only, derived
  readonly users   = computed(() => this._state().result.data);
  readonly loading = computed(() => this._state().loading);

  // Actions — the only way to mutate state
  loadUsers(): void {
    this._patch({ loading: true });
    this.userService.getUsers().subscribe({
      next: result => this._patch({ result, loading: false }),
      error: err   => this._patch({ loading: false, error: err.message })
    });
  }

  // Single patch helper — immutable update
  private _patch(partial: Partial<UserStoreState>): void {
    this._state.update(s => ({ ...s, ...partial }));
  }
}
```

### Scoping the store to the page

```ts
@Component({
  providers: [UserStore]   // store is created and destroyed with this component
})
export class UserListPage {
  readonly store = inject(UserStore);
}
```

This means each page gets its own fresh store instance. No stale state
leaks between route navigations.

### State shape

Each store uses a single typed state interface:

```ts
interface UserStoreState {
  result:       PagedResult<User>;
  selectedUser: User | null;
  loading:      boolean;
  saving:       boolean;
  error:        string | null;
  page:         number;
  perPage:      number;
  filters:      UserFilters;
}
```

A single `_patch()` method performs immutable partial updates, keeping
state transitions predictable and easy to trace.

---

## 7. HTTP Infrastructure

All HTTP communication flows through a single `ApiService` base wrapper.
Feature services never inject `HttpClient` directly.

```
Feature Service  →  ApiService  →  HttpClient  →  json-server
```

### ApiService

Wraps `HttpClient` with typed generics and base URL resolution from
`APP_CONFIG`. Supports query params via a `Record<string, string | number>`
argument that maps cleanly to `HttpParams`.

```ts
get<T>(path: string, params?: Record<string, string | number>): Observable<T>
post<T>(path: string, body: unknown): Observable<T>
put<T>(path: string, body: unknown): Observable<T>
patch<T>(path: string, body: unknown): Observable<T>
delete<T>(path: string): Observable<T>
```

### Interceptor chain

Interceptors are registered in order in `app.config.ts`:

```
Request  →  LoggingInterceptor  →  AuthInterceptor  →  ErrorInterceptor  →  Server
Response ←  LoggingInterceptor  ←  AuthInterceptor  ←  ErrorInterceptor  ←  Server
```

| Interceptor | Responsibility |
|---|---|
| `LoggingInterceptor` | Logs method + URL on request, elapsed time + status on response |
| `AuthInterceptor` | Attaches `Authorization: Bearer <token>` header if token exists |
| `ErrorInterceptor` | Handles 401 (redirect to login), 403, 404, 500 centrally |

---

## 8. Authentication & RBAC

### Authentication flow

```
LoginPage  →  AuthService.login()  →  ApiService.get('auth', {email, password})
           ←  AuthUser + fakeJWT  ←  json-server /auth collection
           →  localStorage (token + user)
           →  Router.navigate('/dashboard')
```

`AuthService` exposes three computed signals consumed across the entire app:

```ts
readonly currentUser = signal<AuthUser | null>(...)   // rehydrated from localStorage
readonly isLoggedIn  = computed(() => currentUser() !== null)
readonly isAdmin     = computed(() => currentUser()?.role === 'admin')
```

### Guards

| Guard | Purpose |
|---|---|
| `authGuard` | Redirects unauthenticated users to `/login` |
| `noAuthGuard` | Redirects authenticated users away from `/login` |
| `roleGuard` | Checks `route.data.role` against current user's role |

### Template-level RBAC

The `HasRoleDirective` is a structural directive that shows or hides
elements based on the current user's role without any route involvement.

```html
<!-- Only admins see this -->
<p-button *hasRole="'admin'" label="Delete" />

<!-- Only admins see the Create User nav item -->
<a *hasRole="'admin'" routerLink="/users/create">Create User</a>
```

Admins always pass role checks — `user.role === requiredRole || user.role === 'admin'`.

---

## 9. Routing Strategy

### Structure

```ts
// Root routes
/login       →  AuthLayoutComponent  (noAuthGuard)
/            →  MainLayoutComponent  (authGuard)
  /dashboard →  DashboardPage        (lazy)
  /users     →  UserListPage         (lazy)
  /users/create  →  UserCreatePage   (lazy, roleGuard: admin)
  /users/:id     →  UserDetailPage   (lazy)
```

### Lazy loading

Every feature uses `loadComponent` or `loadChildren`. Nothing is eagerly
loaded except the two layout shells. This produces small initial bundles
and defers feature code until the user navigates to it.

```ts
{
  path: 'users',
  loadChildren: () =>
    import('../../features/users/routes').then(r => r.USERS_ROUTES)
}
```

### Route-level RBAC

The create user route is protected at the route level in addition to
the template level — defence in depth.

```ts
{
  path: 'create',
  loadComponent: () => import('./pages/user-create.page').then(c => c.UserCreatePage),
  data: { role: 'admin' },
  canActivate: [roleGuard]
}
```

---

## 10. UI & Theming

### PrimeNG 20 with Aura preset

PrimeNG is configured with the Aura design preset and dark mode wired to
the `.dark` CSS class on `<html>`.

```ts
providePrimeNG({
  theme: {
    preset: Aura,
    options: { darkModeSelector: '.dark' }
  }
})
```

### TailwindCSS v4

TailwindCSS v4 uses a CSS-first configuration. No `tailwind.config.js`
file is needed. Dark mode is wired via a custom variant:

```scss
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

This makes `dark:` variants activate whenever the `.dark` class exists
on any ancestor element — perfectly matching PrimeNG's darkModeSelector.

### PrimeNG internal style overrides

PrimeNG components render their own internal DOM. To apply dark mode
styles to PrimeNG table internals, Tailwind's arbitrary selector variant
is used without touching global CSS:

```html
<div class="
  dark:[&_.p-datatable-tbody_tr]:bg-gray-900
  dark:[&_.p-datatable-thead_th]:bg-gray-800
">
```

### Component design decisions

| Component | Design choice |
|---|---|
| `StatCardComponent` | Accepts either a single `value` or `splitValues[]` for the Role Split card |
| `UserFormComponent` | Single form shared between create and edit — pre-fills from `user` input |
| `UserTableComponent` | Skeleton loader instead of spinner for better perceived performance |
| `ConfirmDialogComponent` | Wraps PrimeNG ConfirmDialog and exposes a `Promise<boolean>` API |

---

## 11. Performance Optimizations

### OnPush change detection

Every component in the project uses `ChangeDetectionStrategy.OnPush`.
Angular skips change detection for a component unless one of its signal
inputs changes, an `async` pipe emits, or the component explicitly marks
itself dirty. Combined with signals this gives near-zero unnecessary renders.

### Signal-based reactivity

Signals replace `BehaviorSubject` + `async` pipe patterns. They are:
- Synchronous (no async overhead)
- Automatically tracked by Angular's renderer
- Composable via `computed()` with lazy evaluation and memoization

### TrackBy in @for loops

All `@for` loops use `track` with a unique identifier to prevent Angular
from re-rendering unchanged DOM nodes during list updates.

```html
@for (item of navItems; track item.route) { ... }
@for (user of users(); track user.id) { ... }
```

### Lazy-loaded routes

All features are lazy-loaded. The initial bundle contains only the
router, layout shells, and core services. Feature code is fetched
on demand.

### Pure pipes

`UserStatusPipe` is declared `pure: true` (the default). Angular only
re-evaluates it when its input reference changes, not on every render cycle.

---

## 12. Dark Mode

Dark mode is implemented as a signal-based service that:

1. Reads the user's saved preference from `localStorage` on startup
2. Applies or removes the `.dark` class on `document.documentElement`
3. Uses `effect()` to react to signal changes automatically
4. Persists the new preference on every toggle

```ts
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly _isDark = signal<boolean>(
    localStorage.getItem('theme_preference') === 'dark'
  );

  readonly isDark  = this._isDark.asReadonly();
  readonly icon    = computed(() => this._isDark() ? 'pi pi-sun' : 'pi pi-moon');
  readonly tooltip = computed(() => this._isDark() ? 'Light mode' : 'Dark mode');

  constructor() {
    effect(() => {
      document.documentElement.classList.toggle('dark', this._isDark());
    });
  }

  toggle(): void {
    this._isDark.update(v => !v);
    localStorage.setItem('theme_preference', this._isDark() ? 'dark' : 'light');
  }
}
```

PrimeNG's Aura preset handles its own internal dark theming automatically
when the `.dark` class is present, requiring no manual PrimeNG overrides
for most components.

---

## 13. Mock API

`json-server` v1 provides a full REST API from a single `db.json` file.

### Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/users` | List users (supports pagination + filtering) |
| `GET` | `/users/:id` | Get single user |
| `POST` | `/users` | Create user |
| `PATCH` | `/users/:id` | Update user |
| `DELETE` | `/users/:id` | Delete user |
| `GET` | `/auth` | Login simulation (query by email + password) |

### Pagination

json-server v1 uses `_page` and `_per_page` query params and returns:

```json
{
  "data":  [...],
  "items": 5,
  "pages": 1,
  "first": 1,
  "last":  1,
  "prev":  null,
  "next":  null
}
```

`UserService` maps this envelope to the app's own `PagedResult<T>` type.

### Starting the API

```bash
npm run api       # json-server only on :3000
npm run dev       # json-server + Angular dev server concurrently
```

---

## 14. Feature Catalogue

### Auth feature

| File | Description |
|---|---|
| `login.page.ts` | Reactive form with email + password validation |
| `routes.ts` | `AUTH_ROUTES` lazy loaded under `AuthLayout` |

Demo credentials:

| Email | Password | Role |
|---|---|---|
| admin@demo.com | admin123 | Admin |
| viewer@demo.com | viewer123 | Viewer |

### Dashboard feature

| File | Description |
|---|---|
| `dashboard.page.ts` | Overview page with stat cards + charts |
| `dashboard.store.ts` | Computes stats from user data, holds growth data |
| `stat-card.component.ts` | KPI card — single value or split value mode |
| `growth-chart.component.ts` | Chart.js line chart via PrimeNG `p-chart` |
| `role-chart.component.ts` | Chart.js donut chart with center label + legend |

### Users feature

| File | Description |
|---|---|
| `user-list.page.ts` | Paginated table with role + status filters |
| `user-create.page.ts` | Create user form — admin only |
| `user-detail.page.ts` | Edit user form — pre-filled from route param |
| `user-table.component.ts` | PrimeNG table with skeleton loader + RBAC actions |
| `user-form.component.ts` | Shared reactive form for create and edit |
| `user-status-badge.component.ts` | Active/Inactive PrimeNG tag |
| `user.service.ts` | Full CRUD via ApiService |
| `user.store.ts` | Signal store — all user state + toast notifications |

---

*Generated for User Management — Enterprise Angular 20 Reference Implementation*
*Stack: Angular 20.3 · PrimeNG 20.4 · TailwindCSS 4.2 · TypeScript 5.9*
