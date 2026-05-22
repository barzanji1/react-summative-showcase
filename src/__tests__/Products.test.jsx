import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, test, vi } from "vitest";

import Products from "../pages/Products";
import { ProductProvider } from "../context/ProductContext";

beforeEach(() => {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      json: () =>
        Promise.resolve([
          {
            id: 1,
            name: "SM7B Bundle",
            description: "Professional podcast microphone kit",
            category: "Audio",
            price: 499,
            stock: 10,
          },
        ]),
    })
  );
});

describe("Products Page", () => {
  test("renders products dashboard heading", () => {
    render(
      <MemoryRouter>
        <ProductProvider>
          <Products />
        </ProductProvider>
      </MemoryRouter>
    );

    expect(
      screen.getByText(/Products Dashboard/i)
    ).toBeInTheDocument();
  });
});