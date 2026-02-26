import React from 'react'
import Title from '../../components/title/Title'
import news from '../../assets/photos/newsfoto.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import newsfoto from '../../assets/photos/newsfoto.png'
import arrow from '../../assets/svg/arrow.svg'
import white from '../../assets/svg/white.svg'
import { Link } from 'react-router-dom'
import { Navigation } from 'swiper/modules'
import left from '../../assets/svg/left.svg'
import right from '../../assets/svg/right.svg'
const NewsDetail = () => {
    return (
        <div className='news-detail'>
            <Title title='News' />
            <div className="content bg-main !pl-[clamp(20px,5vw,80px)] !pr-[clamp(20px,5vw,80px)]  xl:!pr-[0px]  !pt-[clamp(60px,5vw,120px)]">
                <div className="text-box w-[100%] lg:w-[90%] !m-[auto]  !pb-[clamp(60px,5vw,120px)]">
                    <h2 className='text-[#fff] !mb-[80px]  text-[clamp(24px,4vw,48px)] font-[800] text-center leading-[100%]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h2>
                    <div className="text w-[100%] lg:w-[80%] !m-[auto]">
                        <div className="img-box !mb-[clamp(40px,4vw,80px)]">
                            <img className='w-full h-full object-cover' src={news} alt="" />
                        </div>
                        <p className='text-[#fff] font-[800] text-[24px] leading-[140%]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, <br /> <br />
                            <span className='font-[500]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. <br /> <br />
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</span></p>
                    </div>
                </div>
                <div className="other">
                    <h2 className='text-[clamp(30px,4vw,64px)]  text-[#7DC143] font-[900] uppercase relative inline-block !mb-[20px]'>OTHER NEWS <span className='absolute bottom-[0px]  left-[0px] w-[50%] h-[3px]  bg-[#fff]'></span></h2>
                    <div className="buttons lg:!pr-[clamp(20px,5vw,80px)] flex items-center gap-[clamp(6px,3vw,12px)] justify-end">
                        <img className='prevBtn w-[clamp(30px,6vw,62px)] h-[clamp(30px,4vw,62px)]' src={left} alt="" />
                        <img className='nextBtn w-[clamp(30px,6vw,62px)] h-[clamp(30px,4vw,62px)]' src={right} alt="" />
                    </div>
                    <Swiper
                        className='!mt-[30px]'
                        modules={[Navigation]}
                        navigation={{
                            nextEl: ".nextBtn",
                            prevEl: ".prevBtn",
                        }}
                        spaceBetween={20}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                            },
                            768: {
                                slidesPerView: 2,
                            },
                            1280: {
                                slidesPerView: 2.2,
                            },
                        }}>
                        <SwiperSlide>
                            <div className="box relative min-h-[300px]">
                                <img className='block absolute top-0 h-[300px]' src={white} alt="" />
                                {/* <div className='main  absolute inset-[0] !p-[clamp(5px,3vw,20px)]  flex flex-col'>
                                    <div className="img-box !mb-[15px]">
                                        <img className='w-full h-full object-cover' src={newsfoto} alt="" />
                                    </div>
                                    <h3 className='font-[900] text-[clamp(12px,3vw,24px)] leading-none text-main !mb-[15px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
                                    <p className='font-[500] w-[80%] text-[clamp(12px,3vw,20px)] leading-none text-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever</p>
                                </div> */}
                                {/* <button className='absolute bottom-[0] right-[0] !px-[clamp(8px,2vw,21px)] !py-[clamp(6px,2vw,14px)] rounded-[12px]  border-3 border-[yellow]'><img className='w-[clamp(20px,3vw,44px)] h-[clamp(20px,4vw,44px)]' src={arrow} alt="" /></button> */}
                            </div>
                        </SwiperSlide>
                        {/* <SwiperSlide>
                            <div className="box relative">
                                <img className='w-full object-contain h-full' src={white} alt="" />
                                <div className='main  absolute inset-[0]  !p-[clamp(5px,3vw,20px)]  flex flex-col'>
                                    <div className="img-box !mb-[15px]">
                                        <img className='w-full h-full object-cover' src={newsfoto} alt="" />
                                    </div>
                                    <h3 className='font-[900] text-[clamp(12px,3vw,24px)] leading-none text-main !mb-[15px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
                                    <p className='font-[500] w-[80%] text-[clamp(12px,3vw,20px)] leading-none text-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever</p>
                                </div>
                                <button className='absolute bottom-[0] right-[0] !px-[clamp(8px,2vw,21px)] !py-[clamp(6px,2vw,14px)] rounded-[12px]  border-3 border-[yellow]'><img className='w-[clamp(20px,3vw,44px)] h-[clamp(20px,4vw,44px)]' src={arrow} alt="" /></button>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="box relative">
                                <img className='w-full object-contain h-full' src={white} alt="" />
                                <div className='main  absolute inset-[0]  !p-[clamp(5px,3vw,20px)]  flex flex-col'>
                                    <div className="img-box !mb-[15px]">
                                        <img className='w-full h-full object-cover' src={newsfoto} alt="" />
                                    </div>
                                    <h3 className='font-[900] text-[clamp(12px,3vw,24px)] leading-none text-main !mb-[15px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
                                    <p className='font-[500] w-[80%] text-[clamp(12px,3vw,20px)] leading-none text-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever</p>
                                </div>
                                <button className='absolute bottom-[0] right-[0] !px-[clamp(8px,2vw,21px)] !py-[clamp(6px,2vw,14px)] rounded-[12px]  border-3 border-[yellow]'><img className='w-[clamp(20px,3vw,44px)] h-[clamp(20px,4vw,44px)]' src={arrow} alt="" /></button>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="box relative">
                                <img className='w-full object-contain h-full' src={white} alt="" />
                                <div className='main  absolute inset-[0]  !p-[clamp(5px,3vw,20px)]  flex flex-col'>
                                    <div className="img-box !mb-[15px]">
                                        <img className='w-full h-full object-cover' src={newsfoto} alt="" />
                                    </div>
                                    <h3 className='font-[900] text-[clamp(12px,3vw,24px)] leading-none text-main !mb-[15px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
                                    <p className='font-[500] w-[80%] text-[clamp(12px,3vw,20px)] leading-none text-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever</p>
                                </div>
                                <button className='absolute bottom-[0] right-[0] !px-[clamp(8px,2vw,21px)] !py-[clamp(6px,2vw,14px)] rounded-[12px]  border-3 border-[yellow]'><img className='w-[clamp(20px,3vw,44px)] h-[clamp(20px,4vw,44px)]' src={arrow} alt="" /></button>
                            </div>
                        </SwiperSlide> */}
                    </Swiper>
                </div>
            </div>
        </div>
    )
}
export default NewsDetail