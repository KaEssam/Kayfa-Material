import { useEffect, useState } from 'react';

export default function Effect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `clicked ${count} times`;
    console.log(count);
  }, []);

  return (
    <button
      onClick={() => setCount(count + 1)}
      className="bg-amber-900 text-white px-4 py-3"
    >
      clicked {count} times
    </button>
  );
}
