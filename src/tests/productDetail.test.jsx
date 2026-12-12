import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi, renderApp, findCall } from "./testUtils";

describe("product detail", () => {
  it("shows the product's details", async () => {
    mockApi();
    renderApp("/products/1");
    expect(await screen.findByRole("heading", { name: "Vanilla Bean" })).toBeInTheDocument();
    expect(screen.getByText("$10.00")).toBeInTheDocument();
    expect(screen.getByText("Colombia")).toBeInTheDocument();
  });

  it("edits the price with a PATCH request", async () => {
    const fetchMock = mockApi();
    const user = userEvent.setup();
    renderApp("/products/1");
    await screen.findByRole("heading", { name: "Vanilla Bean" });

    await user.click(screen.getByRole("button", { name: "Edit" }));
    const priceInput = screen.getByLabelText("Price");
    await user.clear(priceInput);
    await user.type(priceInput, "20");
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(await screen.findByText("$20.00")).toBeInTheDocument();

    const [url, options] = findCall(fetchMock, "PATCH");
    expect(url).toMatch(/\/coffee\/1$/);
    expect(JSON.parse(options.body).price).toBe(20);
  });

  it("rejects an invalid price without calling the server", async () => {
    const fetchMock = mockApi();
    const user = userEvent.setup();
    renderApp("/products/1");
    await screen.findByRole("heading", { name: "Vanilla Bean" });

    await user.click(screen.getByRole("button", { name: "Edit" }));
    await user.clear(screen.getByLabelText("Price"));
    await user.type(screen.getByLabelText("Price"), "0");
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Price must be greater than 0");
    expect(findCall(fetchMock, "PATCH")).toBeUndefined();
  });

  it("deletes the product with a DELETE request and returns to the list", async () => {
    const fetchMock = mockApi();
    const user = userEvent.setup();
    renderApp("/products/1");
    await screen.findByRole("heading", { name: "Vanilla Bean" });

    await user.click(screen.getByRole("button", { name: "Delete" }));

    expect(await screen.findByRole("heading", { name: "Products" })).toBeInTheDocument();
    expect(screen.queryByText("Vanilla Bean")).not.toBeInTheDocument();
    expect(screen.getByText("House Blend")).toBeInTheDocument();

    const [url] = findCall(fetchMock, "DELETE");
    expect(url).toMatch(/\/coffee\/1$/);
  });

  it("shows a not-found message for an unknown id", async () => {
    mockApi();
    renderApp("/products/12345");
    expect(await screen.findByText(/Product not found/)).toBeInTheDocument();
  });
});