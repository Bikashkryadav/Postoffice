import React from 'react'
import style from "./style/Message.module.css"
import Nav from "../components/Nav"
import Inlineprofile from '../components/inlineprofile'
import Chat from '../components/chat'
function Message() {
    return (
        <>
            <div className={style.Message}>
                <div>
                    <Nav />
                </div>
                <div className={style.message_container}>
                    <div className={style.message_container_left}>
                        <Inlineprofile/>
                    </div>
                    <div className={style.message_container_right}>
                        <Chat />
                    </div>
                </div>
                <div></div>
            </div>
        </>
    )
}

export default Message