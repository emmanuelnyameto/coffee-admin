import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi, renderApp } from "./testUtils";

describe("routing", () => {
  it("shows the landing page with store info at /", async () => {
    mockApi();
    renderApp("/");
    expect(await screen.findByRole("heading", { name: "Coffee R Us" })).toBeInTheDocument();
  });

  it("navigates between pages using the nav bar", async () => {
    mockApi();
    const user = userEvent.setup();
    renderApp("/");
    await screen.findByRole("heading", { name: "Coffee R Us" });

    await user.click(screen.getByRole("link", { name: "Products" }));
    expect(await screen.findByRole("heading", { name: "Products" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Add Product" }));
    expect(screen.getByRole("heading", { name: "Add a product" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Home" }));
    expect(await screen.findByRole("heading", { name: "Coffee R Us" })).toBeInTheDocument();
  });

  it("opens a product's detail page from the list", async () => {
    mockApi();
    const user = userEvent.setup();
    renderApp("/products");

    await user.click(await screen.findByRole("link", { name: "Kenyan AA" }));
    expect(await screen.findByRole("heading", { name: "Kenyan AA" })).toBeInTheDocument();
    expect(screen.getByText("$14.50")).toBeInTheDocument();
  });
});