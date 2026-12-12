# Coffee Admin

A React single page application: an administrator portal for the fictional store **Coffee R Us**. The admin can browse, search, add, edit and delete coffees. Data lives in a simulated backend (`db.json`) served by json-server.

## Features
- Landing page with store info loaded from the backend
- Product list with live search by name, origin or description
- Add product form with validation
- Product detail page: edit price and description (PATCH) or delete the product
- Client-side routing with React Router (`/`, `/products`, `/products/new`, `/products/:id`)
- Responsive layout
- Test suite with Vitest and React Testing Library

## Tech
React 18, Vite, React Router 6, json-server 0.17, Vitest, React Testing Library.
Hooks: `useState`, `useEffect`, `useRef`, `useContext`, `useParams`, `useNavigate`, and a custom `useFetch` hook.

## Setup
```bash
git clone https://github.com/YOUR_USERNAME/coffee-admin.git
cd coffee-admin
npm install
```

Run the backend and the app in two terminals:
```bash
npm run server   # json-server on http://localhost:3001
npm run dev      # app on http://localhost:5173
```

Run the tests (no server needed, requests are mocked):
```bash
npm test
```

## API endpoints
| Method | URL | Purpose |
| --- | --- | --- |
| GET | /coffee | list products |
| POST | /coffee | add a product |
| PATCH | /coffee/:id | edit price / description |
| DELETE | /coffee/:id | delete a product |
| GET | /store_info | store details for the landing page |

## Known limitations
- The json-server backend must be running or pages show a load error.
- No authentication: anyone who can open the app is an "administrator".
- Only price and description can be edited after a product is created.
- Delete happens immediately with no confirmation step.