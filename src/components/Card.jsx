import { useState } from "react";

function Card() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </div>
  );
}

export default Card;