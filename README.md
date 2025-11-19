# Shipping Box

Calculate the shipping cost for boxes leaving India for Sweden, China, Brazil, and Australia. The application follows a lightweight MVC-inspired structure where presentation (views/components) and domain logic (context, services, utilities) stay decoupled.

## Tech Stack
- React 19 + modern JavaScript (ESM) + Vite
- React Router for view-level navigation
- Context + reducer for local state management
- LocalStorage-backed service layer acting as the save/list APIs

## Getting Started
1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Create environment file**  
   The UI reads configuration from `.env`. Create the file in the project root and add:
   ```bash
   VITE_BOXES_STORAGE_KEY=shipping_boxes_store
   VITE_API_BASE_URL=/api/boxes
   ```
   Update the values to match your deployment needs.
3. **Run the development server**
   ```bash
   npm run dev
   ```
   Visit the printed URL (usually http://localhost:5173).
4. **Build for production**
   ```bash
   npm run build
   npm run preview # optional, serves the production bundle locally
   ```

## Application Structure
```
src/
  components/     Reusable presentation-only building blocks
  constants/      Destination multipliers + option helpers
  context/        BoxProvider with reducer-driven state management
  services/       LocalStorage-backed API facade (save/list endpoints)
  utils/          Cross-cutting helpers (currency + color handling)
  views/          Page-level containers wired to the router
```

### Data Flow
- `BoxForm` publishes valid submissions through `BoxProvider.saveBox`.
- The provider persists to `boxService`, which simulates `/save` and `/list` endpoints and caches data in LocalStorage.
- `BoxTable` consumes the provider to render the calculated cost, colour swatches, and destination metadata.

## Validation & UX Rules
- Receiver name, weight, colour, and destination are mandatory.
- Negative weight input resets to zero and surfaces an inline error.
- Shipping cost is recalculated every time based on the destination multiplier.
- The layout is responsive and the navbar lets users toggle between the Add and View routes.

## Scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server with React Fast Refresh |
| `npm run build` | Generate the production bundle |
| `npm run preview` | Preview the production bundle locally |
| `npm run lint` | Run ESLint across the codebase |
