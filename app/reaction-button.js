"use client";
import { useState } from "react";

// Додаємо { type } у дужки, щоб отримати пропс
export default function ReactionButton({ type }) {
  const [count, setCount] = useState(0);

  const isLike = type === "like";
  const label = isLike ? "👍 Like" : "👎 Dislike";

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      {label} ({count})
    </button>
  );
}
