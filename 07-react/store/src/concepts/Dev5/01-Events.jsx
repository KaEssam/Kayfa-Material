export default function Events() {
  function handleClick() {
    console.log('Clicked');
  }

  function handelHover() {
    console.log('Mouse on', event.target);
  }

  return (
    <>
      <button onClick={handleClick}>Click Me</button>
      <button onMouseEnter={handelHover}>Hover Me</button>
      <button onClick={() => console.log('inline fn')}>Inline</button>
    </>
  );
}
