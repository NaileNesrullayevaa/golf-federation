import React from 'react'
import Main from '../../components/main/Main'
import club from '../../assets/photos/club.png'
import club1 from '../../assets/photos/club1.png'
import club2 from '../../assets/photos/club2.png'
import club6 from '../../assets/photos/club6.png'
import club4 from '../../assets/photos/club4.png'
import club5 from '../../assets/photos/club5.png'
import club3 from '../../assets/photos/club3.png'
const Club = () => {
    return (
        <div className='club'>
            <Main img={club} title='GOLF CLUB' />
            <div className='bg-main !px-[clamp(20px,4vw,80px)] !pb-[clamp(20px,3vw,50px)]'>
                <div className="!py-[clamp(40px,4vw,80px)] buttons flex items-center justify-center">
                    <button className='text-[#fff] bg-[#7DC143] uppercase text-[clamp(18px,3vw,48px)] font-[900] leading-[140%] !py-[16px] !px-[clamp(30px,5vw,126px)]'>Baku</button>
                    <button className='text-[#7DC143] bg-[#fff] uppercase text-[clamp(18px,3vw,48px)] font-[900] leading-[140%] !py-[16px] !px-[clamp(30px,5vw,126px)]'>Guba</button>
                </div>
                <div className="text !pb-[clamp(40px,4vw,80px)]">
                    <p className='font-[900] text-[clamp(24px,4vw,48px)] leading-[140%] !mb-[27px] text-[#7DC143] uppercase w-full lg:w-[81%]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                    <p className='font-[500] text-[clamp(18px,3vw,24px)] leading-[140%] text-[#fff] uppercase w-full lg:w-[85%]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled</p>
                </div>
                <div className="grid grid-cols-12">
                    <div className='grid grid-cols-12 col-span-12'>
                        <div className='col-span-5 grid grid-rows-3'>
                            <img src={club1} className="w-full h-full object-cover row-span-2" />
                            <img src={club3} className="w-full h-full object-cover row-span-1" />
                        </div>
                        <div className='col-span-7'>
                            <img src={club2} className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <img src={club4} className="w-full h-full object-cover col-span-4" />
                    <img src={club5} className="w-full h-full object-cover col-span-4" />
                    <img src={club6} className="w-full h-full object-cover col-span-4" />
                </div>
                <p className='!pt-[clamp(20px,4vw,80px)] text-[#fff] font-[500] text-[clamp(18px,3vw,24px)] leading-[140%]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambledLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled</p>
            </div>
        </div>
    )
}
export default Club