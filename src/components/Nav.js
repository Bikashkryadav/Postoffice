import React, { useState } from 'react'
import style from "./style/Nav.module.css"
import Logo from '../logo/logo1.png'
import { NavLink } from 'react-router-dom'
function Nav() {
  const [morebox, setmorebox] = useState(false)
  const [Notifactionsbox, setNotifactionsbox] = useState(false)
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  }

  return (
    <>

      <desktop>
        <div className={style.desktop_nav_contener}>
          <div className={style.logo_contener}>
            <img src={Logo} alt='Logo' />
          </div>
          <div className={style.desktop_nav_links}>

            <NavLink className={style.nav_link} to='/'>Home</NavLink>

            <NavLink className={style.nav_link} to='/Explore'>Explore</NavLink>

            <NavLink className={style.nav_link} to='/Reels'>Reels</NavLink>

            <NavLink className={style.nav_link} to='/Message'>Message</NavLink>

            <p className={style.nav_link} onClick={() => { setNotifactionsbox(!Notifactionsbox) }}>Notifactions</p>

            <NavLink className={style.nav_link} to='/Profile'>Profile</NavLink>

            <div onClick={() => setmorebox(!morebox)} className={style.nav_link_wrapper}>
              <p className={style.nav_link}>More</p>
            </div>
            {morebox && (
              <div className={`${style.more_contener} ${morebox ? style.show : ''}`}>
                <button className={style.more_btn}>Setting</button>
                <button className={style.more_btn_logout} onClick={() => { logout() }}>Log Out</button>
              </div>
            )}
            {Notifactionsbox && (
              <>
                <div className={style.Notifactionsbox}>

                </div>
              </>
            )}
          </div>
        </div>
      </desktop>
    </>
  )
}

export default Nav