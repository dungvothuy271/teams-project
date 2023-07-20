import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import React from 'react';

const FolderIcon: React.FC<{ isFolder: boolean; onChangeStatus: (boolean) => void }> = ({
  isFolder,
  onChangeStatus,
}) => {
  const ICON = !isFolder ? MenuFoldOutlined : MenuUnfoldOutlined;
  return (
    <ICON
      onClick={() => {
        onChangeStatus(!isFolder);
      }}
      style={{ marginRight: '8px' }}
    />
  );
};

export default FolderIcon;
