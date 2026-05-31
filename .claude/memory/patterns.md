# Patterns

## Component
- Functional only, props inline or above
- forwardRef for input-like components
- Max 200 lines — extract if larger

## Page template
export default function PageName() {
  // state, derived, handlers
  return <div className="space-y-4"><h1 className="font-display text-3xl text-brand-900">Title</h1>...</div>;
}

## New route
1. src/pages/NewPage.tsx
2. lazy import in src/App.tsx
3. <Route> in App.tsx
4. Nav item in src/components/layout/Navbar.tsx

## Components
- Button: variant(primary|secondary|ghost|danger), size(sm|md|lg), fullWidth, isLoading
- Card: padded prop (default true)
- Badge: label, variant(green|amber|red|blue|gray), dot
- Avatar: initials, size(sm|md|lg)
- StatCard: label, value, sub, icon
