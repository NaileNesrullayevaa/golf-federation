import React from 'react'
import Title from '../../components/title/Title'
import newsfoto from '../../assets/photos/newsfoto.png'
import arrow from '../../assets/svg/arrow.svg'
import white from '../../assets/svg/white.svg'
import { Link } from 'react-router-dom'
const News = () => {
    return (
        <div className='news bg-main !pb-[30px]'>
            <Title title='NEWS' />
            <div className="boxes gap-[30px] !pt-[clamp(40px,8vw,120px)] !px-[clamp(16px,5vw,80px)] grid grid-cols-1  lg:grid-cols-2">
                <div className="box relative">
                    <img className='w-full h-full' src={white} alt="" />
                    <div className='main  absolute inset-[0]  !p-[clamp(5px,3vw,20px)]  flex flex-col'>
                        <div className="img-box !mb-[15px]">
                            <img className='w-full h-full object-cover' src={newsfoto} alt="" />
                        </div>
                        <h3 className='font-[900] text-[clamp(12px,3vw,24px)] leading-none text-main !mb-[15px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
                        <p className='font-[500] w-[80%] text-[clamp(12px,3vw,20px)] leading-none text-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever</p>
                    </div>
                    <button className='absolute bottom-[0] right-[0] !px-[clamp(8px,2vw,21px)] !py-[clamp(6px,2vw,14px)] rounded-[12px]  border-3 border-[yellow]'><img className='w-[clamp(20px,3vw,44px)] h-[clamp(20px,4vw,44px)]' src={arrow} alt="" /></button>
                </div>
                <div className="box relative">
                    <img className='w-full h-full' src={white} alt="" />
                    <div className='main  absolute inset-[0]  !p-[clamp(5px,3vw,20px)]  flex flex-col'>
                        <div className="img-box !mb-[15px]">
                            <img className='w-full h-full object-cover' src={newsfoto} alt="" />
                        </div>
                        <h3 className='font-[900] text-[clamp(12px,3vw,24px)] leading-none text-main !mb-[15px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
                        <p className='font-[500] w-[80%] text-[clamp(12px,3vw,20px)] leading-none text-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever</p>
                    </div>
                    <button className='absolute bottom-[0] right-[0] !px-[clamp(8px,2vw,21px)] !py-[clamp(6px,2vw,14px)] rounded-[12px]  border-3 border-[yellow]'><img className='w-[clamp(20px,3vw,44px)] h-[clamp(20px,4vw,44px)]' src={arrow} alt="" /></button>
                </div>
                <div className="box relative">
                    <img className='w-full h-full' src={white} alt="" />
                    <div className='main  absolute inset-[0]  !p-[clamp(5px,3vw,20px)]  flex flex-col'>
                        <div className="img-box !mb-[15px]">
                            <img className='w-full h-full object-cover' src={newsfoto} alt="" />
                        </div>
                        <h3 className='font-[900] text-[clamp(12px,3vw,24px)] leading-none text-main !mb-[15px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
                        <p className='font-[500] w-[80%] text-[clamp(12px,3vw,20px)] leading-none text-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever</p>
                    </div>
                    <button className='absolute bottom-[0] right-[0] !px-[clamp(8px,2vw,21px)] !py-[clamp(6px,2vw,14px)] rounded-[12px]  border-3 border-[yellow]'><img className='w-[clamp(20px,3vw,44px)] h-[clamp(20px,4vw,44px)]' src={arrow} alt="" /></button>
                </div>
                <div className="box relative">
                    <img className='w-full h-full' src={white} alt="" />
                    <div className='main  absolute inset-[0]  !p-[clamp(5px,3vw,20px)]  flex flex-col'>
                        <div className="img-box !mb-[15px]">
                            <img className='w-full h-full object-cover' src={newsfoto} alt="" />
                        </div>
                        <h3 className='font-[900] text-[clamp(12px,3vw,24px)] leading-none text-main !mb-[15px]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h3>
                        <p className='font-[500] w-[80%] text-[clamp(12px,3vw,20px)] leading-none text-[#7DC143]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever</p>
                    </div>
                    <button className='absolute bottom-[0] right-[0] !px-[clamp(8px,2vw,21px)] !py-[clamp(6px,2vw,14px)] rounded-[12px]  border-3 border-[yellow]'><img className='w-[clamp(20px,3vw,44px)] h-[clamp(20px,4vw,44px)]' src={arrow} alt="" /></button>
                </div>
            </div>
            <button className='!px-[37px] !py-[18px] bg-[#fff] rounded-[12px] block !mx-auto !mt-[clamp(60px,4vw,110px)] !px-[20px]'><Link to='#' className='inline-block text-[#7DC143] text-[24px] font-[700] leading-[100%]'>SHOW MORE...</Link></button>
        </div>
    )
}
export default News