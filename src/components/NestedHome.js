import { useState } from "react";
import NestedItem from "./NestedItems";

const NestedHome = () => {
  const [items, setItems] = useState([]);

  const addRootItem = () => {
    // Close all existing items
    const closedItems = items.map(item => ({
      ...item,
      isOpen: false,
    }));

    setItems([
      ...closedItems,
      {
        id: Date.now(),
        label: `Interest ${items.length + 1}`,
        children: [],
        isOpen: true,
      },
    ]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Nested Items</h2>
      <button onClick={addRootItem}>+ Add Root</button>

      {items.map(item => (
        <NestedItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default NestedHome;
