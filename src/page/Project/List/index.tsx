import React, { useRef, useState } from 'react';
import styles from './index.less';
import ProjectLayout from '../components/Layout';
import {
  Space,
  Table,
  Row,
  Col,
  Avatar,
  Typography,
  Button,
  Popconfirm,
  Form,
  Select,
  App,
} from 'antd';
import Tag from '../components/Tag';
import NoneImg from 'src/assets/image/none.png';
import { useNavigate } from 'react-router-dom';
import FormModal, { FormModalInstance } from 'src/components/form/FormModal';
import {
  getProjectCodeList,
  postProjectAssociation,
  postProjectDelete,
} from 'src/services/project/xiangmuku';
import { debounce } from 'lodash';
import { getNextId } from 'src/utils/common';

const IMG_URL = process.env.REACT_APP_FILEPATH;
const { Text } = Typography;
enum buttonType {
  copy_enable = 'copy_enable',
  delete_enable = 'delete_enable',
  edit_enable = 'edit_enable',
  association_enable = 'association_enable',
  detail_enable = 'detail_enable',
}

const buttonJson: Record<buttonType, string> = {
  copy_enable: '复制',
  delete_enable: '删除',
  edit_enable: '编辑',
  association_enable: '关联',
  detail_enable: '详情',
};

const ButtonLine: React.FC<{
  list: string[];
  data: API.ProjectListModel & { main_depart?: number[] };
  onClickItem?: (key: buttonType, data: API.ProjectListModel) => void;
}> = ({ list, data: baseData, onClickItem }) => {
  const data = { ...baseData, detail_enable: !baseData.edit_enable };
  return (
    <Space>
      {list
        .filter((key) => data[key])
        .map((key: buttonType) => {
          const buttonElement = (
            <Button
              key={key}
              disabled={!data[key]}
              type={'primary'}
              ghost={true}
              danger={key === 'delete_enable'}
              onClick={() => {
                if (key !== 'delete_enable') onClickItem?.(key, data);
              }}
            >
              {buttonJson[key]}
            </Button>
          );
          return key === 'delete_enable' ? (
            <Popconfirm
              key={key}
              title="您确定删除此项目吗？"
              disabled={!data[key]}
              onConfirm={() => {
                onClickItem?.(key, data);
              }}
            >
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
  const navigate = useNavigate();
  const modalRef = useRef<FormModalInstance>();
  const onClickItem = (
    key: buttonType,
    { project_taskid, main_depart }: API.ProjectListModel & { main_depart?: number[] },
  ) => {
    switch (key) {
      case 'edit_enable':
        navigate('/projectDetail', { state: { project_taskid, title: '编辑项目' } });
        break;
      case 'delete_enable':
        modalRef.current.onFinish({ project_taskid }, 'delete');
        break;
      case 'association_enable':
        modalRef.current.show({ project_taskid }, { title: '关联项目', type: 'association' });
        break;
      case 'copy_enable':
        navigate('/projectCopy', {
          state: {
            project_taskid_copy: project_taskid,
            project_taskid: getNextId(),
            main_depart,
            title: '复制项目',
            isCopy: true,
          },
        });
        break;
      case 'detail_enable':
        navigate('/projectDetail', {
          state: {
            project_taskid,
            title: '项目详情',
            isRead: true,
          },
        });
        break;
      default:
        break;
    }
  };

  const [codeList, setCodeList] = useState<API.getProjectCodeListModel[]>([]);
  const onSearch = async (key: string) => {
    if (!key || key === ' ') return;

    const res = await getProjectCodeList({
      key,
      num: 100000,
      orderType: 'DESC',
      page: 1,
      sort: 'createdAt',
    });
    setCodeList(res.data.res);
  };

  const { modal } = App.useApp();

  return (
    <>
      <ProjectLayout>
        {({ list, type, getList, menuList, reloadDepartmentList }) => (
          <div>
            <FormModal
              ref={modalRef}
              modalProps={{}}
              hooks={{
                json: {
                  delete: {
                    ajax: postProjectDelete,
                    operateName: '删除',
                    cbk: () => {
                      reloadDepartmentList();
                      getList();
                    },
                  },
                  association: {
                    ajax: postProjectAssociation,
                    operateName: '关联',
                    beforeFun: () => {
                      return new Promise((resolve, reject) => {
                        modal.confirm({
                          title: '关联项目',
                          content: '此操作将导致项目数据被OA数据覆盖，不可撤销。您确定继续关联吗？',
                          centered: true,
                          onOk: () => {
                            resolve(true);
                          },
                          onCancel: () => {
                            reject(false);
                          },
                        });
                      });
                    },
                    cbk: () => {
                      modalRef.current.hide();
                      reloadDepartmentList();
                      getList();
                    },
                  },
                },
              }}
            >
              <Form.Item
                name="code"
                label="项目编码"
                rules={[{ required: true, message: '请选择项目编码' }]}
              >
                <Select
                  // options={codeList || []}
                  // fieldNames={{ label: 'name', value: 'code' }}
                  showSearch={true}
                  onSearch={debounce(onSearch, 800)}
                  filterOption={false}
                  placeholder="请选择"
                >
                  {codeList.map((item) => (
                    <Select.Option
                      key={item.code}
                      value={item.code}
                      title={`${item.code}${item.name}`}
                    >
                      {item.code}
                      {item.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </FormModal>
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
                    {...{ xs: 24, sm: 24, md: 12, lg: 12, xl: 8, xxl: 8 }}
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
                          {...{
                            list: [
                              'delete_enable',
                              'association_enable',
                              'copy_enable',
                              'edit_enable',
                              'detail_enable',
                            ],
                            data: {
                              ...item,
                              main_depart: menuList?.reduce(
                                (pre, { is_owner, main_depart_id }) => [
                                  ...pre,
                                  ...(is_owner ? [main_depart_id] : []),
                                ],
                                [],
                              ),
                            },
                            onClickItem,
                          }}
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
                  scroll: { y: 'calc(100vh - 280px)', x: 'max-content' },
                  columns: [
                    { dataIndex: 'name', title: '项目名称' },
                    {
                      title: '项目类别',
                      dataIndex: 'type_name',
                      width: '120px',
                      render: (name, { color }) => <Tag {...{ color, name, isColor: true }}></Tag>,
                    },
                    {
                      title: '项目子类',
                      dataIndex: 'child_project_type_list',
                      width: '200px',
                      render: (v: API.ProjectListModel['child_project_type_list']) => (
                        <Space wrap={true}>
                          {v?.map?.(({ id, name, color, role_group_id }) => (
                            <Tag
                              key={id || role_group_id}
                              {...{ name, isColor: true, color }}
                            ></Tag>
                          ))}
                        </Space>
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
                          <Space>
                            <ButtonLine
                              {...{
                                list: [
                                  'association_enable',
                                  'copy_enable',
                                  'edit_enable',
                                  'delete_enable',
                                  'detail_enable',
                                ],
                                data: item,
                                onClickItem,
                              }}
                            ></ButtonLine>
                          </Space>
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
