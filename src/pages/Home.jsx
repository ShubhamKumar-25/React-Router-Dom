import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to My Portfolio 👋</h1>
      <p>Check out my projects:</p>
      <ul>
        <li>
          <Link to="/project/1">Project 1</Link>
        </li>
        <li>
          <Link to="/project/2">Project 2</Link>
        </li>
      </ul>
    </div>
  );
}

export default Home;
