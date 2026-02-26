import React from 'react'
import Title from '../../components/title/Title'
import pdf from '../../assets/photos/pdf.png'
import { Link } from 'react-router-dom'
import down from '../../assets/svg/down.svg'
const Accreditation = () => {
    return (
        <div className='accreditation bg-[#1B2E29] !pb-[50px]'>
            <Title title='ACCREDITATION' />
            <div className="!px-[clamp(20px,5vw,80px)]">
                <div className="text !py-[120px] text-[#fff] w-[85%] !m-[auto] ">
                    <p className='text-[32px] font-[800] leading-[100%] !mb-[24px]'>The Azerbaijan Golf Federation keeps track of the WHS handicap values of golfers and gives such players the status of accredited players in the WHS handicap system.</p>
                    <p className='text-[32px] font-[400] leading-[100%]'>The player accredited in WHS handicap system in Azerbaijan receives the personal number of a Azerbijan golf player, card and official WHS handicap if all the rules of its assignment are fulfilled, as well as a recount of the assigned WHS handicap The player accredited in WHS handicap system in Azerbaijan receives the personal number</p>
                </div>
                <div className="player">
                    <h2 className='w-[100%] md:w-[70%] lg:w-[60%] xl:w-[50%] text-[#7DC143] font-[800] text-[clamp(24px,6vw,64px)] leading-[100%] uppercase relative inline-block !mb-[80px]'>An accredited player receives
                        <span className='w absolute bottom-[-15px] left-[0px] bg-[#fff] h-[3px] w-[36%] inline-block '></span>
                    </h2>
                    <div className="boxes grid grid-cols-1  lg:grid-cols-2  gap-[20px]">
                        <div className="box gap-[20px] flex  items-center">
                            <button className='font-[900] text-[72px] leading-[100%] text-[#fff] bg-[#7DC143] !px-[40px] !py-[20px]'>1</button><p className='uppercase font-[900] text-[clamp(16px,4vw,36px)] leading-[100%] text-[#fff]'>officially confirmed WHS handicap</p>
                        </div>
                        <div className="box flex gap-[20px] items-center">
                            <button className='font-[900] text-[72px] leading-[100%] text-[#fff] bg-[#7DC143] !px-[40px] !py-[20px]'>2</button><p className='uppercase font-[900] text-[clamp(16px,4vw,36px)] leading-[100%] text-[#fff]'>officially confirmed WHS handicap</p>
                        </div>
                        <div className="box flex gap-[20px] items-center">
                            <button className='font-[900] text-[72px] leading-[100%] text-[#fff] bg-[#7DC143] !px-[40px] !py-[20px]'>3</button><p className='uppercase font-[900] text-[clamp(16px,4vw,36px)] leading-[100%] text-[#fff]'>officially confirmed WHS handicap</p>
                        </div>
                        <div className="box flex gap-[20px] items-center">
                            <button className='font-[900] text-[72px] leading-[100%] text-[#fff] bg-[#7DC143] !px-[40px] !py-[20px]'>4</button><p className='uppercase font-[900] text-[clamp(16px,4vw,36px)] leading-[100%] text-[#fff]'>officially confirmed WHS handicap</p>
                        </div>
                        <div className="box flex gap-[20px] items-center">
                            <button className='font-[900] text-[72px] leading-[100%] text-[#fff] bg-[#7DC143] !px-[40px] !py-[20px]'>5</button><p className='uppercase font-[900] text-[clamp(16px,4vw,36px)] leading-[100%] text-[#fff]'>officially confirmed WHS handicap</p>
                        </div>
                        <div className="box flex gap-[20px] items-center">
                            <button className='font-[900] text-[72px] leading-[100%] text-[#fff] bg-[#7DC143] !px-[40px] !py-[20px]'>6</button><p className='uppercase font-[900] text-[clamp(16px,4vw,36px)] leading-[100%] text-[#fff]'>officially confirmed WHS handicap</p>
                        </div>
                    </div>
                    <div className="text !mt-[120px] w-[100%] md:w-[90%] lg:w-[80%] !m-[auto]">
                        <h3 className='font-[900] text-[clamp(18px,54vw,32px)] text-[#fff] !mb-[clamp(40px,5vw,80px)]'>In 2022, the accreditation payment for adults is 1000 UAH, for children under 18 years - 200 UAH.
                            Accreditation is valid from January 1, 2022 to January 1, 2023.
                        </h3>
                        <p className='font-[400] text-[32px] text-[#fff] !mb-[clamp(40px,5vw,80px)]'> * Children under 18 agree to the processing of data by parents (indicate their data).</p>
                        <p className='font-[400] text-[32px] text-[#fff] !mb-[clamp(40px,5vw,80px)]'>The details of accreditation can be found in the Golf Player Accreditation Regulation in the EGA Handicap System.
                            To obtain the accredited player status, you should:

                        </p>
                        <ul className='text-[#fff] w-[90%] !m-[auto] text-[30px] font-[400] leading-[100%] list-disc grid gap-[10px] marker:text-[20px] !p-0 !m-0'>
                            <li>Make payment for the account details of the Federation or for the QR code in the payment system Private24</li>
                            <li>Submit to the UGF:</li>
                            <li>Application addressed to the General Secretary of the Federation;</li>
                            <li>Questionnaire;</li>
                            <li>Consent to process personal data (agreement);</li>
                            <li>copy of the identity document.</li>
                        </ul>
                        <h2 className='!mt-[clamp(40px,5vw,80px)] font-[900] text-[clamp(20px,5vw,40px)] uppercase text-[#fff]'>For additional questions, please contact the UGF office at info@ukrgolf.org, tel.: mob. +380 98 664-04-60.</h2>
                    </div>



                </div>
                <div className="documents !mt-[120px]">
                    <h2 className='relative inline-block text-[clamp(24px,5vw,64px)] font-[800] uppercase text-[#fff] !mb-[60px]'>DOCUMENTS <span className='absolute bottom-[0px] left-[0px] w-[50%] h-[3px] bg-[#fff]'></span></h2>
                    <div className="boxes grid grid-cols-1 md:grid-cols-2  lg:grid-cols-3 gap-[80px]">
                        <div className="box flex flex-col justify-center items-center  md:!mb-[0px]">
                            <div className="img-box">
                                <img src={pdf} alt="" />
                            </div>
                            <button className='bg-[#7DC143] !mt-[20px] !p-[16px]'>
                                <a className='flex items-center gap-[20px]' href="#" download>
                                    <p className='text-[#fff] font-[800] text-[32px] leading-[100%]'>DOWNLOAD</p>
                                    <div className="icon">
                                        <img src={down} alt="" />
                                    </div>
                                </a>
                            </button>
                        </div>
                        <div className="box flex flex-col justify-center items-center  md:!mb-[0px]">
                            <div className="img-box">
                                <img src={pdf} alt="" />
                            </div>
                            <button className='bg-[#7DC143] !mt-[20px] !p-[16px]'>
                                <a className='flex items-center gap-[20px]' href="#" download>
                                    <p className='text-[#fff] font-[800] text-[32px] leading-[100%]'>DOWNLOAD</p>
                                    <div className="icon">
                                        <img src={down} alt="" />
                                    </div>
                                </a>
                            </button>
                        </div>
                        <div className="box flex flex-col justify-center items-center  md:!mb-[0px]">
                            <div className="img-box">
                                <img src={pdf} alt="" />
                            </div>
                            <button className='bg-[#7DC143] !mt-[20px] !p-[16px]'>
                                <a className='flex items-center gap-[20px]' href="#" download>
                                    <p className='text-[#fff] font-[800] text-[32px] leading-[100%]'>DOWNLOAD</p>
                                    <div className="icon">
                                        <img src={down} alt="" />
                                    </div>
                                </a>
                            </button>
                        </div>
                        <div className="box flex flex-col justify-center items-center md:!mb-[0px]">
                            <div className="img-box">
                                <img src={pdf} alt="" />
                            </div>
                            <button className='bg-[#7DC143] !mt-[20px] !p-[16px]'>
                                <a className='flex items-center gap-[20px]' href="#" download>
                                    <p className='text-[#fff] font-[800] text-[32px] leading-[100%]'>DOWNLOAD</p>
                                    <div className="icon">
                                        <img src={down} alt="" />
                                    </div>
                                </a>
                            </button>
                        </div>
                        <div className="box flex flex-col justify-center items-center  md:!mb-[0px]">
                            <div className="img-box">
                                <img src={pdf} alt="" />
                            </div>
                            <button className='bg-[#7DC143] !mt-[20px] !p-[16px]'>
                                <a className='flex items-center gap-[20px]' href="#" download>
                                    <p className='text-[#fff] font-[800] text-[32px] leading-[100%]'>DOWNLOAD</p>
                                    <div className="icon">
                                        <img src={down} alt="" />
                                    </div>
                                </a>
                            </button>
                        </div>
                        <div className="box flex flex-col justify-center items-center  md:!mb-[0px]">
                            <div className="img-box">
                                <img src={pdf} alt="" />
                            </div>
                            <button className='bg-[#7DC143] !mt-[20px] !p-[16px]'>
                                <a className='flex items-center gap-[20px]' href="#" download>
                                    <p className='text-[#fff] font-[800] text-[32px] leading-[100%]'>DOWNLOAD</p>
                                    <div className="icon">
                                        <img src={down} alt="" />
                                    </div>
                                </a>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Accreditation