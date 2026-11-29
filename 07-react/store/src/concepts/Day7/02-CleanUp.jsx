import { useEffect, useState } from 'react';

function Timer() {
  const [seconed, setSeconed] = useState(0);

  useEffect(() => {
    const i = setInterval(() => {
      setSeconed((S) => S + 1);
    }, 1000);

    return () => {
      clearInterval(i);
      console.log('timer stopped');
    };
  }, []);

  console.log(seconed);

  return <p>{seconed} secondes</p>;
}

export default function CleanUp() {
  const [show, setShow] = useState(true);

  return (
    <>
      <button onClick={() => setShow(!show)}>
        {show ? 'hide time' : 'show timer'}
      </button>
      {show && <Timer />}
    </>
  );
}
