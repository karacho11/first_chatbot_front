import React, { useState } from "react";
import styles from "./Counter.module.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.card}>
      <button
        className={styles.button}
        onClick={() => setCount((count) => count + 1)}
      >
        Hello {count}
      </button>
      <p className={styles.text}>
        Edit <code>src/App.tsx</code> and save to test HMR
      </p>
    </div>
  );
}

export default Counter;
