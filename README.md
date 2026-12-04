<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/media/banner-light.svg">
    <img alt="Edge 1. React and TypeScript fundamentals, one small component at a time." src="docs/media/banner-light.svg" width="880">
  </picture>
</p>

<p align="center">
  Practice exercises for the basics of React with TypeScript: function components, typed props, children, nesting, conditional rendering and the <code>useState</code> hook. Each idea lives in its own small component.
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-15181c?style=flat-square">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6-15181c?style=flat-square">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-15181c?style=flat-square">
  <img alt="TanStack Router" src="https://img.shields.io/badge/TanStack-Router-0284c7?style=flat-square">
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-15181c?style=flat-square"></a>
</p>

## What each component practises

| Component | Concept |
|---|---|
| [`WelcomeComponent`](edge1/src/components/WelcomeComponent.tsx), [`ButtonComponent`](edge1/src/components/ButtonComponent.tsx) | The simplest function components |
| [`HelloComponent`](edge1/src/components/HelloComponent.tsx) | Composing components inside each other |
| [`NestedComponent`](edge1/src/components/nested-component/NestedComponent.tsx), [`ChildComponent`](edge1/src/components/nested-component/ChildComponent.tsx) | Nesting and a child component in its own folder |
| [`Greeting`](edge1/src/components/Greeting.tsx) | Props with a TypeScript interface, including optional `children` |
| [`UserStatus`](edge1/src/components/UserStatus.tsx) | Conditional rendering from a boolean prop |
| [`UserList`](edge1/src/components/UserList.tsx) | Reusing one component with different props, and passing a component as `children` |
| [`HookUseState`](edge1/src/components/HookUseState.tsx) | `useState`: a counter with add, subtract, reset and double |

[`App.tsx`](edge1/src/App.tsx) puts them all on one page, served at `/` through a TanStack Router file route.

## Run it

You need Node.js 20 or newer, or Bun.

```sh
git clone https://github.com/SamisDone/Edge-1---IO35.git
cd Edge-1---IO35/edge1
npm install        # or: bun install
npm run dev
```

## License

[MIT](LICENSE)
