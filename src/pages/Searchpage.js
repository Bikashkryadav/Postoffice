import React, { useEffect, useState } from "react";
import style from "./style/Searchpage.module.css";
import Nav from "../components/Nav";
import Profileconatiner from "../components/profile_contener";
import { useLocation, useParams } from "react-router-dom";
import { request } from "../services/api";

function Searchpage() {
  const location = useLocation();
  const params = useParams(); // get id from URL
  const passedUser = location.state?.user; // optional user from search navigation
  const [user, setUser] = useState(passedUser); // state for fetched/updated user
  const [loading, setLoading] = useState(!passedUser); // only show loading if no passedUser

  useEffect(() => {
    const fetchUser = async (id) => {
      try {
        setLoading(true);
        const data = await request(`/session/search`,"POST",{id}); // backend route /search/:id
        setUser(data); // adjust based on your backend response
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    // if we have passedUser, we can show instantly but still fetch latest data
    if (passedUser) {
      fetchUser(passedUser.main_id);
    } else if (params.id) {
      fetchUser(params.id); // if user reloads or opens URL directly
    }
  }, [passedUser, params.id]);

  if (loading || !user) return <p>Loading...</p>;

  return (
    <div className={style.Searchpage}>
        <div>
      <Nav />
        </div>
        <div>
      <Profileconatiner details={user.session} status={user.status} />
        </div>
        <div></div>
      {/* You can add posts/reels section below */}
    </div>
  );
}

export default Searchpage;
