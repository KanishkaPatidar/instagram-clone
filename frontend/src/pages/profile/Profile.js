import "./profile.css";
import axios from "axios";
import Topbar from "../../components/topbar/Topbar"; 
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import Post from "../../components/post/Post"; 

export default function Profile() {
  const [user, setUser] = useState({});
  const [posts, setPosts] = useState([]);
  const { username } = useParams(); // Get username from URL
  const { user: currentUser, dispatch } = useContext(AuthContext);
  const [followed, setFollowed] = useState(false);

  // Fetch User Data & Posts
  useEffect(() => {
    const fetchData = async () => {
        try {
            // Get User Info
            const userRes = await axios.get(`http://localhost:5000/api/users?username=${username}`);
            setUser(userRes.data);
            
            // Check if the current logged-in user follows this profile
            setFollowed(userRes.data.followers.includes(currentUser._id));

            // Get User's Posts
            const postsRes = await axios.get(`http://localhost:5000/api/posts/profile/${username}`);
            setPosts(postsRes.data);
        } catch (err) {
            console.log(err);
        }
    };
    fetchData();
  }, [username, currentUser._id]);

  // Follow/Unfollow Handler
  const handleClick = async () => {
    try {
      if (followed) {
        await axios.put(`http://localhost:5000/api/users/${user._id}/unfollow`, {}, {
            headers: { token: "Bearer " + currentUser.token }
        });
        dispatch({ type: "UNFOLLOW", payload: user._id }); 
      } else {
        await axios.put(`http://localhost:5000/api/users/${user._id}/follow`, {}, {
            headers: { token: "Bearer " + currentUser.token }
        });
        dispatch({ type: "FOLLOW", payload: user._id });
      }
      setFollowed(!followed);
    } catch (err) {
        console.log(err);
    }
  };

  return (
    <>
      <Topbar /> 
      <div className="profile">
        <div className="profileRight">
          <div className="profileRightTop">
            <div className="profileCover">
              <img className="profileUserImg" src="https://via.placeholder.com/150" alt="" />
            </div>
            <div className="profileInfo">
              <h4 className="profileInfoName">{user.username}</h4>
              <span className="profileInfoDesc">{user.email}</span>
              
              {/* Don't show follow button if it's my own profile */}
              {user.username !== currentUser.username && (
                <button className="rightbarFollowButton" onClick={handleClick}>
                  {followed ? "Unfollow" : "Follow"}
                </button>
              )}
            </div>
          </div>
          <div className="profileRightBottom">
              <div className="feed">
                  <div className="feedWrapper">
                      {posts.map((p) => (
                          <Post key={p._id} post={p} />
                      ))}
                  </div>
              </div>
          </div>
        </div>
      </div>
    </>
  );
}