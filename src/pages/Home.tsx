import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <p>Hello, I am</p>
      <h1>Aaron Thomas Aguilar</h1>
      <h2>BSIT Student</h2>

      <p>
        I am a BSIT student who enjoys building practical systems, solving everyday problems, and
        creating clean, user-friendly digital experiences.
      </p>

      <Link to="/projects">View My Projects</Link>
    </main>
  );
}

export default Home;