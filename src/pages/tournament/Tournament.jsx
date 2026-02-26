import React from 'react'
import Main from '../../components/main/Main'
import tournament from '../../assets/photos/tournament.png'
import Calendar from '../../components/calendar/Calendar'
import { Link } from 'react-router-dom'
import tournaments from '../../assets/photos/tournaments.png'
const Tournament = () => {
    return (
        <div className='tournament'>
            <Main img={tournament} title='TOURNAMENT' />
            <Calendar />
            <div className="place bg-main !px-[clamp(20px,5vw,80px)]">
                <h3 className='text-[#7DC143] font-[800] text-[clamp(24px,3vw,32px)] leading-[100%] uppercase !pb-[80px]'>Tournaments that have taken place</h3>
                <div className="boxes">
                    <div className="!mb-[clamp(60px,5vw,120px)] box flex flex-col md:flex-row md:gap-[40px] gap:[20px] md:items-center">
                        <div className="img-box !mb-[20px]">
                            <img className='w-full h-full min-h-[200px]' src={tournaments} alt="" />
                        </div>
                        <div className="text-box">
                            <h3 className='!mb-[12px] text-[#7DC143] font-[800] text-[clamp(18px,3vw,24px)] uppercase leading-[100%]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </h3>
                            <p className='!mb-[40px] font-[700] text-[16px] text-[#fff] uppercase leading-[100%]'>Lorem Ipsum is</p>
                        </div>
                    </div>
                    <div className="!mb-[clamp(60px,5vw,120px)] box flex flex-col md:flex-row gap-[20px] md:gap-[40px] md:items-center">
                        <div className="img-box">
                            <img className='w-full h-full  min-h-[200px]' src={tournaments} alt="" />
                        </div>
                        <div className="text-box">
                            <h3 className='!mb-[12px] text-[#7DC143] font-[800] text-[clamp(18px,3vw,24px)] uppercase leading-[100%]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </h3>
                            <p className='!mb-[clamp(10px,3vw,40px)] font-[700] text-[16px] text-[#fff] uppercase leading-[100%]'>Lorem Ipsum is</p>
                            <button className='bg-[#fff] !px-[clamp(24px,3vw,48px)] !py-[clamp(9px,2vw,18px)]'><Link className='uppercase text-[#7DC143] font-[800] text-[clamp(16px,2vw,24px)] leading-[100%] uppercase'>SHOW MORE</Link></button>
                        </div>
                    </div>
                    <div className="!mb-[clamp(60px,5vw,120px)] box flex flex-col md:flex-row gap-[20px] md:gap-[40px] md:items-center">
                        <div className="img-box">
                            <img className='w-full h-full  min-h-[200px]' src={tournaments} alt="" />
                        </div>
                        <div className="text-box">
                            <h3 className='!mb-[12px] text-[#7DC143] font-[800] text-[clamp(18px,3vw,24px)] uppercase leading-[100%]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </h3>
                            <p className='!mb-[clamp(10px,3vw,40px)] font-[700] text-[16px] text-[#fff] uppercase leading-[100%]'>Lorem Ipsum is</p>
                            <button className='bg-[#fff] !px-[clamp(24px,3vw,48px)] !py-[clamp(9px,2vw,18px)]'><Link className='uppercase text-[#7DC143] font-[800] text-[clamp(16px,2vw,24px)] leading-[100%] uppercase'>SHOW MORE</Link></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Tournament