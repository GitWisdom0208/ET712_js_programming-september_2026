import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("adds and removes products from the cart", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("link", { name: "Browse Products" }));
  expect(
    screen.getByRole("heading", { name: "Shop Tech Gadgets" })
  ).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("button", { name: "Add to Cart" })[0]);
  expect(screen.getByRole("link", { name: "Cart (1)" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: "Cart (1)" }));
  expect(screen.getByText("Total: $25")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Remove Wireless Mouse from cart" }));
  expect(screen.getByText("Your cart is empty.")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Cart (0)" })).toBeInTheDocument();
});
