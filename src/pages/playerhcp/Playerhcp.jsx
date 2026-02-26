import React from 'react'
import Title from '../../components/title/Title'
import { Button, Col, Form, Input, Row } from 'antd';
import { Flex, Space, Table, Tag } from 'antd';
import './playerhcp.scss'
import avatar from '../../assets/svg/avatar.svg'
const Playerhcp = () => {
    const onFinish = values => {
        console.log('Success:', values);
    };
    const columns = [
        {
            title: '№',
            dataIndex: 'no',
            key: 'no',
            width: 2,
            render: (text, record, index) => index + 1
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            render: (text) => (
                <div className="flex items-center gap-[10px]">
                    <img
                        src={avatar}
                        alt="avatar"
                        className="w-[32px] h-[32px] object-cover"
                    />
                    <span>{text}</span>
                </div>
            ),
        },
        {
            title: 'Club',
            dataIndex: 'club',
            key: 'club',
        },
        {
            title: 'HCP',
            dataIndex: 'hcp',
            key: 'hcp',
        },
        {
            title: 'HCP Status',
            dataIndex: 'hcpstatus',
            key: 'hcpstatus',
        },
        {
            title: 'AM/PRO',
            dataIndex: 'ampro',
            key: 'ampro',

        },
        {
            title: 'Gender',
            dataIndex: 'gender',
            key: 'gender',
        },
        {
            title: 'Age.lvl',
            dataIndex: 'age',
            key: 'age',
        },
        {
            title: 'Fed.Status',
            dataIndex: 'fed',
            key: 'fed',
        },
    ];
    const data = [
        {
            key: '1',
            name: 'John Brown',
            club: 32,
            hcp: 'New York No. 1 Lake Park',
            hcpstatus: ['nice', 'developer'],
            ampro: 'New York No. 1 Lake Park',
            gender: 'New York No. 1 Lake Park',
            age: '4',
            fed: 'a'
        },
        {
            key: '2',
            name: 'John Brown',
            club: 32,
            hcp: 'New York No. 1 Lake Park',
            hcpstatus: ['nice', 'developer'],
            ampro: 'New York No. 1 Lake Park',
            gender: 'New York No. 1 Lake Park',
            age: '4',
            fed: 'a'
        },
        {
            key: '3',
            name: 'John Brown',
            club: 32,
            hcp: 'New York No. 1 Lake Park',
            hcpstatus: ['nice', 'developer'],
            ampro: 'New York No. 1 Lake Park',
            gender: 'New York No. 1 Lake Park',
            age: '4',
            fed: 'a'
        },
        {
            key: '4',
            name: 'John Brown',
            club: 32,
            hcp: 'New York No. 1 Lake Park',
            hcpstatus: ['nice', 'developer'],
            ampro: 'New York No. 1 Lake Park',
            gender: 'New York No. 1 Lake Park',
            age: '4',
            fed: 'a'
        },
        {
            key: '5',
            name: 'John Brown',
            club: 32,
            hcp: 'New York No. 1 Lake Park',
            hcpstatus: ['nice', 'developer'],
            ampro: 'New York No. 1 Lake Park',
            gender: 'New York No. 1 Lake Park',
            age: '4',
            fed: 'a'
        },
        {
            key: '6',
            name: 'John Brown',
            club: 32,
            hcp: 'New York No. 1 Lake Park',
            hcpstatus: ['nice', 'developer'],
            ampro: 'New York No. 1 Lake Park',
            gender: 'New York No. 1 Lake Park',
            age: '4',
            fed: 'a'
        },
    ];
    return (
        <div className='hcp'>
            <Title title='PALYERS HCP' />
            <div className="content bg-main !px-[clamp(20px,5vw,80px)] !py-[clamp(60px,5vw,120px)]">
                <h2 className='!mb-[40px] font-[800] text-[clamp(24px,4vw,48px)] text-[#fff] text-center uppercase leading-[100%]'>HANDICAPS LISTING</h2>
                <Form
                    onFinish={onFinish}
                    layout="vertical"

                >
                    <Row className='flex items-center' gutter={36}>
                        <Col  xs={24} sm={24} md={12} lg={8}>
                            <Form.Item
                                label={<span className="text-white font-[400] text-[20px]">Name</span>}
                                name="username"
                            >
                                <Input className='!py-[17px] !px-[24px] !rounded-none' placeholder='Search...' />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={24} md={12} lg={8}>
                            <Form.Item
                                label={<span className="text-white font-[400] text-[20px]">Federation number</span>}
                                name="username4"
                            >
                                <Input className='!py-[17px] !px-[24px] !rounded-none' placeholder='Search...' />
                            </Form.Item>
                        </Col>
                        <Col xs={8} sm={12} md={8} lg={5} className='!mt-[0px] min-[993px]:max-[1023px]:!mt-[35px]  lg:!mt-[35px] '>
                            <Form.Item label={null}>
                                <Button className='!h-[auto] w-full !py-[15px] !px-[69px] !rounded-none !bg-[#7DC143] !font-[700] !text-[32px] !text-[#fff] !leading-[26px]' htmlType="submit">
                                    Filtr
                                </Button>
                            </Form.Item>
                        </Col>
                    </Row>
                </Form>
                <div className='!mt-[clamp(40px,5vw,100px)]'>
                    <Table className='!rounded-none' columns={columns} dataSource={data} pagination={false} />
                </div>
            </div>
        </div>
    )
}
export default Playerhcp
