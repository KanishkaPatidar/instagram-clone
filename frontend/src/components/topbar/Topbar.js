import "./topbar.css";
import { MdSearch, MdPerson, MdChat, MdNotifications } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useRef } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Topbar() {
  const { user, dispatch } = useContext(AuthContext);
  const searchRef = useRef();
  const navigate = useNavigate();

  // Handle Logout
  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("user");
    window.location.reload();
  };

  // Handle Search (Press Enter to search)
  const handleSearch = (e) => {
    if (e.key === "Enter") {
        const searchText = searchRef.current.value;
        if(searchText) {
            navigate("/profile/" + searchText); 
        }
    }
  };

  return (
    <div className="topbarContainer">
      <div className="topbarLeft">
        <Link to="/" style={{ textDecoration: "none" }}>
          <span className="logo">MiniInsta</span>
        </Link>
      </div>
      
      <div className="topbarCenter">
        <div className="searchbar">
          <MdSearch className="searchIcon" />
          <input
            placeholder="Search for username..."
            className="searchInput"
            ref={searchRef}
            onKeyDown={handleSearch}
          />
        </div>
      </div>
      
      <div className="topbarRight">
        <div className="topbarLinks">
          <span className="topbarLink" onClick={() => navigate("/")}>Home</span>
          <span className="topbarLink" onClick={() => navigate("/profile/"+user.username)}>Profile</span>
        </div>
        <div className="topbarIcons">
          <div className="topbarIconItem">
            <MdPerson />
            <span className="topbarIconBadge">1</span>
          </div>
          <div className="topbarIconItem">
            <MdChat />
            <span className="topbarIconBadge">2</span>
          </div>
          <div className="topbarIconItem">
            <MdNotifications />
            <span className="topbarIconBadge">1</span>
          </div>
        </div>
        
        <Link to={`/profile/${user.username}`}>
            <img src="https://via.placeholder.com/150" alt="" className="topbarImg" />
        </Link>
        <span onClick={handleLogout} style={{cursor:"pointer", marginLeft:"10px", color:"black", fontWeight:"bold"}}>Logout</span>
      </div>
    </div>
  );
}