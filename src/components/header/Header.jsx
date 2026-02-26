import React, { useEffect, useState } from 'react'
import logo from '../../assets/svg/logo.svg'
import open from '../../assets/svg/open.svg'
import { Select, Tag } from 'antd';
import burgerIco from '../../assets/svg/burgerIco.svg'
import burgerArrow from '../../assets/svg/burgerArrow.svg'
import burgerArrowOpen from '../../assets/svg/burgerArrowOpen.svg'
import { Link, useLocation } from 'react-router-dom';
import header from '../../assets/svg/header.svg'
import open2 from '../../assets/svg/open2.svg'


const Header = () => {
    const blackPaths = [
        '/',
        '/about',
    ]
    const { pathname } = useLocation()
    const blackColor = blackPaths.includes(pathname);

    const languages = [
        { value: 'az', label: 'AZ' },
        { value: 'en', label: 'EN' },
        { value: 'ru', label: 'RU' },
    ];
    const [lang, setLang] = useState('az');
    const handleChange = (value) => {
        setLang(value);
        console.log('Selected language:', value);
    };
    const [subMenu, setSubMenu] = useState(null)
    const [menu, setMenu] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (
        <>
            <header className={` header fixed w-full z-[999] h-[100px] flex items-center justify-between !px-[clamp(20px,6vw,120px)] transition-all duration-300
      ${isScrolled ? `${blackColor ? 'bg-[#fff]' : 'bg-transparant'} backdrop-blur-[20px]` : 'bg-[transparant]'}
    `}>
                <Link to='' className="left flex flex-col gap-6">
                    <img src={blackColor ? logo : header} alt="" />
                </Link>
                <div className="right flex items-center gap-[clamp(20px,4vw,50px)]">
                    <div className="select flex items-center">
                        <h6 className={`border-r-2  !pr-[12px] text-[14px] font-bold ${blackColor ? 'text-[#7DC143] border-r-[#1B2E29]' : 'text-[#fff] border-r-[#7DC143]'} `}>AZE</h6>
                        <h6 className={`!pl-[12px] ${blackColor ? 'text-[#1B2E29]' : 'text-[#7DC143]'}  text-[14px] font-bold`}>EN</h6>
                    </div>
                    <img onClick={() => setMenu(true)} src={blackColor ? open : open2} alt="" />
                </div>
            </header>
            <div className={`${menu == true ? 'block' : 'hidden'} mobile fixed w-full z-[999] bg-[#7DC143] h-full `}>
                <div className="ico relative w-full">
                    <img onClick={() => setMenu(false)} className='absolute right-[clamp(40px,6vw,120px)] top-[clamp(20px,4vw,40px)] !mb-[30px]' src={burgerIco} alt="" />
                    <ul className='!mt-[40px] absolute !pt-[74px] !px-[clamp(20px,6vw,80px)] grid grid-cols-1 md:grid-cols-2 gap-x-[0px] md:gap-x-[200px] !pb-[40px]'>
                        <div className="left">
                            <li className='!mb-[30px]'>
                                <Link className='flex gap-[10px] items-center'>
                                    <span className={`font-[900] text-[clamp(20px,5vw,48px)]  ${subMenu == 'federation' ? 'text-[#0A2025]' : 'text-[#fff]'}`}>FEDERATION</span><img onClick={() => setSubMenu(subMenu == 'federation' ? null : 'federation')} src={subMenu == 'federation' ? burgerArrowOpen : burgerArrow} alt="" />
                                </Link>
                                {subMenu == 'federation' &&
                                    <ul>
                                        <li>
                                            <Link onClick={() => setMenu(false)} to='about' className='gap-[0px]'>
                                                <span className='font-medium text-[36px] text-[#fff]'>ABOUT US</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to='board' onClick={() => setMenu(false)} className=''>
                                                <span className='font-medium text-[36px] text-[#fff]'>FEDERATION BOARD</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to='accreditation' onClick={() => setMenu(false)} className=''>
                                                <span className='font-medium text-[36px] text-[#fff]'>ACCREDITATION</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to='contact' onClick={() => setMenu(false)} className=''>
                                                <span className='font-medium text-[36px] text-[#fff]'>CONTACT</span>
                                            </Link>
                                        </li>
                                    </ul>
                                }
                            </li>
                            <li className='!mb-[30px]'>
                                <Link className='flex gap-[10px] items-center'>
                                    <span className={`font-[900] text-[clamp(20px,5vw,48px)]  ${subMenu == 'tournaments' ? 'text-[#0A2025]' : 'text-[#fff]'}`}>TOURNAMENTS</span><img onClick={() => setSubMenu(subMenu == 'tournaments' ? null : 'tournaments')} src={subMenu == 'tournaments' ? burgerArrowOpen : burgerArrow} alt="" />
                                </Link>
                                {subMenu == 'tournaments' &&
                                    <ul>
                                        <li>
                                            <Link to='tournament' onClick={() => setMenu(false)} className='gap-[0px]'>
                                                <span className='font-medium text-[36px] text-[#fff]'>CALENDAR</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to='results' onClick={() => setMenu(false)} className=''>
                                                <span className='font-medium text-[36px] text-[#fff]'>RESULTS</span>
                                            </Link>
                                        </li>
                                    </ul>
                                }
                            </li>
                            <li className='!mb-[30px]'>
                                <Link to='events' onClick={() => setMenu(false)} className='flex gap-[10px] items-center'>
                                    <span className={`font-[900] text-[clamp(20px,5vw,48px)]  ${subMenu == 'events' ? 'text-[#0A2025]' : 'text-[#fff]'}`}>EVENTS</span>
                                </Link>
                            </li>
                            <li className='!mb-[30px]'>
                                <Link className='flex gap-[10px] items-center'>
                                    <span className={`font-[900] text-[clamp(20px,5vw,48px)]  ${subMenu == 'clubs' ? 'text-[#0A2025]' : 'text-[#fff]'}`}>CLUBS</span><img onClick={() => setSubMenu(subMenu == 'clubs' ? null : 'clubs')} src={subMenu == 'clubs' ? burgerArrowOpen : burgerArrow} alt="" />
                                </Link>
                                {subMenu == 'clubs' &&
                                    <ul>
                                        <li>
                                            <Link to='club' onClick={() => setMenu(false)} className='gap-[0px]'>
                                                <span className='font-medium text-[36px] text-[#fff]'>BAKU</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to='club' onClick={() => setMenu(false)} className=''>
                                                <span className='font-medium text-[36px] text-[#fff]'>GUBA</span>
                                            </Link>
                                        </li>
                                    </ul>}
                            </li>

                        </div>
                        <div className="right flex flex-col gap-6">
                            <li className='!mb-[30px]'>
                                <Link className='flex gap-[10px] items-center'>
                                    <span className={`font-[900] text-[clamp(20px,5vw,48px)]  ${subMenu == 'handicap' ? 'text-[#0A2025]' : 'text-[#fff]'}`}>HANDICAP</span><img onClick={() => setSubMenu(subMenu == 'handicap' ? null : 'handicap')} src={subMenu == 'handicap' ? burgerArrowOpen : burgerArrow} alt="" />
                                </Link>
                                {subMenu == 'handicap' &&
                                    <ul>
                                        <li>
                                            <Link to='hcp' onClick={() => setMenu(false)} className='gap-[0px]'>
                                                <span className='font-medium text-[36px] text-[#fff]'>PLAYER HCP</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to='hcp' onClick={() => setMenu(false)} className=''>
                                                <span className='font-medium text-[36px] text-[#fff]'>PLAYING HANDICAP</span>
                                            </Link>
                                        </li>
                                    </ul>
                                }
                            </li>
                            <li className='!mb-[30px]'>
                                <Link className='flex gap-[10px] items-center'>
                                    <span className={`font-[900] text-[clamp(20px,5vw,48px)]  ${subMenu == 'team' ? 'text-[#0A2025]' : 'text-[#fff]'}`}>TEAM</span><img onClick={() => setSubMenu(subMenu == 'team' ? null : 'team')} src={subMenu == 'team' ? burgerArrowOpen : burgerArrow} alt="" />
                                </Link>
                                {subMenu == 'team' &&
                                    <ul>
                                        <li>
                                            <Link to='national' onClick={() => setMenu(false)} className='gap-[0px]'>
                                                <span className='font-medium text-[36px] text-[#fff]'>NATIONAL TEAM</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to='women' onClick={() => setMenu(false)} >
                                                <span className='font-medium text-[36px] text-[#fff]'>WOMEN TEAM</span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to='women' onClick={() => setMenu(false)}>
                                                <span className='font-medium text-[36px] text-[#fff]'>JUNIOR TEAM</span>
                                            </Link>
                                        </li>
                                    </ul>
                                }
                            </li>
                            <li className='!mb-[30px]'>
                                <Link to='news' onClick={() => setMenu(false)} className='flex gap-[10px] items-center'>
                                    <span className={`font-[900] text-[clamp(20px,5vw,48px)]  ${subMenu == 'news' ? 'text-[#0A2025]' : 'text-[#fff]'}`}>NEWS</span>
                                </Link>
                            </li>




                        </div>


                    </ul>
                </div>
            </div>
        </>
    )
}
export default Header