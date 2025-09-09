import { NavLink } from "react-router-dom";

interface Props {
  isOpen: boolean;
}

const Sidebar = ({ isOpen }:Props) => {
  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <h2 className="logo">Task App</h2>
      <nav>
        <ul>
          <li>
            <NavLink to="/home">Home</NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
