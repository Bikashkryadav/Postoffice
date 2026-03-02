import React, { useEffect, useState } from "react";
import style from "./style/Storysection.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight, faCirclePlus, faX } from "@fortawesome/free-solid-svg-icons";
import { request } from "../services/api";

function Storysection() {
  const [myprofile, setMyProfile] = useState(null);
  const [open, setOpen] = useState(false); // Upload modal
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isVideo, setIsVideo] = useState(false);
  const [mystory, setMystory] = useState([]); // my stories
  const [storybox, setStorybox] = useState(false); // Story viewer
  const [currentIndex, setCurrentIndex] = useState(0); // current story index
  const [following, setfollowing] = useState([]);
  const [otherstory, setotherstory] = useState(false); // other user story modal
  const [selectedUserStories, setSelectedUserStories] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const token = localStorage.getItem("token");
  const headers = {
    Authorization: token ? `Bearer ${token}` : "",
  };

  // Fetch profile + stories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const profile = await request("/session/story");
        setMyProfile(profile.main_id);
        setMystory(profile.main_id.story || []);
        setfollowing(profile.following || []);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);

  // Handle file select
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setIsVideo(selected.type.startsWith("video/"));
    setPreview(URL.createObjectURL(selected));
  };

  // Handle upload
  const handleUpload = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("story", file);

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/session/story/upload`, {
        method: "POST",
        credentials: "include",
        body: formData,
        headers: headers,
      });

      const data = await res.json();
      console.log("Story uploaded:", data);

      setMystory((prev) => [data, ...prev]);

      // Reset modal
      setFile(null);
      setPreview(null);
      setIsVideo(false);
      setOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  // Navigate stories
  const nextStory = () => {
    const stories = otherstory ? selectedUserStories : mystory;
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    const stories = otherstory ? selectedUserStories : mystory;
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  return (
    <>
      <div className={style.Storysection}>
        {/* My Story Avatar */}
        <div className={style.left_storysection}>
          <img
            className={style.avater}
            src={
              myprofile?.avatar
                ? `${process.env.REACT_APP_API_URL}${myprofile.avatar}`
                : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
            }
            alt="story"
            onClick={() => {
              setStorybox(true);
              setCurrentIndex(0); // start from first story
            }}
          />
          <FontAwesomeIcon
            className={style.plus}
            icon={faCirclePlus}
            color="#F65275"
            onClick={() => setOpen(true)}
          />
        </div>

        {/* Following users avatars */}
        <div className={style.otherstory_profile}>
          {following.length > 0 && following.map((user, i) => (
            <img
              key={i}
              className={`${style.avater} ${style.active_avater}`}
              src={
                user?.avatar
                  ? `${process.env.REACT_APP_API_URL}${user.avatar}`
                  : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
              }
              alt="story"
              onClick={() => {
                setotherstory(true);
                setCurrentIndex(0);
                setSelectedUserStories(user.story || []);
                setSelectedUser(user);
              }}
            />
          ))}
        </div>
      </div>

      {/* My Story Viewer Modal */}
      {storybox && mystory.length > 0 && (
        <div className={style.overlay_story_box}>
          <FontAwesomeIcon
            icon={faX}
            className={style.close_btn}
            onClick={() => setStorybox(false)}
          />
          <button className={style.story_btn} onClick={prevStory}>
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>

          <div className={style.story_box}>
            <div className={style.story_header}>
              <img
                src={
                  myprofile?.avatar
                    ? `${process.env.REACT_APP_API_URL}${myprofile.avatar}`
                    : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
                }
                alt="profile"
                className={style.story_profile}
              />
              <div className={style.profile_details}>
                <p className={style.story_name}>{myprofile.username}</p>
                <p className={style.date}>2026/02/16</p>
              </div>
            </div>
            {mystory[currentIndex] && (
              mystory[currentIndex].url.endsWith(".mp4") ? (
                <video
                  src={`${process.env.REACT_APP_API_URL}${mystory[currentIndex].url}`}
                  controls
                  className={style.story_item}
                />
              ) : (
                <img
                  src={`${process.env.REACT_APP_API_URL}${mystory[currentIndex].url}`}
                  alt="story"
                  className={style.story_item}
                />
              )
            )}
          </div>

          <button className={style.story_btn} onClick={nextStory}>
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
      )}

      {/* Other User Story Viewer Modal */}
      {otherstory && selectedUserStories.length > 0 && selectedUser && (
        <div className={style.overlay_story_box}>
          <FontAwesomeIcon
            icon={faX}
            className={style.close_btn}
            onClick={() => setotherstory(false)}
          />
          <button className={style.story_btn} onClick={prevStory}>
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>

          <div className={style.story_box}>
            <div className={style.story_header}>
              <img
                src={
                  selectedUser?.avatar
                    ? `${process.env.REACT_APP_API_URL}${selectedUser.avatar}`
                    : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
                }
                alt="profile"
                className={style.story_profile}
              />
              <p className={style.story_name}>{selectedUser.username}</p>
            </div>
            {selectedUserStories[currentIndex] && (
              selectedUserStories[currentIndex].url.endsWith(".mp4") ? (
                <video
                  src={`${process.env.REACT_APP_API_URL}${selectedUserStories[currentIndex].url}`}
                  controls
                  className={style.story_item}
                />
              ) : (
                <img
                  src={`${process.env.REACT_APP_API_URL}${selectedUserStories[currentIndex].url}`}
                  alt="story"
                  className={style.story_item}
                />
              )
            )}
          </div>

          <button className={style.story_btn} onClick={nextStory}>
            <FontAwesomeIcon icon={faArrowRight} />
          </button>
        </div>
      )}

      {/* Upload Modal */}
      {open && (
        <div className={style.overlay}>
          <div className={style.modal}>
            <h2>Create Story</h2>
            <input type="file" accept="image/*,video/*" onChange={handleFileChange} />
            {preview && (
              isVideo ? (
                <video src={preview} className={style.preview} controls />
              ) : (
                <img src={preview} alt="preview" className={style.preview} />
              )
            )}
            <div className={style.actions}>
              <button
                onClick={() => {
                  setOpen(false);
                  setFile(null);
                  setPreview(null);
                  setIsVideo(false);
                }}
              >
                Cancel
              </button>
              <button onClick={handleUpload}>Upload</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Storysection;
