import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  

  return (
    <div>
    <h2>cricket score 🏏</h2>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>run</button>
      <button onClick={() => setCount(count +4)}>four</button>
      <button onClick={() => setCount(count +6)}>six</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;
