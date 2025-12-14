import { useContext, useEffect, useState } from "react";
import Post from "../post/Post";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPosts = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/posts/feed/all", {
                headers: { token: "Bearer " + user.token }
            });
      
            setPosts(res.data);
        } catch (err) {
            console.log(err);
        }
    };
    fetchPosts();
  }, [user.token]);

  return (
    <div className="feed" style={{flex: 5.5}}>
      <div className="feedWrapper">
        {posts.length === 0 && <h3 style={{textAlign:"center", color:"gray"}}>No posts yet. Follow someone or create a post!</h3>}
        {posts.map((p) => (
          <Post key={p._id} post={p} />
        ))}
      </div>
    </div>
  );
}