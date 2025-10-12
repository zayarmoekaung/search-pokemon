# Search Pokémon

A modern Pokédex-inspired web app built with Next.js and Apollo Client.

> **Note:** This is a code test project.

## Highlights

- **Pokédex-inspired UI**  
  Clean, responsive interface for searching and viewing Pokémon details.

- **Search, Results, and History**  
  - Search for any Pokémon by name.
  - View detailed results instantly.
  - See your search history and revisit previous Pokémon.

- **Offline-Friendly (Local Cache)**  
  - Previously visited Pokémon and pages are cached in local storage.
  - Access cached Pokémon data even when offline.
  - _Note: Full PWA support may not work correctly and hasn't been fully tested yet._

- **Deep-Linkable URLs**  
  - Each Pokémon can be accessed directly via query parameters in the URL.
  - Shareable links for every Pokémon.

- **Modular Components**  
  - `SearchInput`: Search bar for Pokémon names.
  - `PokemonResult`: Displays Pokémon details.
  - `History`: Shows your search history.
  - `LoadingPage`: Loading indicator for data fetching.
  - And more, for easy maintenance and extension.

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**  
   Visit [http://localhost:3000](http://localhost:3000)

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [Apollo Client](https://www.apollographql.com/docs/react/)
- [TypeScript](https://www.typescriptlang.org/)

## Project Structure

- `/app` — Next.js app directory (pages, layout, etc)
- `/components` — Modular React components
- `/graphql` — GraphQL queries
- `/lib` — Apollo Client setup
- `/types` — TypeScript types

## Deployment

Deploy easily on [Vercel](https://vercel.com/).
