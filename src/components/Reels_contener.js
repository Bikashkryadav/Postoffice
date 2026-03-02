import React, { useEffect, useState, useRef } from "react";
import style from "./style/Reels_contener.module.css";
import { request } from "../services/api";

function Reelscontener() {
  const [reels, setReels] = useState([]);
  const [likes, setLikes] = useState({});
  const [likesCount, setLikesCount] = useState({});
  const videoRefs = useRef({});

  useEffect(() => {
    const fetchReels = async () => {
      try {
        const data = await request("/session/reels");
        setReels(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchReels();
  }, []);

  useEffect(() => {
    const initialCounts = reels.reduce((acc, reel) => {
      acc[reel._id] = reel.likes?.length || 0;
      return acc;
    }, {});
    setLikesCount(initialCounts);
  }, [reels]);

  const toggleLike = (id) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
    setLikesCount((prev) => ({
      ...prev,
      [id]: likes[id] ? prev[id] - 1 : prev[id] + 1,
    }));
  };

  const handleMouseEnter = (id) => {
    const video = videoRefs.current[id];
    if (video) video.play();
  };

  const handleMouseLeave = (id) => {
    const video = videoRefs.current[id];
    if (video) video.pause();
  };

  return (
    <>
      {reels.length === 0 ? (
        <p>Loading Reels...</p>
      ) : (
        reels.map((reel) => (
          <div
            key={reel._id}
            className={style.Reels_contener}
            onMouseEnter={() => handleMouseEnter(reel._id)}
            onMouseLeave={() => handleMouseLeave(reel._id)}
          >
            <video
              ref={(el) => (videoRefs.current[reel._id] = el)}
              className={style.video}
              src={`${process.env.REACT_APP_API_URL}${reel.video}`}
              
              loop
              playsInline
            />

            <div className={style.reels_btn_contener}>
              <button
                className={`${style.reels_btn} ${likes[reel._id] ? style.likes : ""}`}
                onClick={() => toggleLike(reel._id)}
              >
                <i className="fi fi-sr-rabbit-fast"></i>
              </button>
              <p className={style.count_text}>{likesCount[reel._id] || 0}</p>

              <button className={style.reels_btn}>
                <i className="fi fi-sr-comment"></i>
              </button>
              <p className={style.count_text}>{reel.comments?.length || 0}</p>

              <button className={style.reels_btn}>
                <i className="fi fi-sr-share-square"></i>
              </button>
              <p className={style.count_text}>0</p>

              <button className={style.reels_btn}>
                <i className="fi fi-sr-bookmark"></i>
              </button>
              <button className={style.reels_btn}>
                <i className="fi fi-sr-menu-dots"></i>
              </button>
              <div className={style.reels_sound}></div>
            </div>

            <div className={style.reels_profile_contener}>
              <div className={style.avater}>
                <img
                  src={
                    reel.userId?.avatar
                      ? `${process.env.REACT_APP_API_URL}${reel.userId.avatar}`
                      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
                  }
                  alt=""
                  className={style.avater_img}
                />
                <p className={style.avater_name}>{reel.userId?.username || "Username"}</p>
              </div>
              <p className={style.avater_text}>{reel.text}</p>
            </div>
          </div>
        ))
      )}
    </>
  );
}

export default Reelscontener;
