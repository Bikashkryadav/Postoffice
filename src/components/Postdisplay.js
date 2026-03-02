import React, { useState } from "react";
import style from "./style/Postdisplay.module.css";
import Postcontener from "./Post_contener";

function Postdisplay({ posts }) {
  const api = process.env.REACT_APP_API_URL || "http://localhost:5000/";
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div className={style.Postdisplay}>
      {/* ---------- Post Grid ---------- */}
      {posts && posts.length > 0 ? (
        <div className={style.post_grid}>
          {posts.map((post) => (
            <div
              key={post._id}
              className={style.post_item}
              onClick={() => setSelectedPost(post)}
            >
              <img
                src={
                  post.image
                    ? `${api}${post.image}`
                    : "https://via.placeholder.com/300"
                }
                alt="post"
                className={style.image}
              />
            </div>
          ))}
        </div>
      ) : (
        <p>No posts found</p>
      )}

      {/* ---------- Modal / Detailed View ---------- */}
      {selectedPost && (
        <div className={style.post_modal}>
          <div className={style.modal_overlay} onClick={() => setSelectedPost(null)} />
          <div className={style.modal_content}>
            <button
              className={style.modal_close}
              onClick={() => setSelectedPost(null)}
            >
              ✕
            </button>

            {/* Pass selected post as an array to Postcontener */}
            <Postcontener post={[selectedPost]} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Postdisplay;
