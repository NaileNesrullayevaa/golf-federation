import React from 'react'
import footer from '../../assets/svg/footer.svg'
import facebook from '../../assets/svg/facebook.svg'
import instagram from '../../assets/svg/instagram.svg'
import x from '../../assets/svg/x.svg'
import ins from '../../assets/svg/in.svg'
import './footer.scss'
import { Link } from 'react-router-dom'
const Footer = () => {
    return (
        <>
            <footer className="footer !pt-[clamp(60px,6vw,123px)] !pb-[70px] bg-[#1B2E29] ">
                <hr className='border-2 border-[#fff]' />
                <div className="top-box !px-[clamp(20px,5vw,80px)]">
                    <div className="boxes! gap-[60px] flex justify-between flex-wrap w-full !pt-[100px] !pb-[60px]">
                        <div className="logo">
                            <img src={footer} alt="" />
                            <ul className='flex items-center gap-[clamp(10px,4vw,30px)] !mt-[32px]'>
                                <li><a className='bg-[#7DC143] rounded-full inline-flex items-center justify-center  !px-[clamp(10px,4vw,20px)] !py-[clamp(8px,4vw,18px)]' href=""><div className="img-box w-[clamp(12px,4vw,24px)] h-[clamp(12px,4vw,24px)]"><img className='w-full h-full' src={facebook} alt="" /></div></a></li>
                                <li><a className='bg-[#7DC143] rounded-full inline-flex items-center justify-center !px-[clamp(10px,4vw,20px)] !py-[clamp(8px,4vw,18px)]' href=""><div className="img-box w-[clamp(12px,4vw,24px)] h-[clamp(12px,4vw,24px)]"><img className='w-full h-full' src={instagram} alt="" /></div></a></li>
                                <li><a className='bg-[#7DC143] rounded-full inline-flex items-center justify-center  !px-[clamp(10px,4vw,20px)] !py-[clamp(8px,4vw,18px)]' href=""><div className="img-box w-[clamp(12px,4vw,24px)] h-[clamp(12px,4vw,24px)]"><img className='w-full h-full' src={x} alt="" /></div></a></li>
                                <li><a className='bg-[#7DC143] rounded-full inline-flex items-center justify-center  !px-[clamp(10px,4vw,20px)] !py-[clamp(8px,4vw,18px)]' href=""><div className="img-box w-[clamp(12px,4vw,24px)] h-[clamp(12px,4vw,24px)]"><img className='w-full h-full' src={ins} alt="" /></div></a></li>
                            </ul>
                        </div>
                        <ul className='text-[#fff] text-[24px] font-bold leading-[100%] gap-[17px] flex flex-col'>
                            <li>Gift Cards</li>
                            <li><Link to=''>Promotions</Link></li>
                            <li><Link to=''>Find a Store</Link></li>
                            <li><Link to=''>Become a Member</Link></li>
                            <li><Link to=''>Keni Journal</Link></li>
                            <li><Link to=''>Send us Feedback</Link></li>
                        </ul>
                        <ul className='text-[#fff] text-[24px] font-bold leading-[100%] gap-[17px] flex flex-col'>
                            <li>Get Help</li>
                            <li><Link to=''>Order Status</Link></li>
                            <li><Link to=''>Shipping and Delivery</Link></li>
                            <li><Link to=''>Returns</Link></li>
                            <li><Link to=''>Order Cancellation</Link></li>
                            <li><Link to=''>Payment Options</Link></li>
                            <li><Link to=''>Gift Card Balance</Link></li>
                            <li><Link to='contact'>Contact Us</Link></li>
                        </ul>
                        <ul className='text-[#fff] text-[24px] font-bold leading-[100%] gap-[17px] flex flex-col'>
                            <li>About Keni</li>
                            <li><Link to='news'>News</Link></li>
                            <li><Link to=''>Careers</Link></li>
                            <li><Link to=''>Investors</Link></li>
                            <li><Link to=''>Purpose</Link></li>
                            <li><Link to=''>Sustainability</Link></li>
                        </ul>
                    </div>
                    <hr className='border border-[#fff] opacity-[0.4] w-[95%] !m-[auto]' />
                </div>
                <div className="bottom-box !pt-[40px] !pl-[clamp(20px,7vw,140px)]">
                    <p className='leading-[100%] font-normal text-[24px] text-[#fff]'>© All rights reserved</p>
                </div>
            </footer>
        </>

    )
}

export default Footer