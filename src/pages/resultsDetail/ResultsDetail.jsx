import React from 'react'
import './resultsDetail.scss'
import Title from '../../components/title/Title'
import { Flex, Space, Table, Tag } from 'antd';

const ResultsDetail = () => {
    const columns = [
        {
            title: 'Pos',
            dataIndex: 'pos',
            key: 'pos',
            render: (text,record,index) => {
                return index + 1
            }
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Club',
            key: 'club',
            dataIndex: 'club',
        },
        {
            title: 'Hcp',
            key: 'hcp',
            dataIndex: 'hcp',
        },
        {
            title: 'Total',
            key: 'total',
            dataIndex: 'total',
        }
    ];
    const data = [
        {
            key: '1',
            name: 'New York No. 1 Lake Park',
            club: 32,
            hcp: 11,
            total: 22
        },
        {
            key: '1',
            name: 'New York No. 1 Lake Park',
            club: 32,
            hcp: 11,
            total: 22
        },
        {
            key: '1',
            name: 'New York No. 1 Lake Park',
            club: 32,
            hcp: 11,
            total: 22
        },
    ];
    return (
        <div className='results-detail'>
            <Title title='RESULTS' />
            <div className='bg-main px-[clamp(20px,5vw,80px)] pt-[clamp(40px,5vw,120px)]'>
                <h2 className='font-[800] text-[clamp(24px,3vw,48px)] text-center text-[#fff]'>Classifications</h2>
                <div className="mt-[47px] mb-[44px] box font-[800] text-[clamp(18px,3vw,32px)] text-[#fff] flex flex-col md:flex-row gap-[clamp(20px,3vw,55px)]">
                    <div className="left">
                        <p>Tournament: <span className='font-[500]'>Edem soft closing torunament</span></p>
                        <p>Course: <span className='font-[500]'> Edem</span> </p>
                        <p>Type: <span className='font-[500]'>Stableford Net individual</span></p>
                    </div>
                    <div className="right">
                        <p>Round: <span className='font-[500]'>1</span></p>
                        <p>Date: <span className='font-[500]'>12.12.2024</span></p>
                        <p>PCC: <span className='font-[500]'>0</span></p>
                    </div>
                </div>
                <Table className='mt-[clamp(40px,5vw,120px)]' columns={columns} dataSource={data} pagination={false} />
            </div>
        </div>
    )
}

export default ResultsDetail