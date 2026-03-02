import React from 'react'
import style from "./style/inlineprofile.module.css"
function Inlineprofile() {
    return (
        <>
            <div className={style.Inlineprofile}>
                <div className={style.avater}>
                    <img className={style.avater_img} src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1H8VjnVXzXvTbyZfAnxyQWdnZ9pjtV-Y_kA&s' alt='profile' />
                    <p className={style.username}>username</p>
                </div>
                <div></div>
            </div>
        </>
    )
}

export default Inlineprofile
