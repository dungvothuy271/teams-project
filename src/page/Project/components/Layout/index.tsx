import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { IListProps } from '../../index.d';
import {
  getDepartmentList,
  getListByDepartId,
  getListExport,
} from 'src/services/project/xiangmuku';
import {
  Input,
  Layout,
  Row,
  Col,
  Pagination,
  Space,
  Button,
  Radio,
  Typography,
  Spin,
  Drawer,
} from 'antd';
import { debounce } from 'lodash';
import styles from './index.less';
import {
  SearchOutlined,
  ExportOutlined,
  PlusOutlined,
  UnorderedListOutlined,
  PlusSquareOutlined,
} from '@ant-design/icons';
import useListRequest from 'src/hooks/useListRequest';
import useMedia from 'src/hooks/useMedia';
import FolderIcon from '../FolderIcon';
import { utils as XlsxUtils, writeFile } from 'xlsx';
import Workers from './export.worker';
import { useLocation, useNavigate } from 'react-router-dom';
import { getNextId } from 'src/utils/common';
import { HeaderContext } from 'src/components/ProjectLayout';
const { Sider, Content, Footer, Header } = Layout;
const { Title, Text } = Typography;

type IMenuProps = {
  menuList?: API.DepartmentListModel[];
  loading: boolean;
  chosenItem: API.DepartmentListModel;
  changeKey: (k: string) => void;
  changeChosenItem: (k: API.DepartmentListModel) => void;
  defaultValue: string;
};

const LeftMenu: React.FC<IMenuProps> = ({
  menuList,
  loading,
  chosenItem = {},
  changeKey,
  changeChosenItem,
  defaultValue,
}) => {
  const onSearch = useMemo(() => {
    const getKey: React.ChangeEventHandler<HTMLInputElement> = ({ target: { value } }) => {
      changeKey(value);
    };
    return debounce(getKey, 800);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles['sider']}>
      <Input
        onChange={onSearch}
        defaultValue={defaultValue}
        prefix={<SearchOutlined />}
        placeholder="搜索"
        allowClear
      ></Input>
      <Spin spinning={loading}>
        <div className={styles['depart-list']}>
          {menuList?.map((item) => (
            <Row
              key={item.main_depart_id}
              justify="space-between"
              wrap={false}
              align="middle"
              className={`${styles['depart-item']} ${
                chosenItem.main_depart_id === item.main_depart_id ? styles['active'] : ''
              }`}
              gutter={16}
              onClick={() => {
                changeChosenItem(item);
              }}
            >
              <Col className={styles['depart-name']} flex={'auto'}>
                <Text ellipsis={{ tooltip: item.main_depart_name }}>{item.main_depart_name}</Text>
              </Col>
              <Col className={styles['depart-num']}>{item.total}</Col>
            </Row>
          ))}
        </div>
      </Spin>
    </div>
  );
};

let worker: Worker;

const ProjectLayout: React.FC<
  { test?: string } & { children: (props: IListProps) => React.ReactNode }
