import { useState } from "react";
import "../styles/Counter.css";
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="counter-card">
      <h1>Counter App</h1>

      <h2 className="count-value">{count}</h2>
      {count === 0 && (
        <p>
            {count > 0
                ? "Counter Active"
                : "Minimum Value Reached"}
        </p>
       )}
       <br>
       </br>

      <div className="button-group">
        <button onClick={() => setCount(count + 1)}>
            Increment</button>
                    <button
            disabled={count === 0}
            onClick={() => {
                if (count > 0) {
                setCount(count - 1);
                }
            }}
            >
            Decrement
        </button>
        <button onClick={() => setCount(0)}>
  Reset</button>
      </div>
    </div>
  );
}

export default Counter;