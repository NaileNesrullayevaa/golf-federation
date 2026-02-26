import React, { useState } from 'react'
import hero from '../../assets/photos/hero.png'
import { FaArrowUpLong } from "react-icons/fa6";
import federation from '../../assets/photos/federation.png'
import quotation from '../../assets/svg/quotation.svg'
import { Link } from 'react-router-dom';
import news from '../../assets/photos/news.png'
import './home.scss'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css'
import "swiper/css/pagination";
import { Autoplay, Pagination } from 'swiper/modules';
import more1 from '../../assets/photos/more1.jpg'
import more2 from '../../assets/photos/more2.jpg'
import more3 from '../../assets/photos/more3.jpg'
import more4 from '../../assets/photos/more4.jpg'
import more5 from '../../assets/photos/more5.jpg'
import insta from '../../assets/svg/insta.svg'
import sponsor1 from '../../assets/svg/sponsor1.svg'
import sponsor2 from '../../assets/svg/sponsor2.svg'
import sponsor3 from '../../assets/svg/sponsor3.svg'
import sponsor4 from '../../assets/svg/sponsor4.svg'
import sponsor5 from '../../assets/svg/sponsor5.svg'
const Home = () => {
    const [scrolling, setScrolling] = useState(false)
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <div className='bg-[#1B2E29]'>
            <section className="hero relative w-full h-[100vh] bg-cover bg-top bg-no-repeat" style={{ backgroundImage: `url(${hero})` }}>
                <div className="box absolute top-[clamp(35%,8vw,50%)] left-[10%] w-[55%] h-[100%]">
                    <h2 className='inline-block text-[clamp(20px,6vw,48px)] font-bold  text-[#1B2E29] leading-[100%] !mb-[clamp(18px,5vw,30px)]'>Redefining Motion: <span className='whitespace-nowrap inline-block text-[#7DC143]'>{' '}<span>The Future of Footwear is Here</span></span> </h2>
                    <p className='!mb-[clamp(20px,5vw,60px)] text-[20px] font-normal text-[#7DC143] leading-[100%]'>Experience unparalleled comfort and innovative design with our state-of-the-art, futuristic sports shoes. Built for champions, designed for you.</p>
                    <button className='bg-[#7DC143] rounded-[10px] !px-[16px] !py-[8px]' ><Link to='about' className='text-[24px] font-light text-[#fff]' href="">ABOUT US</Link></button>
                </div>
                <div onClick={scrollToTop} className="scroll z-[50] fixed right-[40px] bottom-[20px] border border-[#fff] !p-[30px] rounded-[50%]">
                    <FaArrowUpLong style={{ fontSize: '20px', color: '#fff' }} />
                </div>
            </section>
            <section className="federation !pb-[160px]">
                <h2 className='!font-inter !py-[120px] weight-[900] text-[clamp(30px,6vw,96px)] w-full text-[#7DC143]'>AZERBAIJAN GOLF FEDERATION</h2>
                <div className="!px-[20px] sm:!px-[40px] text bg-cover bg-center bg-no-repeat w-full h-full" style={{ backgroundImage: `url(${federation})` }}>
                    <div className="box h-[auto] w-[100%] sm:w-[80%] md:w-[60%] !m-[auto]  flex relative">
                        <img className='absolute h-[44px] md:h-[auto] left-[-20px] sm:left-[-60px] md:left-[-80px] top-[-40px] sm:top-[-60px] md:top-[-80px] ' src={quotation} alt="" />
                        <p className='leading-[100%] font-[900] text-[clamp(20px,5vw,48px)] text-[#fff] text-center'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
                        <img className='transform rotate-180 absolute  h-[44px] md:h-[auto] right-[-20px] sm:right-[-60px] md:right-[-80px] bottom-[-40px] sm:bottom-[-60px] md:bottom-[-80px]' src={quotation} alt="" />
                    </div>
                </div>
            </section>
            <section className="news !px-[clamp(20px,5vw,80px)]">
                <div className="top-box flex justify-between items-center !mb-[80px]">
                    <h2 className='font-[900] text-[clamp(24px,6vw,64px)] text-[#fff] leading-[100%]'>OUR NEWS</h2>
                    <Link to='#' className='text-[#7DC143] font-[500] text-[24px] leading-[26px]'>SHOW ALL NEWS</Link>
                </div>
                <Swiper
                    modules={[Pagination]}
                    className='!pb-[60px] !w-full'
                    spaceBetween={20}
                    pagination={{ clickable: true }}
                    // autoplay={{ delay: 3000, disableOnInteraction: false }}
                    loop={true}
                    breakpoints={{
                        0: { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 10 },
                        640: { slidesPerView: 2, slidesPerGroup: 2, spaceBetween: 20 },
                        1024: { slidesPerView: 3, slidesPerGroup: 3, spaceBetween: 30 },
                    }}
                >
                    <SwiperSlide>
                        <div className="img-box relative">
                            <img className='w-full h-[500px]' src={news} alt="" />
                            <div className="text w-full">
                                <p className='absolute bottom-[30px] left-[clamp(10px,2vw,20px)] font-[900] text-[clamp(16px,4vw,25px)] leading-[100%] text-[#fff] right-[20px]'>KazakhstanCup2024
                                    golf tournament</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="img-box">
                            <img className='w-full h-[500px]' src={news} alt="" />
                            <div className="text w-full">
                                <p className='absolute bottom-[30px] left-[clamp(10px,2vw,20px)] font-[900] text-[clamp(16px,4vw,25px)] leading-[100%] text-[#fff] right-[20px]'>KazakhstanCup2024
                                    golf tournament</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="img-box">
                            <img className='w-full h-[500px]' src={news} alt="" />
                            <div className="text w-full">
                                <p className='absolute bottom-[30px] left-[clamp(10px,2vw,20px)] font-[900] text-[clamp(16px,4vw,25px)] leading-[100%] text-[#fff] right-[20px]'>KazakhstanCup2024
                                    golf tournament</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="img-box">
                            <img className='w-full h-[500px]' src={news} alt="" />
                            <div className="text w-full">
                                <p className='absolute bottom-[30px] left-[clamp(10px,2vw,20px)] font-[900] text-[clamp(16px,4vw,25px)] leading-[100%] text-[#fff] right-[20px]'>KazakhstanCup2024
                                    golf tournament</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="img-box">
                            <img className='w-full h-[500px]' src={news} alt="" />
                            <div className="text w-full">
                                <p className='absolute bottom-[30px] left-[clamp(10px,2vw,20px)] font-[900] text-[clamp(18px,5vw,25px)] leading-[100%] text-[#fff] right-[20px]'>KazakhstanCup2024
                                    golf tournament</p>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="img-box">
                            <img className='w-full h-[500px]' src={news} alt="" />
                            <div className="text w-full">
                                <p className='absolute bottom-[30px] left-[clamp(10px,2vw,20px)] font-[900] text-[clamp(18px,5vw,25px)] leading-[100%] text-[#fff] right-[20px]'>KazakhstanCup2024
                                    golf tournament</p>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>


            </section>
            <section className="more !pb-[100px] relative !mt-[clamp(50px,6vw,120px)]">
                <div className='!px-[clamp(20px,6vw,80px)] !mb-[clamp(30px,4vw,86px)]'>
                    <h2 className='font-[900] text-[clamp(30px,5vw,64px)] text-[#FFFFFF] leading-[100%]'>More</h2>
                </div>
                <div className="boxes flex gap-[clamp(5px,3vw,20px)] py-5">
                    <div className="img-box">
                        <img className='block w-full h-full rotate-[-8deg] object-cover rounded-[8px]' src={more1} alt="" />
                    </div>
                    <div className="img-box">
                        <img className='block w-full h-full rotate-[-8deg] object-cover rounded-[8px]' src={more2} alt="" />
                    </div>
                    <div className="img-box">
                        <img className='block w-full h-full rotate-[-8deg] rounded-[8px]' src={more3} alt="" />
                    </div>
                    <div className="img-box">
                        <img className='block w-full h-full rotate-[-8deg] rounded-[8px]' src={more4} alt="" />
                    </div>
                    <div className="img-box">
                        <img className='block w-full h-full rotate-[-8deg] rounded-[8px]' src={more5} alt="" />
                    </div>
                </div>
                <Link to='' target='_' className="link flex items-center !mt-[40px] absolute md:right-[80px] md:bottom-[30px] transform rotate-[0deg]  md:transform md:rotate-[-10deg]">
                    <img src={insta} alt="" />
                    <p className='font-extrabold text-[clamp(16px,2vw,24px)] leading-[100%] text-[#fff]'>FOLLOW US ON INSTAGRAM</p>
                </Link>
            </section>
            <section className="sponsor !px-[clamp(20px,5vw,80px)] !pt-[clamp(60px,5vw,120px)]">
                <h2 className='font-[900] text-[clamp(30px,5vw,72px)] text-[#fff] uppercase leading-[100%]'>Our sponsors</h2>
                <div className="boxes !mt-[100px] w-[60%] !ml-[clamp(40px,18vw,240px)]">
                    <div className="top-box grid grid-cols-1 md:grid-cols-2 gap-[30px] items-center !mb-[60px]" >
                        <div className="img-box h-[150px] ">
                            <img className='w-full h-full' src={sponsor1} alt="" />
                        </div>
                        <div className="img-box h-[233px]">
                            <img className='w-full h-full' src={sponsor2} alt="" />
                        </div>
                    </div>
                    <div className="bottom-box grid grid-cols-1 md:grid-cols-3 gap-[80px] items-center">
                        <div className="img-box h-[113px]">
                            <img className='w-full h-full' src={sponsor3} alt="" />
                        </div>
                        <div className="img-box h-[73px] ">
                            <img className='w-full h-full' src={sponsor4} alt="" />
                        </div>
                        <div className="img-box h-[216px]">
                            <img className='w-full h-full' src={sponsor5} alt="" />
                        </div>
                    </div>

                </div>
            </section>

        </div>
    )
}
export default Home