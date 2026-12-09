import { describe, it, expect } from "vitest";

import {
  createShoppingItem,
  addShoppingItem,
  removeShoppingItem,
} from "./ostoslista";

describe("createShoppingItem", () => {
  it("creates a shopping item with id and text", () => {
    expect(createShoppingItem("Milk", "1")).toEqual({
      id: "1",
      text: "Milk",
    });
  });
});

describe("addShoppingItem", () => {
  it("adds a new item to the shopping list", () => {
    const items = [{ id: "1", text: "Bread" }];
    const newItem = { id: "2", text: "Milk" };

    expect(addShoppingItem(items, newItem)).toEqual([
      { id: "1", text: "Bread" },
      { id: "2", text: "Milk" },
    ]);
  });
});

describe("removeShoppingItem", () => {
  it("removes the selected item from the shopping list", () => {
    const items = [
      { id: "1", text: "Bread" },
      { id: "2", text: "Milk" },
    ];

    expect(removeShoppingItem(items, "1")).toEqual([{ id: "2", text: "Milk" }]);
  });
});
