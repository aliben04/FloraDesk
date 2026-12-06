# FloraDesk — Plant Inventory Management System

FloraDesk is a responsive plant inventory management dashboard built with HTML5, Tailwind CSS, and vanilla JavaScript (ES Modules). It helps nursery and plant shop managers track botanical stock, monitor inventory value, manage plant records against a local REST API, and check local weather conditions for plant care.

## Screenshot

![Screenshot](./img/Capture%20d’écran_6-12-2026_121535_127.0.0.1.jpeg)

## Features

- **Dashboard KPI Cards**: Displays in-stock plant references (`quantity > 0`), total unit quantity, total inventory valuation in `DH`, and total catalog count in the sidebar.
- **Plant Inventory Grid & Pagination**: Fetches and renders plant cards (9 items per page) from `json-server` (`db.json`), displaying each plant's image, category badge, common name, scientific name, light exposure, stock quantity, and unit price in `DH`, with Previous/Next pagination controls.
- **Search, Category Filter & Sorting**:
  - Debounced (`1000 ms`) search by plant name (`name_like` for 2+ characters).
  - Category filtering across `Plante d'intérieur`, `Succulente`, `Aromatique`, `Plante ornementale`, and `Arbre fruitier`.
  - Sorting by name (A–Z / Z–A), stock quantity (high–low / low–high), and unit price (high–low / low–high).
- **CRUD Operations & Form Validation**:
  - Add new plants (`POST /plants`) and edit existing entries (`GET /plants/:id`, `PUT /plants/:id`) through the catalog form.
  - Client-side validation for plant name, scientific name, duplicate names, category, exposure, quantity, price, and `https://` image URLs (`.png`, `.jpg`/`.jpeg`, `.webp`, `.gif`).
  - Delete confirmation modal (`Cancel` / `Delete`) connected to `DELETE /plants/:id`.
- **Live Weather Widget & Loading/Error States**:
  - Debounced (`500 ms`) city search fetching temperature, weather summary, wind speed, precipitation, timezone, and daily forecast summary from the Meteosource API.
  - Restores the last saved city from `localStorage` on page load.
  - Dedicated loading spinners and inline error messages for both the weather widget and the plant inventory grid.

## Technologies

- **HTML5**: Semantic layout (`index.html`)
- **Tailwind CSS v4** (`tailwindcss` & `@tailwindcss/cli` `^4.3.5`): Utility-first responsive styling compiled from `style/input.css` to `style/output.css`
- **Vanilla JavaScript (ES Modules)**: Modular application logic (`src/main.js`, `src/ui.js`, `src/validation.js`, `src/localStorage.js`, `src/service/api.js`)
- **JSON Server** (`^0.17.4`): Local mock REST API powered by `db.json`
- **Meteosource API**: Weather forecast data by city name
- **Font Awesome** (`7.3.1`), inline SVGs, and **Google Fonts** (`Plus Jakarta Sans`)

## Project Structure

```text
FloraDesk/
├── index.html
├── db.json
├── package.json
├── style/
│   ├── input.css
│   └── output.css
└── src/
    ├── main.js
    ├── ui.js
    ├── validation.js
    ├── localStorage.js
    └── service/
        └── api.js
```

## How to Run the Project

1. **Clone the repository**

   ```bash
   git clone https://github.com/aliben04/FloraDesk.git
   cd FloraDesk
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the JSON Server API** (runs on port `3000`)

   ```bash
   npm run api
   ```

4. **Launch the front-end**

   Open `index.html` through a local HTTP server (for example, the **Live Server** extension in VS Code, or `npx serve .`), because ES Modules (`<script type="module" src="src/main.js">`) require HTTP/HTTPS rather than opening the file directly via `file://`.

5. *(Optional)* **Recompile Tailwind CSS after style edits**

   ```bash
   npx @tailwindcss/cli -i ./style/input.css -o ./style/output.css
   ```

## Live Demo

[Live Demo](https://github.com/aliben04/FloraDesk.git)
