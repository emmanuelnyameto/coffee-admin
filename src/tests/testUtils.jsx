import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { vi } from "vitest";
import App from "../App";
import { ProductProvider } from "../context/ProductContext";

export const sampleCoffee = [
  { id: 1, name: "Vanilla Bean", description: "Medium Roast, nutty flavor", origin: "Colombia", price: 10 },
  { id: 2, name: "House Blend", description: "Dark Roast, rich flavor", origin: "Vietnam", price: 12 },
  { id: 3, name: "Kenyan AA", description: "Light Roast, bright and fruity", origin: "Kenya", price: 14.5 },
];

const store = { id: 1, name: "Coffee R Us", description: "The go to store for coffee", phone_number: "555-5555" };

// Replaces window.fetch with a tiny in-memory json-server so no real network is used.
export function mockApi(initial = sampleCoffee) {
  let coffee = structuredClone(initial);
  const reply = (body) => ({ ok: true, status: 200, json: async () => body });

  const fetchMock = vi.fn(async (url, opts = {}) => {
    const method = opts.method || "GET";
    if (url.endsWith("/store_info")) return reply([store]);

    const match = url.match(/\/coffee\/(\d+)$/);
    const id = match ? Number(match[1]) : null;

    if (method === "POST") {
      const created = { id: 99, ...JSON.parse(opts.body) };
            coffee.push(created);
      return reply(structuredClone(created));
    }
    if (method === "PATCH") {
      coffee = coffee.map((c) => (c.id === id ? { ...c, ...JSON.parse(opts.body) } : c));
      return reply(coffee.find((c) => c.id === id));
    }
    if (method === "DELETE") {
      coffee = coffee.filter((c) => c.id !== id);
      return reply({});
    }
     return reply(structuredClone(coffee));
  });

  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

// Renders the whole app at a given route.
export function renderApp(route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ProductProvider>
        <App />
      </ProductProvider>
    </MemoryRouter>
  );
}

// Finds the call a test cares about, e.g. findCall(fetchMock, "PATCH").
export function findCall(fetchMock, method) {
  return fetchMock.mock.calls.find(([, opts]) => opts?.method === method);
}