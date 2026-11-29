import { Link, MemoryRouter, Route, Routes } from 'react-router';

function Home() {
  return <h2>Home Page</h2>;
}

function About() {
  return <h2>About Page</h2>;
}

export default function RouterBasics() {
  return (
    <>
      <MemoryRouter>
        <nav>
          <Link to="/">home</Link>
          <Link to="/about">About</Link>
        </nav>
        <div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<h2>404 not found</h2>} />
          </Routes>
        </div>
      </MemoryRouter>
    </>
  );
}
