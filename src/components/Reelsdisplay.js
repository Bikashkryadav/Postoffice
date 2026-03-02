import React, { useState, useRef, useEffect } from "react";
import style from "./style/Reelsdisplay.module.css";

function Reelsdisplay({ reels }) {
  const [likesState, setLikesState] = useState({});
  const videoRefs = useRef({});

  // Initialize like counts from backend
  useEffect(() => {
    const initialLikes = {};
    reels?.forEach((reel) => {
      initialLikes[reel._id] = {
        liked: false, // change if you have user-liked info
        count: reel.likes?.length || 0,
      };
    });
    setLikesState(initialLikes);
  }, [reels]);

  const handleMouseEnter = (id) => {
    const video = videoRefs.current[id];
    if (video) video.play().catch(() => {});
  };

  const handleMouseLeave = (id) => {
    const video = videoRefs.current[id];
    if (video) video.pause();
  };

  const handleLike = (id) => {
    setLikesState((prev) => {
      const reel = prev[id];
      const updatedLiked = !reel.liked;

      return {
        ...prev,
        [id]: {
          liked: updatedLiked,
          count: updatedLiked ? reel.count + 1 : reel.count - 1,
        },
      };
    });
  };

  return (
    <div className={style.Reelsdisplay}>
      {reels && reels.length > 0 ? (
        reels.map((reel) => (
          <div
            key={reel._id}
            className={style.reel_item}
            onMouseEnter={() => handleMouseEnter(reel._id)}
            onMouseLeave={() => handleMouseLeave(reel._id)}
          >
            <video
              ref={(el) => (videoRefs.current[reel._id] = el)}
              src={
                reel.video
                  ? `${process.env.REACT_APP_API_URL}${reel.video}`
                  : ""
              }
              className={style.reel_video}
              muted
              loop
            />

            <div className={style.reel_overlay}>
              <div className={style.reel_user}>
                <img
                  src={
                    reel.userId?.avatar
                      ? `${process.env.REACT_APP_API_URL}${reel.userId.avatar}`
                      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
                  }
                  alt={reel.userId?.username}
                  className={style.reel_avatar}
                />
                <span>{reel.userId?.username}</span>
              </div>

              <div className={style.reel_actions}>
                <button
                  onClick={() => handleLike(reel._id)}
                  style={{
                    color: likesState[reel._id]?.liked ? "red" : "white",
                  }}
                >
                  ❤️ {likesState[reel._id]?.count || 0}
                </button>

                <button>💬 Comment</button>
                <button>🔗 Share</button>
              </div>

              {reel.text && (
                <p className={style.reel_caption}>{reel.text}</p>
              )}
            </div>
          </div>
        ))
      ) : (
        <p>No Reels Found</p>
      )}
    </div>
  );
}

export default Reelsdisplay;
