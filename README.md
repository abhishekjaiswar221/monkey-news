# NewsMonkey 🐵

A daily news briefing app built with React and Vite. Browse top headlines across Home, Business, Health, Science, Technology, Entertainment, and Sports, with infinite scroll and a live loading bar.

Powered by the [NewsAPI](https://newsapi.org/) top-headlines endpoint.

## Tech stack

- [React 18](https://react.dev/) + [React Router](https://reactrouter.com/)
- [Vite](https://vitejs.dev/) (with `@vitejs/plugin-react-swc`)
- [Bootstrap 5](https://getbootstrap.com/) grid/utilities, with a custom design system in `src/index.css`
- [react-infinite-scroll-component](https://www.npmjs.com/package/react-infinite-scroll-component) and [react-top-loading-bar](https://www.npmjs.com/package/react-top-loading-bar)

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and add your NewsAPI key:

   ```bash
   cp .env.example .env
   ```

   ```
   VITE_NEWS_API_KEY=your_newsapi_key_here
   ```

   Get a free key at [newsapi.org](https://newsapi.org/register). Never commit your real `.env` file or paste your key into source code/comments — `.env` is already gitignored.

3. Run the dev server:

   ```bash
   npm run start
   ```

   The app runs at `http://localhost:5173` by default.

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run start`   | Start the Vite dev server            |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Project structure

```
src/
├── App.jsx                 # Router setup and top-level layout
├── index.css                # Design tokens and global/component styles
├── components/
│   ├── Navbar.jsx           # Sticky top navigation with category links
│   ├── News.jsx              # Fetches and lists headlines for a category
│   ├── NewsItems.jsx         # Individual headline card
│   ├── Spinner.jsx           # Loading indicator
│   └── Footer.jsx            # Page footer
```

## Status

NewsMonkey is a work in progress — the core browsing experience works, but it's still evolving. Feel free to open issues or PRs.

Known limitations / not yet implemented:

- No search or keyword filtering
- No dark mode
- Country is hardcoded to `us` for every category
- No automated tests

---

Made with ❤️ by the Abhishek Jaiswar.
