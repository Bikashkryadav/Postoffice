import React, { useState } from "react";
import style from "./style/createReels.module.css";
import { request } from "../services/api";

function Createreels({ open, setOpen, user }) {
  const [video, setVideo] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);

  const [cover, setCover] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);

  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  // Handle video selection
  const handleVideoSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setVideo(file);
    setVideoPreview(URL.createObjectURL(file));
  };

  // Handle cover image selection
  const handleCoverSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCover(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  // Upload video + cover
  const handleUpload = async () => {
    if (!video) return;

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("video", video);
      if (cover) formData.append("cover", cover);
      formData.append("caption", caption);
      formData.append("userId", user?.id);

      await request("/session/reels", "POST", formData);

      // Reset
      setOpen(false);
      setVideo(null);
      setVideoPreview(null);
      setCover(null);
      setCoverPreview(null);
      setCaption("");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={style.overlay}>
      <div className={style.modal}>
        <div className={style.header}>
          <span onClick={() => setOpen(false)}>✕</span>
          <h3>Upload Video</h3>
          {video && (
            <button onClick={handleUpload}>
              {loading ? "Uploading..." : "Upload"}
            </button>
          )}
        </div>

        {!videoPreview ? (
          <div className={style.upload_area}>
            <input type="file" accept="video/*" onChange={handleVideoSelect} />
            <p>Select a video file</p>
          </div>
        ) : (
          <div className={style.preview_area}>
            <video
              src={videoPreview}
              controls
              className={style.preview_video}
            ></video>

            <div className={style.cover_upload}>
              <label>Select Cover Image (optional)</label>
              <input type="file" accept="image/*" onChange={handleCoverSelect} />
              {coverPreview && (
                <img
                  src={coverPreview}
                  alt="cover preview"
                  className={style.cover_preview}
                />
              )}
            </div>

            <textarea
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className={style.caption_input}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Createreels;
