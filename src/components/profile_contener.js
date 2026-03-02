import React, { useEffect, useState } from 'react';
import style from "./style/profile.module.css";
import Loading from './loading';
import { request } from "../services/api";
import CreatePost from './Createpost';
import Createreels from './CreateReels';
import Chat from './chat';
import { updateStatus } from "../api/status"; // updated helper
import Postdisplay from './Postdisplay';
import Reelsdisplay from './Reelsdisplay'

function Profile_contener({ status, details }) {
  const [bottom, setBottom] = useState("Post");
  const [isEdit, setIsEdit] = useState(false);
  const [bio, setBio] = useState(details?.bio || "");
  const [avatar, setAvatar] = useState(null);
  const [createpots, setcreatepost] = useState(false);
  const [createreels, setcreatereels] = useState(false);
  const [messagebox, setmessagebox] = useState(false);
  const [statusBtn, setStatusBtn] = useState(status); // dynamic button text
  const [displaypost, setdisplaypost] = useState([])
  const [displayreels,setdisplayreels] = useState([])
  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("bio", bio);
      if (avatar) formData.append("avatar", avatar);

      await request("/session/update", "PUT", formData);
      window.location.reload();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleStatusClick = async () => {
    try {
      const res = await updateStatus({ status: statusBtn, id: details.main_id });
      setStatusBtn(res); // update button dynamically
      console.log(res)
    } catch (err) {
      console.error("Status update failed:", err);
    }
  };

  useEffect(() => {
    const bottomhandel = async () => {
      const id = details.main_id
      try {
        const data = await request("/session/profle/post", "POST", { id })
        setdisplaypost(data.posts)
        setdisplayreels(data.reels)
      } catch (error) {

      }
    }
    if (details) {
      bottomhandel()
    }
  }, [details])

  return (
    <>
      {details ? (
        <>
          {messagebox && <Chat details={details} open={messagebox} setOpen={setmessagebox} />}
          <div className={style.Profile_contener}>
            {/* ---------- HEADER ---------- */}
            <div className={style.Profile_header}>
              <div className={style.Profile_header_left}>
                <img
                  className={style.avater_img}
                  src={
                    details.avatar
                      ? `${process.env.REACT_APP_API_URL}${details.avatar}`
                      : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s"
                  }
                  alt="profile"
                />
              </div>

              <div className={style.Profile_header_right}>
                <p className={style.profile_name}>{details.username}</p>

                <div className={style.profile_details}>
                  <div className={style.profile_connecton}>
                    <p>post <b>{details.post}</b></p>
                    <p>followers <b>{details.follower}</b></p>
                    <p>following <b>{details.following}</b></p>
                  </div>

                  {/* BIO */}
                  {!isEdit ? (
                    <div className={style.bio}>{details.bio || "No bio yet"}</div>
                  ) : (
                    <textarea
                      className={style.bio}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                    />
                  )}

                  {/* BUTTONS */}
                  <div className={style.profile_buttons}>
                    {statusBtn === "Edit" && (
                      <>
                        {!isEdit ? (
                          <button className={style.profile_btn} onClick={() => setIsEdit(true)}>Edit</button>
                        ) : (
                          <>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => setAvatar(e.target.files[0])}
                            />
                            <button className={style.profile_btn} onClick={handleUpdate}>Save</button>
                            <button className={style.profile_btn} onClick={() => setIsEdit(false)}>Cancel</button>
                          </>
                        )}
                        <button className={style.profile_btn} onClick={() => setcreatepost(true)}>Post</button>
                        <button className={style.profile_btn} onClick={() => setcreatereels(true)}>Reel</button>
                      </>
                    )}

                    {statusBtn !== "Edit" && (
                      <>
                        <button className={style.profile_btn} onClick={handleStatusClick}>{statusBtn}</button>
                        <button className={style.profile_btn} onClick={() => setmessagebox(true)}>Message</button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* ---------- BOTTOM ---------- */}
            <div className={style.profile_bottom}>
              <div className={style.profile_bottom_header}>
                <button
                  className={`${style.bottom_btn} ${bottom === "Post" && style.active}`}
                  onClick={() => setBottom("Post")}
                >
                  Post
                </button>
                <button
                  className={`${style.bottom_btn} ${bottom === "Reels" && style.active}`}
                  onClick={() => setBottom("Reels")}
                >
                  Reels
                </button>
                <button
                  className={`${style.bottom_btn} ${bottom === "Save" && style.active}`}
                  onClick={() => setBottom("Save")}
                >
                  Save
                </button>
              </div>

              <div className={style.profile_bottom_bottom}>
                {bottom === "Post" && <Postdisplay posts={displaypost} />}
                {bottom === "Reels" && <Reelsdisplay reels={displayreels}/>}
                {bottom === "Save" && <div>Saved posts here</div>}
              </div>
            </div>
          </div>

          {createpots && <CreatePost open={createpots} setOpen={setcreatepost} user={details} />}
          {createreels && <Createreels open={createreels} setOpen={setcreatereels} user={details} />}
        </>
      ) : (
        <Loading />
      )}
    </>
  );
}

export default Profile_contener;
