import React from 'react'
import Title from '../../components/title/Title'
import { Flex, Space, Table, Tag } from 'antd';
import flag from '../../assets/svg/flag.svg'
import './results.scss'
const Results = () => {
    const columns = [
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
        },
        {
            title: 'Tournament',
            dataIndex: 'tournament',
            key: 'tournament',
        },

        {
            title: 'Country',
            key: 'country',
            dataIndex: 'country',
            render: (text, record) => (
                <img src={flag} alt="" />
            ),
        },
        {
            title: 'Club',
            key: 'club',
            dataIndex: 'club',

        },
        {
            title: 'Rounds',
            key: 'rounds',
            dataIndex: 'rounds',

        },
        {
            title: 'Type',
            key: 'type',
            dataIndex: 'type',

        },
        {
            title: 'Competition',
            key: 'competition',
            dataIndex: 'competition',

        },

    ];
    const data = [
        {
            key: '1',
            date: 'John Brown',
            tournament: 32,
            country: 'New York No. 1 Lake Park',
            club: ['nice', 'developer'],
            rounds: 'New York No. 1 Lake Park',
            type: 'New York No. 1 Lake Park',
            competition: 'New York No. 1 Lake Park'

        },
        {
            key: '2',
            date: 'Jim Green',
            tournament: 42,
            country: 'London No. 1 Lake Park',
            club: ['loser'],
            rounds: 'New York No. 1 Lake Park',
            type: 'New York No. 1 Lake Park',
            competition: 'New York No. 1 Lake Park'
        },
        {
            key: '3',
            date: 'Joe Black',
            tournament: 32,
            country: 'Sydney No. 1 Lake Park',
            club: ['cool', 'teacher'],
            rounds: 'New York No. 1 Lake Park',
            type: 'New York No. 1 Lake Park',
            competition: 'New York No. 1 Lake Park'
        },
    ];
    return (
        <div className='results'>
            <Title title='RESULTS' />
            <div className='bg-main !px-[clamp(20px,5vw,80px)]'>
                <h3 className='mb-[40px] pt-[clamp(40px,5vw,120px)] text-center text-[#fff] font-[800] text-[clamp(24px,4vw,44px)] leading-[100%]'>Tournaments</h3>
                <div className='flex flex-col md:flex-row gap-[clamp(20px,4vw,80px)] flex-wrap'>
                    <div className='w-full sm:w-[80%] md:w-[70%]'>
                        <form className='w-full block' action="">
                            <label htmlFor="Search" className='font-[400] text-[20px] text-[#fff]'>Search</label>
                            <input type="text" placeholder='Search...' className='border border-[#fff] py-[clamp(10px,2vw,17px)] pl-[clamp(16px,2vw,24px)] w-full  bg-[#fff] ' />

                        </form>
                    </div>

                    <button className=' py-[6px] px-[clamp(30px,4vw,60px)] w-[60%] sm:w-[50%] md:w-[20%] md:mt-[30px] bg-[#7DC143]  font-[700] text-[clamp(18px,3vw,32px)] text-[#fff] '>Filtr</button>
                </div>
                <Table className='mt-[clamp(40px,5vw,120px)]' columns={columns} dataSource={data} pagination={false} />

            </div>
        </div>
    )
}

export default Results