import { Form, List, type FormInstance, Space, Tag, Tooltip, Button } from 'antd';
import React, { type MutableRefObject, useEffect, useState, memo } from 'react';
import { OTHER_USER_COMMON_KEY } from '../common/const';
import { type FormModalInstance } from 'src/components/form/FormModal';
import ItemTitle from '../common/ItemTitle';
import { EditOutlined } from '@ant-design/icons';
import { useLocation } from 'react-router-dom';

const TagTooltip = memo(({ list }: { list?: string[] }) => {
  const tagList = list?.slice(0, 3)?.map((tag, j) =>
    tag?.length > 4 ? (
      <Tooltip title={tag}>
        <Tag
          style={{
            lineHeight: '18px',
            padding: '0 4px',
            borderColor: 'rgba(255,255,255,0)',
            margin: 0,
          }}
          color="processing"
          key={j}
          bordered={false}
        >
          {tag.slice(0, 4)}...
        </Tag>
      </Tooltip>
    ) : (
      <Tag
        style={{
          lineHeight: '18px',
          padding: '0 4px',
          borderColor: 'rgba(255,255,255,0)',
          margin: 0,
        }}
        color="processing"
        key={j}
        bordered={false}
      >
        {tag}
      </Tag>
    ),
  );
  if (list?.length > 3) {
    return (
      <Space size={4}>
        {tagList}
        <Tooltip title={list.slice(3).join('、')}>
          <Tag
            style={{
              lineHeight: '18px',
              padding: '0 4px',
              borderColor: 'rgba(255,255,255,0)',
              margin: 0,
            }}
            color="processing"
            bordered={false}
          >
            +{list?.length - 3}
          </Tag>
        </Tooltip>
      </Space>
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
            pre[key] = ((value || []) as number[]).reduce((pre1, id) => {
              const status = pre1.find((item1) => item1.id === id);
              return !status
                ? [...pre1, { id, major }]
                : pre1.map((item1) =>
                    item1.id === id
                      ? { ...item1, major: Array.from(new Set([...item1.major, ...major])) }
                      : { ...item1 },
                  );
            }, pre[key] || []);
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
  console.log(dataJson, userJsonRef.current, dataSource);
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
        // split={false}
        style={{ background: '#F9F9FA', padding: '0 16px', borderRadius: '4px' }}
        renderItem={(item) => (
          <List.Item style={{ padding: '16px 0' }}>
            <Form.Item
              labelCol={{ span: 5 }}
              wrapperCol={{ span: 18, offset: 1 }}
              label={<span style={{ color: '#000' }}>{item.title}</span>}
              style={{ width: '100%', marginBottom: 0 }}
            >
              <Space wrap size={[12, 8]}>
                {dataJson?.[item.dataIndex]?.map?.((item, i) => (
                  <Space
                    key={`${item.id}-${i}`}
                    style={{ lineHeight: '32px', cursor: 'pointer', color: '#000' }}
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
