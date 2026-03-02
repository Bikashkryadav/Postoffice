import React from 'react'
import Nav from "../components/Nav"
import style from "./style/Explore.module.css"
import Reelscontener from '../components/Reels_contener'
function Explore() {
  return (
    <div className={style.Explore}>
      <div>
        <Nav />
      </div>
      <div className={style.Explore_Container}>
        <Reelscontener />
      </div>
      <div></div>
    </div>
  )
}

export default Explore