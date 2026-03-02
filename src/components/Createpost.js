import React, { useState } from "react";
import style from "./style/createPost.module.css";
import { request } from "../services/api";

function CreatePostModal({ open, setOpen, user }) {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [caption, setCaption] = useState("");
    const [loading, setLoading] = useState(false);
    if (!open) return null;

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handlePost = async () => {
        if (!image) return;

        try {
            setLoading(true);
            const formData = new FormData();
            formData.append("text", caption);
            formData.append("image", image);
            await request("/session/post", "POST", formData);
            setOpen(false);
            setImage(null);
            setPreview(null);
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
                    <h3>Create Post</h3>
                    {image && (
                        <button onClick={handlePost}>
                            {loading ? "Sharing..." : "Share"}
                        </button>
                    )}
                </div>

                {!preview ? (
                    <div className={style.upload}>
                        <input type="file" accept="image/*" onChange={handleImage} />
                        <p>Select image</p>
                    </div>
                ) : (
                    <div className={style.content}>
                        <div className={style.imageSide}>
                            <img src={preview} alt="preview" />
                        </div>

                        <div className={style.captionSide}>
                            <div className={style.user}>
                                <img src={user.avatar
                                    ? `${process.env.REACT_APP_API_URL}${user.avatar}`
                                    : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"}
                                    alt="profile" />
                                <span>{user?.username}</span>
                            </div>

                            <textarea
                                placeholder="Write a caption..."
                                value={caption}
                                onChange={(e) => setCaption(e.target.value)}
                            />
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

export default CreatePostModal;
