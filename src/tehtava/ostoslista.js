export function createShoppingItem(text, id) {
  return {
    id,
    text,
  };
}

export function addShoppingItem(items, newItem) {
  return [...items, newItem];
}

export function removeShoppingItem(items, id) {
  return items.filter((item) => item.id !== id);
}
