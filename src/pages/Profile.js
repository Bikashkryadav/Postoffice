import React, { useEffect, useState } from 'react'
import Nav from "../components/Nav"
import style from "./style/profile.module.css"
import Profilecontener from '../components/profile_contener'
import { request } from '../services/api'
function Profile() {
  const [sessions, setSessions] = useState();
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const data = await request("/session/me");
        setSessions(data);
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchSessions();
  }, []);
  return (
    <div className={style.profile}>
      <div>
        <Nav />
      </div>
      <div className={style.profile_container}>
        <Profilecontener status={"Edit"} details={sessions} />
      </div>
      <div>

      </div>
    </div>
  )
}

export default Profile