import React from 'react'
import Nav from "../components/Nav"
import Reelscontener from '../components/Reels_contener'
import style from "./style/Reels.module.css"
function Reels() {
  return (
    <>
      <div className={style.contener}>
        <div className={style.nav_contener}>
          <Nav />
        </div>
        <div className={style.reel_contener}>
          <Reelscontener />
        </div>
        <div></div>
      </div>
    </>
  )
}

export default Reels