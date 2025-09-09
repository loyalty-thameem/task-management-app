import { useLocation } from "react-router-dom";
import profilePicture from "../assets/default-profile.png";

interface Props {
  onToggleSidebar: () => void;
}

const Header = ({ onToggleSidebar }:Props) => {
  const location = useLocation();

  const getHeaderTitle = () => {
    const path = location.pathname;
    if (path === "/home") return "Task Management View";
    return "Home";
  };

  return (
    <header className="header">
      <button className="menu-toggle" onClick={onToggleSidebar}>
        ☰
      </button>
      <div className="header-title">{getHeaderTitle()}</div>
      <div className="profile-section">
        <img src={profilePicture} alt="Profile" className="profile-icon" />
      </div>
    </header>
  );
};

export default Header;
