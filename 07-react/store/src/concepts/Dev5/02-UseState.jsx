import { useState } from 'react';

export default function StateDemo() {
  return (
    <>
      <LetCounter />
      <StateCounter />
    </>
  );
}

function LetCounter() {
  let count = 0;

  function handleClick() {
    count = count + 1;
    console.log(`let count = ${count}`);
  }

  return (
    <>
      <button
        className="bg-amber-700 rounded-4xl px-4 py-2 "
        onClick={handleClick}
      >
        Let {count}
      </button>
    </>
  );
}

function StateCounter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button
        className="bg-green-700 rounded-4xl px-4 py-2 "
        onClick={() => setCount(count + 1)}
      >
        useState {count}
      </button>
    </>
  );
}
