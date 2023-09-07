import { Form, List, type FormInstance, Space, Tag, Tooltip, Button } from 'antd';
import React, { type MutableRefObject, useEffect, useState, memo } from 'react';
import { OTHER_USER_COMMON_KEY } from '../common/const';
import { type FormModalInstance } from 'src/components/form/FormModal';
import ItemTitle from '../common/ItemTitle';
import { EditOutlined } from '@ant-design/icons';
import { useLocation } from 'react-router-dom';

const TagTooltip = memo(({ list }: { list?: string[] }) => {
  const tagList = list?.slice(0, 3)?.map((tag, j) => (
    <Tag
      style={{
        fontSize: '14px',
        lineHeight: '18px',
        padding: '2px 4px',
        borderColor: 'rgba(255,255,255,0)',
        margin: 0,
      }}
      color="processing"
      key={j}
      bordered={false}
    >
      {tag}
    </Tag>
  ));
  if (list?.length > 3) {
    return (
      <Tooltip title={list.join('/')}>
        <Space size={4}>
          {tagList}
          <Tag
            style={{
              fontSize: '14px',
              lineHeight: '18px',
              padding: '2px 4px',
              borderColor: 'rgba(255,255,255,0)',
              margin: 0,
            }}
            color="processing"
            bordered={false}
          >
            +{list?.length - 3}
          </Tag>
        </Space>
      </Tooltip>
    );
  }
  return <Space size={4}>{tagList}</Space>;
});

const OtherUserShowList = ({
  tableColumns,
  outFormInstance,
  modalTableRef,
  userJsonRef,
  isRead,
}: {
  tableColumns: API.getProjectInfoListModel['other_user_table']['columns'];
  outFormInstance: FormInstance<API.postProjectInfoCreateParams>;
  modalTableRef: MutableRefObject<FormModalInstance>;
  userJsonRef: MutableRefObject<Record<string, string>>;
  isRead: boolean;
}) => {
  const location = useLocation();
  const other_user_table = Form.useWatch(
    'other_user_table',
    outFormInstance,
  ) as API.postProjectInfoCreateParams['other_user_table'];

  const [dataSource, setDataSource] = useState<
    API.getProjectInfoListModel['other_user_table']['columns']
  >([]);

  const [dataJson, setDataJson] = useState<Record<string, { id: number; major: string[] }[]>>({});

  useEffect(() => {
    const data = other_user_table?.reduce(
      (pre: Record<string, { id: number; major: string[] }[]>, item) => {
        Object.entries(item).forEach(([key, value]) => {
          // pre[key]=
          const major = item['major'] as string[];
          if (Array.isArray(value) && !OTHER_USER_COMMON_KEY.includes(key)) {
            pre[key] = [...(pre[key] || []), ...(value as number[]).map((id) => ({ id, major }))];
          }
        });
        return { ...pre };
      },
      {},
    );
    setDataSource(
      tableColumns.reduce(
        (pre, item) => (OTHER_USER_COMMON_KEY.includes(item.dataIndex) ? [...pre] : [...pre, item]),
        [],
      ),
    );
    setDataJson(data);
  }, [other_user_table, tableColumns]);
  if (!other_user_table?.length)
    return (
      <>
        <ItemTitle title="其他人员"></ItemTitle>
        <div
          onClick={() => {
            !isRead && modalTableRef.current.show({ other_user_table }, { title: '添加人员' });
          }}
          style={{
            borderRadius: '4px',
            border: '0.5px dashed rgba(0, 0, 0, 0.35)',
            padding: '42px 0',
            textAlign: 'center',
            color: 'rgba(0, 0, 0, 0.35)',
            background: '#F2F2F2',
          }}
        >
          暂无其他人员{isRead ? '' : '，点击添加'}
        </div>
      </>
    );
  return (
    <>
      <ItemTitle
        title="其他人员"
        right={
          !location.state?.isRead && (
            <Button
              type="link"
              size="small"
              icon={<EditOutlined />}
              onClick={() => {
                modalTableRef.current.show(
                  { other_user_table: other_user_table },
                  { title: '编辑人员' },
                );
              }}
            >
              编辑
            </Button>
          )
        }
      ></ItemTitle>
      <List
        dataSource={dataSource}
        rowKey={'dataIndex'}
        split={false}
        renderItem={(item) => (
          <List.Item>
            <Form.Item
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 20 }}
              label={item.title}
              style={{ width: '100%', marginBottom: 0 }}
            >
              <Space wrap size={[12, 8]}>
                {dataJson?.[item.dataIndex]?.map?.((item, i) => (
                  <Space
                    key={`${item.id}-${i}`}
                    style={{ lineHeight: '32px', cursor: 'pointer' }}
                    size={8}
                  >
                    {userJsonRef.current?.[item.id]}
                    <TagTooltip list={item.major || []}></TagTooltip>
                  </Space>
                ))}
              </Space>
            </Form.Item>
          </List.Item>
        )}
      ></List>
    </>
  );
};

export default memo(OtherUserShowList);
