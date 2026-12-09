import { useState } from "react";
import AddItemForm from "./AddItemForm";
import ItemList from "./ItemList";
import {
  createShoppingItem,
  addShoppingItem,
  removeShoppingItem,
} from "./ostoslista";

function ShoppingList() {
  const [items, setItems] = useState([]);

  function addItem(newItemText) {
    const newItem = createShoppingItem(newItemText, crypto.randomUUID());

    setItems(addShoppingItem(items, newItem));
  }

  function removeItem(id) {
    setItems(removeShoppingItem(items, id));
  }

  return (
    <div>
      <AddItemForm onAddItem={addItem} />
      <ItemList items={items} onRemoveItem={removeItem} />
    </div>
  );
}

export default ShoppingList;
