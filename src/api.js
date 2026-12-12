// Backend base URL. On Vercel it comes from VITE_API_URL; locally it falls back to json-server.
export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
export const COFFEE_URL = `${BASE_URL}/coffee`;
export const STORE_URL = `${BASE_URL}/store_info`;
