import { useState } from 'react';

function LikeBTN({ onLike }) {
  return (
    <>
      <button onClick={onLike}>Like ♥</button>
    </>
  );
}

export default function Post() {
  const [likes, setLikes] = useState(0);

  return (
    <>
      <p>likes {likes}</p>
      <LikeBTN onLike={() => setLikes(likes + 1)} />
    </>
  );
}