> = ({ children }) => {
  const { isMobile } = useMedia();
  const token = JSON.parse(localStorage.getItem('token') as string || '{}');
  const location = useLocation();
  const [key, setKey] = useState<string>(location.state?.key || '');
  const [type, setType] = useState<IListProps['type']>(location.state?.type || 'card');

  const [chosenItem, setChosenItem] = useState<API.DepartmentListModel>({});

  // 获取左侧菜单栏数据
  const {
    changeParams: changeMenuParams,
    list: menuList,
    loading,
    getList: reloadDepartmentList,
  } = useListRequest<API.getDepartmentListParams, API.DepartmentListModel>({
    ajax: getDepartmentList,
    list: [{ main_depart_id: -1, main_depart_name: '全部', total: 0 }],
    transform: (data) => [
      {
        main_depart_id: -1,
        main_depart_name: '全部',
        total: data?.reduce?.((pre, { total }) => pre + total, 0) || 0,
      },
      ...data,
    ],
    cbk: (data) => {
      const { department_id } = location.state || {};
      if (!chosenItem?.main_depart_id && typeof chosenItem?.main_depart_id !== 'number') {
        setChosenItem(
          [
            {
              main_depart_id: -1,
              main_depart_name: '全部',
              total: data?.reduce?.((pre, { total }) => pre + total, 0) || 0,
            },
            ...data,
          ]?.find((item) => item.main_depart_id === department_id) ||
            data?.[0] ||
            {},
        );
      }
    },
  });

  useEffect(() => {
    changeMenuParams({ key });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const navigate = useNavigate();
  const idRef = useRef<number>(0);
  const { key: projectKey } = useContext(HeaderContext);

  // 获取项目列表
  const {
    list,
    params,
    total,
    changeParams,
    loading: spinning,
    getList,
  } = useListRequest<API.getListByDepartIdParams, API.DepartmentListModel>({
    ajax: getListByDepartId,
    params: location.state || { page: 1, num: 18 },
    isPageData: true,
    convert: ({ department_id, ...rest }) => {
      const toParams = {
        ...rest,
        ...(department_id === -1 ? {} : { department_id }),
        ...(projectKey === 'cooperate' ? { project_types: [8] } : {}),
      };
      navigate('/projectList', { state: { department_id, ...rest } });
      return toParams;
    },
    cbk: () => {
      idRef.current = idRef.current + 1;
    },
  });

  useEffect(() => {
    if (!chosenItem?.main_depart_id && typeof chosenItem?.main_depart_id !== 'number') return;
    changeParams({
      department_id: chosenItem.main_depart_id,
      key,
      page: !idRef.current ? location.state?.page || 1 : 1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosenItem.main_depart_id, key]);

  useEffect(() => {
    worker = new Workers();

    return () => {
      worker.terminate();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 导出
  const [exportLoading, setExportLoading] = useState<boolean>(false);
  const triggerToExport = async () => {
    if (!chosenItem?.main_depart_id && typeof chosenItem?.main_depart_id !== 'number') return;
    setExportLoading(true);
    const { main_depart_id: department_id } = chosenItem;
    try {
      const {
        data: { list },
      } = await getListExport(
        { key, ...(department_id !== -1 ? { department_id } : {}) },
        { timeout: 1000 * 60 * 5 },
      );
      worker.postMessage(list);
      worker.onmessage = ({ data }) => {
        const ws = XlsxUtils.aoa_to_sheet(data);
        const wb = XlsxUtils.book_new();
        XlsxUtils.book_append_sheet(wb, ws, 'Sheet1');
        writeFile(wb, `${chosenItem.main_depart_name}项目表.xlsx`);
        setExportLoading(false);
      };
    } catch {
      setExportLoading(false);
    }
  };

  const [isFolder, setIsFolder] = useState<boolean>(false);

  const changeType = (value: IListProps['type']) => {
    navigate('/projectList', { state: { ...location.state, type: value } });
  };

  return (
    <Layout className={styles['project-layout']}>
      {!isMobile ? (
        <Sider
          theme="light"
          collapsedWidth={0}
          width={224}
          collapsible={true}
          trigger={null}
          collapsed={isFolder}
        >
          <LeftMenu
            {...{
              loading,
              menuList,
              defaultValue: key,
              changeKey: (k) => {
                setKey(k);
              },
              chosenItem,
              changeChosenItem: (k) => {
                setChosenItem(k);
                // navigate('/projectList', { state: { id: k.main_depart_id } });
              },
            }}
          ></LeftMenu>
        </Sider>
      ) : (
        <Drawer
          width={224}
          open={!isFolder}
          title={null}
          // bodyStyle={{ padding: 0 }}
          styles={{ body: { padding: 0 } }}
          placement="left"
          closable={false}
          onClose={() => {
            setIsFolder(true);
          }}
        >
          <LeftMenu
            {...{
              loading,
              menuList,
              defaultValue: key,
              changeKey: (k) => {
                setKey(k);
              },
              chosenItem,
              changeChosenItem: (k) => {
                setChosenItem(k);
              },
            }}
          ></LeftMenu>
        </Drawer>
      )}
      <Layout>
        <Header
          style={{
            background: '#fff',
            padding: '16px 24px 24px',
            lineHeight: '32px',
            height: 'auto',
          }}
        >
          <Row justify="space-between" align="middle" gutter={[16, 16]}>
            <Col>
              <Title level={3} style={{ margin: 0, lineHeight: '32px' }} ellipsis={true}>
                <FolderIcon
                  {...{
                    isFolder,
                    onChangeStatus: (v) => {
                      setIsFolder(v);
                    },
                  }}
                ></FolderIcon>
                {chosenItem.main_depart_name}
              </Title>
            </Col>
            <Col>
              <Space size={16}>
                {
                  token?.uid && Number(token.uid) < 100 ? <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    disabled={!chosenItem.is_owner}
                    onClick={() => {
                      const project_taskid = getNextId();
                      navigate('/projectAdd', {
                        state: {
                          project_taskid,
                          isAdd: true,
                          title: '新建项目',
                          main_depart: [chosenItem.main_depart_id],
                          code: `ZDY-${project_taskid || ''}`,
                        },
                      });
                    }}
                  >
                    新建项目
                  </Button> : null
                }
                <Button
                  type="primary"
                  ghost={true}
                  icon={<ExportOutlined />}
                  loading={exportLoading}
                  onClick={triggerToExport}
                >
                  导出
                </Button>
                <Radio.Group
                  value={type}
                  onChange={({ target: { value } }) => {
                    changeType(value);
                    setType(value);
                  }}
                >
                  <Radio.Button value="card">
                    <PlusSquareOutlined />
                  </Radio.Button>
                  <Radio.Button value="table">
                    <UnorderedListOutlined />
                  </Radio.Button>
                </Radio.Group>
              </Space>
            </Col>
          </Row>
        </Header>
        <Content style={{ padding: '0 24px 16px', background: '#fff', overflow: 'auto' }}>
          <Spin spinning={spinning}>
            {children({
              search: key,
              department_id: chosenItem.main_depart_id,
              type,
              list,
              getList,
              menuList,
              reloadDepartmentList,
            })}
          </Spin>
        </Content>

        <Footer style={{ background: '#fff', textAlign: 'center' }}>
          <Pagination
            total={total}
            showSizeChanger
            showQuickJumper
            showTotal={(total) => `共${total}项`}
            pageSize={params.num}
            current={params.page}
            onChange={(page, pageSize) => {
              changeParams({ num: pageSize, page });
            }}
            pageSizeOptions={[9, 18, 36, 72, 100]}
            simple={isMobile}
          ></Pagination>
        </Footer>
      </Layout>
    </Layout>
  );
};

export default ProjectLayout;
