import React from 'react'
import style from "./style/Home_side.module.css"
import profile from "../logo/profile (2).png"
function Home_side() {
  return (
    <>
      <div className={style.home_side_contener}>
        <div className={style.self_profile}>
          <div className={style.profile_details}>
            <img className={style.profile_img} src={profile} alt='Profile' />
            <p>Username</p>
          </div>
          <button className={style.plus_btn}>+</button>
        </div>
        <div className={style.suggention_list}>
          <p>Suggestion List</p>
        </div>
      </div>
    </>
  )
}

export default Home_side