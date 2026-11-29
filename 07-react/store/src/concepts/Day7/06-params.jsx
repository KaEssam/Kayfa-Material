import {
  Link,
  MemoryRouter,
  Route,
  Routes,
  useParams
} from 'react-router';

function UserPage() {
  const { name } = useParams();
  return <h2>Hola, {name}</h2>;
}

export default function Params() {
  return (
    <MemoryRouter>
      <nav>
        <Link to="/users/ranam">ranam</Link>
        <Link to="/users/ahmed">Ahmed</Link>
      </nav>
      <div>
        <Routes>
          <Route path="/" element={<h1>Pick a user</h1>} />
          <Route path="/users/:name" element={<UserPage />} />
          <Route path="*" element={<h2>404 not found</h2>} />
        </Routes>
      </div>
    </MemoryRouter>
  );
}
