"use client"
import React from 'react';
import { Tree } from 'antd';
import { FileOutlined } from '@ant-design/icons';
import { Typography } from 'antd';

const { Text } = Typography;
const { DirectoryTree } = Tree;
function PTanHistoryTabPane({ records }: any) {
  // Group records by tanTime (morning, afternoon, evening)
  const groupedRecords = records?.reduce((acc: any, record: any) => {
    if (!acc[record.tanTime]) {
      acc[record.tanTime] = [];
    }
    acc[record.tanTime].push(record);
    return acc;
  }, {});
  if(!groupedRecords) return <Text type='danger'>Тан аваагүй</Text>
  // Prepare tree data structure
  const treeData = [
    {
      title: "Өглөө",
      key: "morning",
      children: groupedRecords?.morning?.map((record: any) => ({
        // title: `${record?.tan?.name} - ${record.daruulga}`,
        title: <TanHistoryItem {...record} />,
        key: `morning-${record.id}`,
        icon: <FileOutlined />,
        // children:
        //  [
        //   {
        //     title: `Тангийн төрөл: ${record.rangeType === "1" ? "1-р 15 хоног" : "2-р 15 хоног"}`,
        //     key: `morning-${record.id}-range`,
        //   },
        //   {
        //     title: `Цаг: ${record.tanTime === "morning" ? "Өглөө" : ""}`,
        //     key: `morning-${record.id}-time`,
        //   },
        //   {
        //     title: `Тайлбар: ${record.desc || "Мэдээлэл байхгүй"}`,
        //     key: `morning-${record.id}-desc`,
        //   },
        //   {
        //     title: `Үүсгэсэн огноо: ${dayjs(record.createdAt).format('YYYY-MM-DD HH:mm:ss')}`,
        //     key: `morning-${record.id}-createdAt`,
        //   },
        // ]
      }))
    },
    {
      title: "Өдөр",
      key: "afternoon",
      children: groupedRecords?.afternoon?.map((record: any) => ({
        title: <TanHistoryItem {...record} />,
        key: `afternoon-${record.id}`,
        icon: <FileOutlined />,
      }))
    },
    {
      title: "Орой",
      key: "evening",
      children: groupedRecords?.evening?.map((record: any) => ({
        title: <TanHistoryItem {...record} />,
        key: `evening-${record.id}`,
        icon: <FileOutlined />,
      }))
    }
  ];

  return (
    <DirectoryTree
      multiple
      defaultExpandedKeys={['morning', 'afternoon', 'evening']} // Expanding all tabs by default
      treeData={treeData}
    />
  );
}


function TanHistoryItem(props:any) {
    const { id, tan, daruulga, beforeFood } = props
    return (
        <div key={id} style={{ display: 'inline-block', marginBottom: 8 }}>
            <Typography>
                <Text type='danger' strong>{tan?.name}</Text> танг  
                <Text type="danger"> {daruulga}</Text> - аар даруулж,
                <Text type="danger"> хоолны {beforeFood ? ' өмнө' : ' хойно'}</Text>
            </Typography>
        </div>
    )
}

export default PTanHistoryTabPane;
