import React, { useState } from 'react';
import { SearchOutlined } from '@ant-design/icons';
import { Input, Tree, Tooltip } from 'antd';
import { NetDiscFile } from 'teams-network-disk';
import type { TreeDataNode } from 'antd';

const dig = (path = '0', level = 3) => {
  const list = [];
  for (let i = 0; i < 10; i += 1) {
    const key = `${path}-${i}`;
    const treeNode: TreeDataNode = {
      title: key,
      key,
    };

    if (level > 0) {
      treeNode.children = dig(key, level - 1);
    }

    list.push(treeNode);
  }
  return list;
};

const treeDataJson = dig();

const FileDisk: React.FC = () => {
  const [treeData, setTreeData] = useState(treeDataJson)

  const MemoTooltip = Tooltip || React.memo(Tooltip);
  return <div>
    <div className="flex w-full justify-between align-middle p-24">
      <div className="font-medium text-24">项目协同</div>
      <div>
        <Input addonBefore={<SearchOutlined />} placeholder='large size' />
      </div>
    </div>
    <div className="flex w-full flex-row">
      <div className="w-345 h-full">
        <Tree
          treeData={treeData}
          height={333}
          defaultExpandAll
          titleRender={(item) => <MemoTooltip title={item.title as any}>{item.title as any}</MemoTooltip>}
        />
      </div>
      <div className="w-full h-full">
        <NetDiscFile
          onError={(e) => {
            console.log(123);
            console.log(e);
          }}
          uploaderOptions={{}}
        ></NetDiscFile>
      </div>
    </div>
  </div>;
};

export default FileDisk;
