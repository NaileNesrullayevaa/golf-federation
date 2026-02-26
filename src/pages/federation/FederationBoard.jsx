import React, { useEffect } from 'react'
import Title from '../../components/title/Title'
import board from '../../assets/photos/board.png'
const FederationBoard = () => {

  return (
    <div className='board bg-[#1B2E29]'>
      <Title title='FEDERATION BOARD' />
      <div className="!px-[clamp(20px,6vw,80px)]">
        <div className="boxes grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3   w-[90%] !m-[auto] !py-[120px]  gap-[100px]">
          <div className="box">
            <div className="img-box">
              <img className='w-full h-full' src={board} alt="" />
            </div>
            <div className="text text-center !pt-[15px] text-[#fff]">
              <h3 className='!mb-[11px] text-[clamp(20px,5vw,36px)] font-[900]'>Lorem Ipsum</h3>
              <p className='text-[clamp(20px,5vw,32px)] font-[400]'>President</p>
            </div>
          </div>
          <div className="box">
            <div className="img-box">
              <img className='w-full h-full' src={board} alt="" />
            </div>
            <div className="text text-center !pt-[15px] text-[#fff] ">
              <h3 className='!mb-[11px] text-[36px] font-[900]'>Lorem Ipsum</h3>
              <p className='text-[32px] font-[400]'>President</p>
            </div>
          </div>
          <div className="box">
            <div className="img-box">
              <img className='w-full h-full' src={board} alt="" />
            </div>
            <div className="text text-center !pt-[15px] text-[#fff]">
              <h3 className='!mb-[11px] text-[36px] font-[900]'>Lorem Ipsum</h3>
              <p className='text-[32px] font-[400]'>President</p>
            </div>
          </div>
          <div className="box">
            <div className="img-box">
              <img className='w-full h-full' src={board} alt="" />
            </div>
            <div className="text text-center !pt-[15px] text-[#fff]">
              <h3 className='!mb-[11px] text-[36px] font-[900]'>Lorem Ipsum</h3>
              <p className='text-[32px] font-[400]'>President</p>
            </div>
          </div>
          <div className="box">
            <div className="img-box">
              <img className='w-full h-full' src={board} alt="" />
            </div>
            <div className="text text-center !pt-[15px] text-[#fff]">
              <h3 className='!mb-[11px] text-[36px] font-[900]'>Lorem Ipsum</h3>
              <p className='text-[32px] font-[400]'>President</p>
            </div>
          </div>
          <div className="box">
            <div className="img-box">
              <img className='w-full h-full' src={board} alt="" />
            </div>
            <div className="text text-center !pt-[15px] text-[#fff]">
              <h3 className='!mb-[11px] text-[36px] font-[900]'>Lorem Ipsum</h3>
              <p className='text-[32px] font-[400]'>President</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default FederationBoard