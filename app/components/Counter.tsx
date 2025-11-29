"use client";
import React from "react";

export default function Counter() {
  const [count, setCount] = React.useState(0);

  const increment = () => setCount((c) => c + 1);
  const decrement = () => setCount((c) => c - 1);

  const handleKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowUp") increment();
    if (e.key === "ArrowDown") decrement();
  };

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKey}
      className="p-4 border rounded-md w-fit select-none"
    >
      <p data-testid="count">Valor: {count}</p>
      <div className="flex gap-2">
        <button onClick={decrement}>-</button>
        <button onClick={increment}>+</button>
      </div>
    </div>
  );
}
