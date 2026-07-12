import { Link } from "react-router-dom";

function Navbar() {
  return (
   <nav>
  <Link to="/">Dashboard</Link>
  <Link to="/add">Add Mood</Link>
  <Link to="/history">History</Link>
  <Link to="/profile">Profile</Link>
</nav>
  );
}

export default Navbar;