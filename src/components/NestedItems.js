import { useState } from "react";

const NestedItem = ({ item }) => {
  const [children, setChildren] = useState(item.children);
  const [isOpen, setIsOpen] = useState(item.isOpen);

  const addChild = () => {
    setIsOpen(true);
    setChildren([
      ...children,
      {
        id: Date.now(),
        label: `Interest ${children.length + 1}`,
        children: [],
        isOpen: true,
      },
    ]);
  };

  return (
    <div style={{ marginLeft: "20px", marginTop: "10px" }}>
      <span>{item.label}</span>
      <button onClick={addChild} style={{ marginLeft: "10px" }}>
        +
      </button>

      {isOpen &&
        children.map(child => (
          <NestedItem key={child.id} item={child} />
        ))}
    </div>
  );
};

export default NestedItem;
