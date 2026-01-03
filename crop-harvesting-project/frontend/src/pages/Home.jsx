import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Crop Advisory Platform</h1>
      <p>Identify crops and learn how to grow them efficiently.</p>
      <Link to="/identify">Identify Crop</Link>
    </div>
  );
}
