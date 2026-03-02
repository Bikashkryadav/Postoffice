import React, { useEffect, useState } from 'react'
import Nav from "../components/Nav"
import style from "./style/Home.module.css"
import Searchbar from '../components/Searchbar'
import Postcontener from '../components/Post_contener'
import Loading from "../components/loading"
import { request } from '../services/api'
import Storysection from '../components/Storysection'
function Home() {
  const [post,setpost]= useState()
  useEffect(()=>{
    const post=async()=>{
      try {
        const data = await request("/session/post");
        setpost(data)
      } catch (error) {
        
      }
    } 
    post()
  },[])
  return (
    <>
      <div className={style.Home_contener}>
        <div className={style.nav_section}>
          <Nav />
        </div>
        <div className={style.Home_contener_wrapper}>
          <Searchbar />
          <Storysection />
          <Postcontener post={post}/>
          <Loading />
        </div>
        <div className={style.Home_side_contener}>
          {/* <Homeside /> */}
        </div>
      </div>
    </>
  )
}

export default Home