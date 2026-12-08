# IPL Match Tickets (React)

A Vite + React introduction project that rebuilds part of the IPL booking UI
with reusable JSX components, props, and state.

## Run locally

```sh
npm install
npm run dev
```

## Components and interactions

- `Navbar` renders the site navigation.
- `Hero` renders the welcome section and a link to the match list.
- `MatchCard` receives match data and selection callbacks as props.
- `App` maps over the match data and uses React state to show the selected
  fixture in the selection summary.
