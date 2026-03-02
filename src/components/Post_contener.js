import React, { useState, useEffect } from 'react';
import style from "./style/Post_contener.module.css";
import Loading from './loading';

function Post_contener({ post }) {
    const [saveMap, setSaveMap] = useState({});
    const [postBoxMap, setPostBoxMap] = useState({});
    const [likesMap, setLikesMap] = useState({});

    // Initialize likesMap from backend posts
    useEffect(() => {
        if (post && post.length > 0) {
            const initialLikes = post.reduce((acc, p) => {
                const id = p._id || Math.random().toString();
                acc[id] = Array.isArray(p.likes) ? p.likes.length : 0;
                return acc;
            }, {});
            setLikesMap(initialLikes);
        }
    }, [post]);

    if (!post || post.length === 0) return <Loading />;

    const handleLike = (id) => {
        setLikesMap((prev) => ({
            ...prev,
            [id]: (prev[id] || 0) + 1, // safe increment
        }));
    };

    const toggleSave = (id) => {
        setSaveMap((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    const togglePostBox = (id) => {
        setPostBoxMap((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    return (
        <>
            {post.map((p) => {
                const id = p._id || Math.random().toString();
                return (
                    <div key={id} className={style.Post_contener}>
                        <div className={style.post_header}>
                            <div className={style.post_header_left}>
                                <img
                                    className={style.header_img}
                                    src={
                                        p.userId?.avatar
                                            ? `${process.env.REACT_APP_API_URL}${p.userId.avatar}`
                                            : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
                                    }
                                    alt="profile"
                                />
                                <div className={style.header_details}>
                                    <p className={style.username}>{p.userId?.username || "Unknown"}</p>
                                    <p className={style.postdate}>{new Date(p.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className={style.post_header_right}>
                                <p onClick={() => togglePostBox(id)}>
                                    <i className="fi fi-sr-menu-dots"></i>
                                </p>
                            </div>

                            {postBoxMap[id] && (
                                <div className={style.post_details_box}>
                                    <button className={`${style.post_btn} ${style.hide_btn}`}>Hide this post</button>
                                    <button className={`${style.post_btn} ${style.delete_btn}`}>Delete</button>
                                </div>
                            )}
                        </div>

                        <div className={style.post_dis}>{p.text}</div>

                        <div className={style.post_center}>
                            {p.image && (
                                <img
                                    className={style.post_image}
                                    src={`${process.env.REACT_APP_API_URL}${p.image}`}
                                    alt="post_image"
                                />
                            )}
                        </div>

                        <div className={style.post_bottom}>
                            <div className={style.post_bottom_left}>
                                <button
                                    className={`${style.post_bottom_btn} ${likesMap[id] > 0 ? style.like_btn : ""}`}
                                    onClick={() => handleLike(id)}
                                >
                                    <i className="fi fi-sr-rabbit-fast"></i>
                                    <p>{likesMap[id] ?? 0}</p>
                                </button>
                                <button className={style.post_bottom_btn}>
                                    <i className="fi fi-sr-comment"></i>
                                    <p>100k</p>
                                </button>
                                <button className={style.post_bottom_btn}>
                                    <i className="fi fi-sr-share-square"></i>
                                    <p>100k</p>
                                </button>
                            </div>

                            <div className={style.post_bottom_right}>
                                <button
                                    className={saveMap[id] ? style.post_bottom_btn_save : style.post_bottom_btn}
                                    title={saveMap[id] ? "unsave" : "save"}
                                    onClick={() => toggleSave(id)}
                                >
                                    <i className="fi fi-sr-bookmark"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })}
        </>
    );
}

export default Post_contener;
