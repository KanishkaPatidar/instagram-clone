import "./post.css";
import { MdMoreVert, MdFavorite, MdFavoriteBorder, MdSend, MdDelete } from "react-icons/md"; 
import { useContext, useState, useEffect, useRef } from "react";
import axios from "axios";
import { format } from "timeago.js";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function Post({ post }) {
  const [like, setLike] = useState(post.likes.length);
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments);
  const [showMenu, setShowMenu] = useState(false); 

  const commentInput = useRef();
  const { user: currentUser } = useContext(AuthContext);

  // Check if this post belongs to the logged-in user
  const isMyPost = post.owner._id === currentUser._id || post.owner === currentUser._id;

  useEffect(() => {
    setIsLiked(post.likes.includes(currentUser._id));
  }, [currentUser._id, post.likes]);

  const likeHandler = () => {
    try {
      axios.put("http://localhost:5000/api/posts/" + post._id + "/like", {}, {
        headers: { token: "Bearer " + currentUser.token }
      });
    } catch (err) {}
    setLike(isLiked ? like - 1 : like + 1);
    setIsLiked(!isLiked);
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
        try {
            await axios.delete(`http://localhost:5000/api/posts/${post._id}`, {
                headers: { token: "Bearer " + currentUser.token }
            });
            window.location.reload();
        } catch (err) {
            console.log(err);
        }
    }
  };

  const submitComment = async (e) => {
    e.preventDefault();
    const text = commentInput.current.value;
    if (!text) return;

    try {
        await axios.post("http://localhost:5000/api/posts/" + post._id + "/comment", 
            { text: text }, 
            { headers: { token: "Bearer " + currentUser.token } }
        );
        
        const newComment = {
            username: currentUser.username,
            text: text,
            createdAt: new Date()
        };
        setComments([...comments, newComment]);
        commentInput.current.value = "";
    } catch (err) {
        console.log(err);
    }
  };

  return (
    <div className="post">
      <div className="postWrapper">
        <div className="postTop">
          <div className="postTopLeft">
            <Link to={`/profile/${post.owner.username}`}>
                <img className="postProfileImg" src="https://via.placeholder.com/150" alt="" />
            </Link>
            <span className="postUsername">{post.owner.username}</span>
            <span className="postDate">{format(post.createdAt)}</span>
          </div>
          <div className="postTopRight" style={{position: "relative"}}>
            
             {isMyPost && (
                 <>
                    <MdMoreVert onClick={() => setShowMenu(!showMenu)} style={{cursor: "pointer"}} />
                    {showMenu && (
                        <div className="postMenu" onClick={handleDelete}>
                            <MdDelete /> Delete Post
                        </div>
                    )}
                 </>
             )}
          </div>
        </div>
        
        <div className="postCenter">
          <span className="postText">{post?.caption}</span>
          <img className="postImg" src={post.image} alt="" />
        </div>
        
        <div className="postBottom">
          <div className="postBottomLeft">
            <div onClick={likeHandler} style={{cursor: "pointer", marginRight: "5px"}}>
                {isLiked ? <MdFavorite htmlColor="red" size="24" /> : <MdFavoriteBorder size="24" />}
            </div>
            <span className="postLikeCounter">{like} people like this</span>
          </div>
          <div className="postBottomRight">
            <span 
                className="postCommentText" 
                onClick={() => setShowComments(!showComments)}
            >
                {comments.length} comments
            </span>
          </div>
        </div>

        {showComments && (
            <div className="commentsSection">
                <div className="commentList">
                    {comments.map((c, index) => (
                        <div key={index} className="commentItem">
                            <span className="commentUser">{c.username}: </span>
                            <span className="commentText">{c.text}</span>
                        </div>
                    ))}
                </div>
                <form className="commentBox" onSubmit={submitComment}>
                    <input 
                        className="commentInput" 
                        placeholder="Write a comment..." 
                        ref={commentInput}
                    />
                    <button type="submit" className="commentButton"><MdSend /></button>
                </form>
            </div>
        )}
      </div>
    </div>
  );
}