import React from 'react'
import Main from '../../components/main/Main'
import national from '../../assets/photos/national.png'
import team from '../../assets/photos/team.png'
const NationalTeam = () => {
    return (
        <div className='national'>
            <Main img={national} title='NATIONAL TEAM' />
            <div className='bg-main px-[clamp(20px,5vw,80px)] py-[clamp(40px,8vw,120px)]'>
                <div className="top-text w-full md:w-[80%]">
                    <h2 className='font-[900] text-[clamp(24px,4vw,48px)] leading-[140%] text-[#7DC143] uppercase'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h2>
                    <p className='mt-[40px] font-[400] text-[clamp(18px,3vw,24px)] leading-[140%] uppercase text-[#fff]'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                </div>
            </div>
            <div className="center w-full ">
                <h2 className=' md:text-center px-[clamp(20px,5vw,80px)] py-[clamp(20px,3vw,60px)] font-[900] text-[clamp(18px,4vw,48px)] leading-[140%] text-[#fff] uppercase bg-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h2>
            </div>
            <div className="box bg-main px-[clamp(20px,5vw,80px)] py-[clamp(40px,8vw,120px)] flex flex-col md:flex-row items-center gap-[40px] md:gap-[20px]">
                <div className="w-full md:w-[50%] left-box text-[#fff] text-[clamp(18px,3vw,24px)] leading-[140%] uppercase">
                    <h3 className='mb-[20px] font-[700]'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an </h3>
                    <p className='font-[400]'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                </div>
                <div className="w-full md:w-[50%] right-box">
                    <img src={team} className='w-full h-full' alt="" />
                </div>
            </div>
            <div className="rs bg-main px-[clamp(20px,5vw,80px)] pb-[clamp(10px,4vw,40px)] ">
                <p className=' font-[300] text-[clamp(20px,4vw,48px)] leading-[140%] text-[#fff] w-full md:w-[70%] !mx-auto text-center'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            </div>
        </div>
    )
}
export default NationalTeam