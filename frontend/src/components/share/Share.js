import "./share.css";
import { useContext, useRef } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";
import { MdPermMedia, MdLabel, MdRoom, MdEmojiEmotions } from "react-icons/md"; 

export default function Share() {
  const { user } = useContext(AuthContext);
  const desc = useRef();
  const imageUrl = useRef();

  const submitHandler = async (e) => {
    e.preventDefault();

    const newPost = {
      owner: user._id,
      caption: desc.current.value,
      image: imageUrl.current.value 
    };

    try {
        await axios.post("http://localhost:5000/api/posts", newPost, {
            headers: { token: "Bearer " + user.token } 
        });
        window.location.reload(); // Refresh page to see new post
    } catch (err) {
        console.log(err);
    }
  };

  return (
    <div className="share">
      <div className="shareWrapper">
        <div className="shareTop">
          <img className="shareProfileImg" src="https://via.placeholder.com/150" alt="" />
          <input
            placeholder={"What's in your mind " + user.username + "?"}
            className="shareInput"
            ref={desc}
          />
        </div>
        
        <div className="urlInputContainer">
            <input 
                placeholder="Paste Image Link (URL) here..." 
                className="urlInput"
                ref={imageUrl}
                required
            />
        </div>

        <hr className="shareHr" />
        
        <form className="shareBottom" onSubmit={submitHandler}>
          <div className="shareOptions">
            <div className="shareOption">
              <MdPermMedia htmlColor="tomato" className="shareIcon" />
              <span className="shareOptionText">Photo/Video</span>
            </div>
            <div className="shareOption">
              <MdLabel htmlColor="blue" className="shareIcon" />
              <span className="shareOptionText">Tag</span>
            </div>
          </div>
          <button className="shareButton" type="submit">Share</button>
        </form>
      </div>
    </div>
  );
}