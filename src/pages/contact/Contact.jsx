import React from 'react'
import Title from '../../components/title/Title'
import phone from '../../assets/svg/phone.svg'
import address from '../../assets/svg/address.svg'
import mail from '../../assets/svg/mail.svg'
import contact from '../../assets/photos/contact.png'
import { Button, Col, Form, Input, Row } from 'antd';
import './contact.scss'
const Contact = () => {
    const onFinish = values => {
        console.log('Success:', values);
    };
    return (
        <div>
            <Title title='CONTACT US' />
            <div className='bg-main '>
                <div className="!px-[clamp(20px,5vw,80px)] links grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 flex  !pt-[clamp(60px,5vw,120px)]">
                    <div className="box text-[#fff] flex items-center justify-center flex-col !mb-[50px] lg:!mb-[0px]">
                        <img className='!mb-[clamp(5px,3vw,15px)]' src={phone} alt="" />
                        <h4 className='font-[600] text-[28px] !mb-[15px]'>Phone</h4>
                        <a className='font-[400] text-[16px]' href="#">(358) 707-4989</a>
                        <a className='font-[400] text-[16px]' href="#">(863) 267-3634</a>
                    </div>
                    <div className="box text-[#fff] flex items-center justify-center flex-col !mb-[50px] lg:!mb-[0px]">
                        <img className='!mb-[clamp(5px,3vw,15px)]' src={address} alt="" />
                        <h4 className='font-[600] text-[28px] !mb-[15px]'>Address</h4>
                        <a className='font-[400] text-[16px]' href="#">7914 Lees Creek St. Dayton, OH 45420</a>
                        <a className='font-[400] text-[16px]' href="#">8911 Tanglewood Ave. Capitol Heights, MD 20743</a>
                    </div>
                    <div className="box text-[#fff] flex items-center justify-center flex-col !mb-[50px] lg:!mb-[0px]">
                        <img className='!mb-[clamp(5px,3vw,15px)]' src={mail} alt="" />
                        <h4 className='font-[600] text-[28px] !mb-[15px]'>Email</h4>
                        <a className='font-[400] text-[16px]' href="#">rhavyn@outlook.com</a>
                        <a className='font-[400] text-[16px]' href="#">rhavyn@outlook.com</a>
                    </div>
                </div>
                <div className='!px-[clamp(20px,8vw,120px)] !pt-[clamp(40px,16vw,120px)]  lg:!px-[clamp(6px,3vw,40px)] gap-[clamp(20px,3vw,48px)] flex flex-col md:flex-row'>
                    <div className="img-box w-full md:w-[40%] lg:[w-33%] !mb-[40px] lg:mb-[0px]">
                        <img className='w-full  h-full h-auto' src={contact} alt="" />
                    </div>
                    <div className='w-full lg:w-[67%] md:w-[60%]'>
                        <h3 className='font-[700] text-[40px] text-[#fff] leading-[100%] !mb-[20px]'>Contact Us For Any Questions</h3>
                        <p className='font-[400] text-[16px] text-[#fff] leading-[24px] !mb-[40px]'>Eu id cras morbi consectetur viverra eleifend pellentesque dui. </p>
                        <Form
                            onFinish={onFinish}
                            layout='vertical'
                        >
                            <Row gutter={[48, 24]}>
                                <Col xs={24} sm={24} md={24} lg={12} >
                                    <Form.Item
                                        label={
                                            <span style={{
                                                color: '#fff',
                                                fontSize: '18px',
                                                fontWeight: 500
                                            }}>
                                                Full name
                                            </span>
                                        }
                                        name="name"
                                    >
                                        <Input className='!h-[50px]' />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} sm={24} md={24} lg={12} >
                                    <Form.Item
                                        label={
                                            <span style={{
                                                color: '#fff',
                                                fontSize: '18px',
                                                fontWeight: 500
                                            }}>
                                                Phone
                                            </span>
                                        }
                                        name="phone"
                                    >
                                        <Input className='!h-[50px]' />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} sm={24} md={24} lg={12} >
                                    <Form.Item
                                        label={
                                            <span style={{
                                                color: '#fff',
                                                fontSize: '18px',
                                                fontWeight: 500
                                            }}>
                                                Email
                                            </span>
                                        }
                                        name="email"
                                    >
                                        <Input className='!h-[50px]' />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} sm={24} md={24} lg={12} >
                                    <Form.Item
                                        label={
                                            <span style={{
                                                color: '#fff',
                                                fontSize: '18px',
                                                fontWeight: 500
                                            }}>
                                                Subject
                                            </span>
                                        }
                                        name="subject"
                                    >
                                        <Input className='!h-[50px]' />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} sm={24} md={24} lg={24}>
                                    <Form.Item
                                        label={
                                            <span style={{
                                                color: '#fff',
                                                fontSize: '18px',
                                                fontWeight: 500
                                            }}>
                                                Message
                                            </span>
                                        }
                                        name="message"
                                    >
                                        <Input.TextArea className='!min-h-[92px]'
                                        />
                                    </Form.Item>
                                </Col>
                                <Col xs={24} sm={24}  >
                                    <Form.Item label={null}>
                                        <Button className='!bg-[#7DC143] !text-[#fff] !py-[20px] w-full !h-auto font-[500] text-[16px]' htmlType="submit">
                                            Send Message
                                        </Button>
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form>
                    </div>
                </div>
                <div className="w-full h-[450px] !pt-[clamp(40px,5vw,120px)]">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.9841692850873!2d50.09129317582665!3d40.401814621442064!2m3!1f0!2f0!2f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x403066f398e03f43%3A0x81c39f221d8b5b98!2sDreamland%20Golf%20Club!5e1!3m2!1sru!2saz!4v1771853460474!5m2!1sru!2saz"
                        className="w-full h-full"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </div>
    )
}
export default Contact