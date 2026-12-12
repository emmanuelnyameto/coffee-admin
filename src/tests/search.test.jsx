import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi, renderApp } from "./testUtils";

describe("search", () => {
  it("lists every product before searching", async () => {
    mockApi();
    renderApp("/products");
    expect(await screen.findByText("Vanilla Bean")).toBeInTheDocument();
    expect(screen.getByText("House Blend")).toBeInTheDocument();
    expect(screen.getByText("Kenyan AA")).toBeInTheDocument();
  });

  it("filters the list as the user types", async () => {
    mockApi();
    const user = userEvent.setup();
    renderApp("/products");
    await screen.findByText("Vanilla Bean");

    await user.type(screen.getByRole("searchbox", { name: "Search products" }), "ken");

    expect(screen.getByText("Kenyan AA")).toBeInTheDocument();
    expect(screen.queryByText("Vanilla Bean")).not.toBeInTheDocument();
    expect(screen.queryByText("House Blend")).not.toBeInTheDocument();
  });

  it("shows a message when nothing matches", async () => {
    mockApi();
    const user = userEvent.setup();
    renderApp("/products");
    await screen.findByText("Vanilla Bean");

    await user.type(screen.getByRole("searchbox"), "zzz");
    expect(screen.getByText(/No products match/)).toBeInTheDocument();
  });
});