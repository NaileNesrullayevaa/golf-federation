import React from 'react'

const Calendar = () => {
    return (
        <div className='bg-main !px-[clamp(20px,5vw,80px)] !pt-[clamp(40px,5vw,120px)]'>
            <h2 className='inline-block text-[#fff] uppercase font-[800] text-[clamp(30px,4vw,72px)] relative'>Calendar <span className='absolute bottom-[0] left-[0] w-[50%] h-[3px]  bg-[#7DC143]'></span></h2>
            <div className="buttons !pt-[clamp(20px,4vw,80px)] !pb-[clamp(40px,5vw,100px)] grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 items center gap-[40px]">
                <button className='font-[900] text-[56px] leading-[100%] !px-[clamp(20px,4vw,50px)] !py-[clamp(4px,1vw,9px)] bg-[#fff] text-main'>2022</button>
                <button className='font-[900] text-[56px] leading-[100%]  !px-[clamp(20px,4vw,50px)] !py-[clamp(4px,1vw,9px)] text-[#fff] bg-[#7DC143]'>2023</button>
                <button className='font-[900] text-[56px] leading-[100%]  !px-[clamp(20px,4vw,50px)] !py-[clamp(4px,1vw,9px)] bg-[#fff] text-main'>2024</button>
            </div>
            <ul className="flex flex-wrap lg:justify-between gap-2 text-white text-[20px] font-semibold !pb-6">
                <li>JANUARY</li>
                <li>FEBRUARY</li>
                <li>MARCH</li>
                <li>APRIL</li>
                <li>MAY</li>
                <li>JUNE</li>
                <li>JULY</li>
                <li>AUGUST</li>
                <li>SEPTEMBER</li>
                <li>OCTOBER</li>
                <li>NOVEMBER</li>
                <li>DECEMBER</li>
            </ul>
            <hr className="border-[#7DC143] !pb-[40px]" />
        </div>
    )
}

export default Calendar