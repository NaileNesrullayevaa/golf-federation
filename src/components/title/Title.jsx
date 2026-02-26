import React from 'react'

const Title = ({title}) => {
  return (
    <div className='!pt-[180px] !px-[clamp(20px,5vw,80px)] bg-[#1B2E29]'>
        <p className='!mb-[40px] text-center font-[900] text-[clamp(24px,5vw,64px)] leading-[100%] text-[#fff] uppercase'>{title}</p>
        <hr className='border-3 border-[#7DC143]' />
    </div>
  )
}

export default Title