import { useState } from "react";

export default function LikeButton() {
  let [isLiked, setIsLiked] = useState(false);
  let [likes, setLikes] = useState(0);

  let toggleLike = () => {
    setIsLiked(!isLiked);
    setLikes(likes + (isLiked ? -1 : 1));
  };

  return (
    <div className="like-button-container" >
      <button className="like-button"
        onClick={toggleLike}
        aria-pressed={isLiked}
        aria-label={isLiked ? "Unlike" : "Like"}
      >
        {isLiked ? (
          <i className="fa-solid fa-heart"></i>
        ) : (
          <i className="fa-regular fa-heart"></i>
        )}
      </button>
      <p style={{ margin: 0 }}>{likes}</p>
    </div>
  );
}
