import React, { useState } from 'react';
import styles from './index.module.scss';
import ProjectLayout from '../components/Layout';
import { IListProps } from '../index.d';
import { Space, Table, Row, Col, Avatar, Typography, Button, Popconfirm, Result } from 'antd';
import Tag from '../components/Tag';
import NoneImg from '../../../assets/image/none.png';

const IMG_URL = 'https://public.osisbim.com/';
const { Text } = Typography;
enum buttonType {
  copy_enable = 'copy_enable',
  delete_enable = 'delete_enable',
  edit_enable = 'edit_enable',
}

const buttonJson: Record<buttonType, string> = {
  copy_enable: '复制',
  delete_enable: '删除',
  edit_enable: '编辑',
};

const ButtonLine: React.FC<{
  list: string[];
  data: API.ProjectListModel;
}> = ({ list, data }) => {
  return (
    <Space>
      {list.map((key: buttonType) => {
        const buttonElement = (
          <Button
            key={key}
            disabled={!data[key]}
            type={'primary'}
            ghost={true}
            danger={key === 'delete_enable'}
          >
            {buttonJson[key]}
          </Button>
        );
        return key === 'delete_enable' ? (
          <Popconfirm key={key} title="您确定删除此项目吗？">
            {buttonElement}
          </Popconfirm>
        ) : (
          buttonElement
        );
      })}
    </Space>
  );
};

const List = () => {
  // const [type, setType] = useState<'card' | 'table'>('card');
  return (
    <>
      <ProjectLayout>
        {({ list, type }) => (
          <div>
            {type === 'card' && !list?.length && (
              <Row justify={'center'} align={'middle'}>
                <Col>
                  <img
                    src={NoneImg}
                    alt=""
                    style={{ width: '200px', display: 'block', marginTop: '100px' }}
                  ></img>
                  <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '16px' }}>
                    暂无项目
                  </p>
                </Col>
              </Row>
            )}
            {type === 'card' && (
              <Row gutter={[16, 16]}>
                {list?.map((item) => (
                  <Col
                    key={item.project_taskid}
                    {...{ xs: 24, sm: 24, md: 12, lg: 8, xl: 8, xxl: 8 }}
                  >
                    <div className={styles['project-item']}>
                      <Row wrap={false} gutter={16}>
                        <Col flex="56px">
                          <Avatar
                            size={40}
                            src={`${IMG_URL}${item.avatar}`}
                            shape="square"
                          ></Avatar>
                        </Col>
                        <Col flex="auto">
                          <Text ellipsis={true} className={styles['name']}>
                            {item.name}
                          </Text>
                          <Text ellipsis={true} className={styles['child']}>
                            {item.child_project_type_list?.map?.(({ name }) => name)?.join?.(',')}
                          </Text>
                        </Col>
                      </Row>
                      <div style={{ marginTop: '16px', textAlign: 'right' }}>
                        <ButtonLine
                          {...{ list: ['delete_enable', 'copy_enable', 'edit_enable'], data: item }}
                        ></ButtonLine>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            )}
            {type === 'table' && (
              <Table<API.ProjectListModel>
                {...{
                  dataSource: list,
                  pagination: false,
                  rowKey: 'project_taskid',
                  scroll: { y: 'max-content', x: 'max-content' },
                  columns: [
                    { dataIndex: 'name', title: '项目名称' },
                    {
                      title: '项目类别',
                      dataIndex: 'type_name',
                      width: '120px',
                      render: (name, { color }) => <Tag {...{ color, name }}></Tag>,
                    },
                    {
                      title: '项目子类',
                      dataIndex: 'child_project_type_list',
                      width: '200px',
                      render: (v: API.ProjectListModel['child_project_type_list']) => (
                        <>
                          {v?.map?.(({ id, name }) => (
                            <Tag key={id} {...{ name }}></Tag>
                          ))}
                        </>
                      ),
                    },
                    { title: '主办部门', dataIndex: 'main_depart_name', width: '240px' },
                    {
                      title: '项目阶段',
                      dataIndex: 'project_phase_type_list',
                      width: '300px',
                      render: (v: API.ProjectListModel['project_phase_type_list'] = []) => (
                        <Space wrap={true}>
                          {v?.map?.((item, i) => (
                            <Tag key={i} {...{ name: item }}></Tag>
                          ))}
                        </Space>
                      ),
                    },
                    {
                      title: '操作',
                      dataIndex: 'operate',
                      fixed: 'right',
                      width: '200px',
                      render: (v, item) => {
                        return (
                          <>
                            <ButtonLine
                              {...{
                                list: ['copy_enable', 'edit_enable', 'delete_enable'],
                                data: item,
                              }}
                            ></ButtonLine>
                          </>
                        );
                      },
                    },
                  ],
                }}
              ></Table>
            )}
          </div>
        )}
      </ProjectLayout>
    </>
  );
};

export default List;
