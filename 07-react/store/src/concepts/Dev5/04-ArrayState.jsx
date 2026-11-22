import { useState } from 'react';

export default function ArrayState() {
  const [items, setItems] = useState([{ id: 1, name: 'pc' }]);

  function AddToItems() {
    // items.push({ id: 2, name: 'iphone' });
    // setItems(items);

    setItems([...items, { id: 2, name: 'iphone' }]);
    console.log(`push : ${items}`);
  }

  return (
    <>
      <button onClick={AddToItems}>Add</button>

      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </>
  );
}
