import React from 'react'
import Main from '../../components/main/Main'
import event from '../../assets/photos/tournament.png'
import Calendar from '../../components/calendar/Calendar'
import event1 from '../../assets/photos/club1.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import left from '../../assets/svg/leftt.svg'
import right from '../../assets/svg/rightt.svg'
import { Navigation } from 'swiper/modules'
const Events = () => {
    return (
        <div className='events'>
            <Main img={event} title='EVENTS' />
            <Calendar />
            <div className='bg-main px-[clamp(20px,5vw,80px)]'>
                <h2 className='text-[#7DC143] font-[800] text-[clamp(20px,3vw,32px)]'>Tournaments that have taken place</h2>
                <div className="mt-[clamp(40px,4vw,80px)] box flex flex-col  md:flex-row gap-[clamp(20px,3vw,40px)]">
                    <div className="relative left-box w-full sm:w-[100%] md:w-[35%] h-full">
                        <div className="buttons absolute inset-0 z-[99999999] top-[50%]  flex justify-between">
                            <img id='prev' className='w-[29px] h-[29px]' src={left} alt="" />
                            <img id='next' className='w-[29px] h-[29px]' src={right} alt="" />
                        </div>
                        <Swiper
                            slidesPerView={1}
                            modules={[Navigation]}
                            navigation={{
                                prevEl: '#prev',
                                nextEl: '#next'
                            }}
                            loop={true}
                        >
                            <SwiperSlide>
                                <div className="left">
                                    <img className='w-full h-full min-h-[200px]' src={event1} alt="" />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="left">
                                    <img className='w-full h-full min-h-[200px]' src={event1} alt="" />
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="left">
                                    <img className='w-full h-full min-h-[200px]' src={event1} alt="" />
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    </div>
                    <div className="right w-full sm:w-[100%]  md:w-[65%]">
                        <h4 className='text-[#7DC143] leading-[100%] font-[800] text-[clamp(20px,3vw,32px)] mb-[25px]'>Lorem Ipsum is simply dummy text of the printing </h4>
                        <p className='mb-[20px] text-[#fff] text-[clamp(18px,2vw,24px)] font-[800] leading-[100%]'>Təşkilatçı:</p>
                        <p className='mb-[20px] text-[#fff] text-[clamp(18px,2vw,24px)] font-[800] leading-[100%]'>ÜNVAN:</p>
                        <p className='mb-[20px] text-[#fff] text-[clamp(18px,2vw,24px)] font-[800] leading-[100%]'>TARİX:</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Events