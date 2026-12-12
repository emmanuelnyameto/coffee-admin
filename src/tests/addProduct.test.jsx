import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockApi, renderApp, findCall } from "./testUtils";

describe("add product form", () => {
  it("sends a POST with the form values and shows the new product", async () => {
    const fetchMock = mockApi();
    const user = userEvent.setup();
    renderApp("/products/new");

    await user.type(screen.getByLabelText("Name"), "Mocha Java");
    await user.type(screen.getByLabelText("Origin"), "Indonesia");
    await user.type(screen.getByLabelText("Description"), "Medium Roast, chocolatey");
    await user.type(screen.getByLabelText("Price"), "9.5");
    await user.click(screen.getByRole("button", { name: "Add product" }));

    // After a successful save we land on the list, which includes the new item.
    expect(await screen.findByRole("heading", { name: "Products" })).toBeInTheDocument();
    expect(await screen.findByText("Mocha Java")).toBeInTheDocument();

    const [, options] = findCall(fetchMock, "POST");
    expect(JSON.parse(options.body)).toEqual({
      name: "Mocha Java",
      description: "Medium Roast, chocolatey",
      origin: "Indonesia",
      price: 9.5, // a number, not "9.5"
    });
  });

  it("blocks submission and shows an error when required fields are empty", async () => {
    const fetchMock = mockApi();
    const user = userEvent.setup();
    renderApp("/products/new");

    await user.click(screen.getByRole("button", { name: "Add product" }));

    expect(screen.getByRole("alert")).toHaveTextContent("Name and origin are required");
    expect(findCall(fetchMock, "POST")).toBeUndefined();
  });
});