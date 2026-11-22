import { useState } from 'react';

export default function Snapshot() {
  const [count, setCount] = useState(0);

  function correct() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    console.log(`after set ${count}`);
  }
  function wrong() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    console.log(`after set ${count}`);
  }

  return (
    <>
      <p>{count}</p>
      <button className="bg-amber-700 rounded-4xl px-4 py-2 " onClick={wrong}>
        +3 WRONG
      </button>
      <button className="bg-green-700 rounded-4xl px-4 py-2 " onClick={correct}>
        +3 Correct
      </button>
    </>
  );
}
