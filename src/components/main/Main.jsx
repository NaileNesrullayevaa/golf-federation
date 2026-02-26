import React from 'react'
import './main.scss'
const Main = ({ img, title }) => {
    return (
        <div className='main   relative h-[100vh] ' style={{
            backgroundImage: `url(${img})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            backgroundPosition: "top"
        }}>
            {/* <p className='absolute top-[50%] -translate-y-1/2 left-[clamp(20px,6vw,100px)] font-[900] text-[clamp(30px,5vw,64px)] text-[#fff] w-[50%]'>{title}</p> */}
            <p className='absolute md:pt-[100px] top-[50%] -translate-y-1/2 left-[50%] -translate-x-1/2   font-[900] text-[clamp(24px,4vw,64px)] text-[#fff]'>{title}</p>

        </div>
    )
}

export default Main

