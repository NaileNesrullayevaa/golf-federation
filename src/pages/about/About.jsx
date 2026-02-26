import React from 'react'
import about from '../../assets/photos/about.png'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination } from 'swiper/modules'
import './about.scss'
import version from '../../assets/photos/vision.png'
import mission from '../../assets/photos/mission.png'
import core from '../../assets/photos/core.png'
import number1 from '../../assets/svg/number1.svg'
import number2 from '../../assets/svg/number2.svg'
import number3 from '../../assets/svg/number3.svg'
const About = () => {
    return (
        <div className='about bg-[#1B2E29]'>
            <div className='main   relative h-[100vh] ' style={{
                backgroundImage: `url(${about})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "top"
            }}>
                <p className='absolute top-[50%] -translate-y-1/2 left-[clamp(20px,6vw,100px)] font-[900] text-[clamp(30px,5vw,64px)] text-[#fff] w-[50%]'>ABOUT AZERBAIJAN GOLF FEDERATION</p>
            </div>
            <section className="content !px-[clamp(20px,6vw,80px)] flex flex-col md:flex-row   !pt-[80px] !pb-[120px]">
                <h2 className='w-[100%] md:w-[52%] font-[900] text-[#7DC143] text-[clamp(30px,5vw,64px)] leading-[100%]'>AZERBAIJAN GOLF FEDERATION</h2>
                <p className='w-[100%] !mt-[40px] md:!mt-[0px] md:w-[42%] text-[clamp(18px,5vw,26px)] font-normal leading-[100%] text-[#fff] !pr-[0px] md:!pr-[clasmp(20px,3vw,40px)]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
            </section>
            <section className="history !px-[clamp(20px,6vw,80px)] !pb-[120px]">
                <h2 className='!mb-[clamp(40px,6vw,120px)] relative inline-block text-[#7DC143] text-[clamp(30px,5vw,64px)] font-[900]'>OUR HISTORY
                    <span className='absolute left-0 bottom-0 h-[3px] bg-[#fff] w-1/2'></span>
                </h2>
                <Swiper
                    modules={[Pagination]}
                    pagination={{ clickable: true }}
                    className='boxes'
                    slidesPerView={1}
                    centeredSlides={true}
                    autoHeight={true}
                >
                    <SwiperSlide className='overflow-hidden'>
                        <div className="box flex flex-col md:flex-row gap-[clamp(20px,4vw,60px)]">
                            <h2 className='text-[clamp(40px,6vw,128px)] font-[900] w-full md:w-[40%] text-center text-[#7DC143]'>1993</h2>
                            <p className='w-[90%] !m-[auto] border-2 border-[#7DC143] md:w-[60%] text-center !px-[clamp(20px,5vw,70px)] !py-[clamp(10px,5vw,50px)]  font-normal text-[clamp(16px,4vw,26px)] text-[#fff] rounded-[40px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into </p>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="box flex flex-col md:flex-row gap-[clamp(20px,4vw,60px)]">
                            <h2 className='text-[clamp(40px,6vw,128px)] font-[900] w-full md:w-[40%] text-center text-[#7DC143]'>1993</h2>
                            <p className='w-[90%] !m-[auto] border-2 border-[#7DC143]  md:w-[60%] text-center !px-[clamp(20px,5vw,70px)] !py-[clamp(10px,5vw,50px)]  font-normal text-[clamp(16px,4vw,26px)] text-[#fff] rounded-[40px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into </p>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide className='overflow-hidden w-fit!'>
                        <div className="box flex flex-col md:flex-row gap-[clamp(20px,4vw,60px)]">
                            <h2 className='text-[clamp(40px,6vw,128px)] font-[900] w-full md:w-[40%] text-center text-[#7DC143]'>1993</h2>
                            <p className='w-[90%] !m-[auto] border-2 border-[#7DC143]  md:w-[60%] text-center !px-[clamp(20px,5vw,70px)] !py-[clamp(10px,5vw,50px)]  font-normal text-[clamp(16px,4vw,26px)] text-[#fff] rounded-[40px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into </p>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="box flex flex-col md:flex-row gap-[clamp(20px,4vw,60px)]">
                            <h2 className='text-[clamp(40px,6vw,128px)] font-[900] w-full md:w-[40%] text-center text-[#7DC143]'>1993</h2>
                            <p className='w-[90%] !m-[auto] border-2 border-[#7DC143]  md:w-[60%] text-center !px-[clamp(20px,5vw,70px)] !py-[clamp(10px,5vw,50px)]  font-normal text-[clamp(16px,4vw,26px)] text-[#fff] rounded-[40px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into </p>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </section>
            <section className="vision !px-[clamp(20px,5vw,80px)] text-center text-[clamp(40px,7vw,110px)] font-[400] text-[#7DC143] leading-[100%]">
                <h2 className='!mb-[100px]'>Vision, Mission Statement
                    and Values</h2>
                <div className="boxes flex flex-col gap-[80px]">
                    <div className="box  flex flex-col sm:flex-row items-center  w-full sm:w-[90%] lg:w[70%] justify-start gap-[clamp(20px,4vw,60px)]">
                        <div className="img-box w-full sm:w-[45%] relative">
                            <img className='w-full h-full' src={version} alt="" />
                            <img src={number1} className='absolute top-[0px] left-[40%] sm:top-[0px] sm:left-[30%] w-[clamp(25px,4vw,64px)] h-[clamp(25px,4vw,64px)]' alt="" />
                        </div>
                        <div className="text-box w-full sm:w-[50%]">
                            <h3 className='text-[clamp(20px,4vw,40px)] font-bold text-[#fff] !mb-[10px]'>Our Vision:</h3>
                            <span className='text-[clamp(20px,4vw,32px)] font-[400] leading-[100%] text-[#fff] block'>Uneekor Simulators indoor golf practice has never been better. People can came over there and take booking simulators for hours.
                            </span>
                        </div>
                    </div>
                    <div className="box   flex flex-col sm:flex-row  sm:flex-row-reverse items-center  w-full sm:w-[90%] lg:w-[70%] !ml-[auto] gap-[clamp(20px,4vw,60px)]">
                        <div className="img-box w-full sm:w-[45%] relative">
                            <img className='w-full max-h-[460px] h-full' src={mission} alt="" />
                            <img src={number2} className='absolute top-[20%] left-[10%]  sm:top-[20%] sm:left-[10px]  md:top-[20%] md:left-[20px]   w-[clamp(25px,4vw,64px)] h-[clamp(25px,4vw,64px)]' alt="" />
                        </div>
                        <div className="text-box w-full sm:w-[50%]">
                            <h3 className='text-[clamp(20px,4vw,40px)] font-bold text-[#fff] !mb-[10px]'>Mission Statement:</h3>
                            <span className='text-[clamp(20px,4vw,32px)] font-[400] leading-[100%] text-[#fff] block'>Uneekor Simulators indoor golf practice has never been better. People can came over there and take booking simulators for hours.
                            </span>
                        </div>
                    </div>
                    <div className="box  flex-col sm:flex-row flex items-center  w-full sm:w-[90%] lg:w-[70%] gap-[clamp(20px,4vw,60px)]">
                        <div className="img-box w-full sm:w-[45%] relative">
                            <img className='w-full h-full' src={core} alt="" />
                            <img src={number3} className='absolute top-[clamp(-20px,5vw,30px)] !left-[50%] sm:top-[0px] sm:left-[50%] md:top-[0px] md:left-[50%]  w-[clamp(25px,4vw,64px)] h-[clamp(25px,4vw,64px)] max-[380px]:left-[40px] min-[381px]:max-[640px]:left-[70px]' alt="" />
                        </div>
                        <div className="text-box w-full md:w-[50%]">
                            <h3 className='text-[clamp(20px,4vw,40px)] font-bold text-[#fff] !mb-[10px]'>Core Values:</h3>
                            <span className='text-[clamp(20px,4vw,32px)] font-[400] leading-[100%] text-[#fff] block'>Uneekor Simulators indoor golf practice has never been better. People can came over there and take booking simulators for hours.
                            </span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
export default About