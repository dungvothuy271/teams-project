import {
  Form,
  Row,
  Col,
  Select,
  Input,
  Space,
  Button,
  type FormInstance,
  Spin,
  Breadcrumb,
  Popconfirm,
  App,
  Modal,
} from 'antd';
import React, { useEffect, useRef, useState, Fragment, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useFormHooks from 'src/hooks/useForm';
import {
  getProjectInfoList,
  getProjectTypeList,
  getProjectRoleList,
  getProjectDepartList,
  getProjectMajorList,
  getProjectPhaseList,
  postProjectInfoCreate,
} from 'src/services/project/detail';
import UserSelect from 'src/components/common/UserSelect';
import FormModal, { type FormModalInstance } from 'src/components/form/FormModal';
import { BlankFormItem, BlankFormList } from 'src/components/common/BlankFormItem';
import OtherUserTable from '../components/OtherUserTable';
import { uniqBy } from 'lodash';
import OtherUserShowList from '../components/OtherUserShowList';
import {
  OTHER_USER_COMMON_KEY,
  type PROJECT_COMMON_LIST_KEY_TYPE,
} from '../components/common/const';
import { RightOutlined } from '@ant-design/icons';
import ItemTitle from '../components/common/ItemTitle';
import styles from './index.module.less';
import { HeaderContext } from 'src/components/ProjectLayout';

const useCommonListJsonHooks = () => {
  const [listJson, setListJson] = useState<
    Partial<Record<PROJECT_COMMON_LIST_KEY_TYPE, { id?: number; name?: string }[]>>
  >({});

  const getListAll = async () => {
    const [{ data: departList }] = await Promise.all([
      getProjectDepartList(),
      // getProjectMajorList(),
      // getProjectPhaseList(),
    ]);
    setListJson({ depart: departList });
  };

  const getListByChildId = async (child_type_id: number) => {
    const [{ data: majorList }, { data: phaseList }] = await Promise.all([
      getProjectMajorList({ child_type_id }),
      getProjectPhaseList({ child_type_id }),
    ]);
    setListJson((pre) => ({ ...pre, major: majorList, phase: phaseList }));
  };

  useEffect(() => {
    getListAll();
  }, []);
  return { listJson, getListByChildId };
};
/**  project_type  7       复制后         7   ， 子类保持不变
 project_type  8       复制后         7     13
 project_type  11      复制后        7     15
  */
const childTypeJson = {
  '7': {
    isSame: true,
  },
  '8': {
    project_type: 7,
    child_type_id: 13,
  },
  '11': {
    project_type: 7,
    child_type_id: 15,
  },
};

const Detail = () => {
  const location = useLocation();
  const [isRead] = useState<boolean>(!!location.state?.isRead);

  const { listJson, getListByChildId } = useCommonListJsonHooks();

  const [manaFormList, setManaFormList] = useState<{ role_name?: string; role_id?: number }[]>([]);
  const userListRef = useRef<{ avatar: string; user_id: number; user_name: string }[]>([]);
  const userJsonRef = useRef<Record<string, string>>({});

  const changeUserListRef = (list?: { avatar: string; user_id: number; user_name: string }[]) => {
    const newList = uniqBy([...userListRef.current, ...list], 'user_id');
    userListRef.current = newList;

    // uniqBy(list || [], 'user_id').reduce(
    //   (pre, { user_id, user_name }) => ({ ...pre, [user_id]: user_name }),
    //   {},
    // );
    userJsonRef.current = {
      ...userJsonRef.current,
      ...uniqBy(list || [], 'user_id').reduce(
        (pre, { user_id, user_name }) => ({ ...pre, [user_id]: user_name }),
        {},
      ),
    };
  };

  const changeUserListRefByOptions = (list?: API.getUserListModel[]) => {
    changeUserListRef(
      list?.map(({ avatar, id, realName }) => ({ avatar, user_id: id, user_name: realName })) || [],
    );
  };

  /**
   * @title 配置管理人员的列表
   * @param mange_members
   */
  const sortManaFormList = (mange_members: API.getProjectInfoListModel['mange_members']) => {
    const userList = [];
    const mange_members_value = [];
    setManaFormList(
      mange_members?.map?.(({ list, ...rest }) => {
        mange_members_value.push({
          role_id: rest.role_id,
          list: list?.map?.((item) => item.user_id),
        });
        userList.push(...(list || []));
        return rest;
      }) || [],
    );
    changeUserListRef(userList);
    return mange_members_value;
  };

  const [tableColumns, setTableColumns] = useState<
    API.getProjectInfoListModel['other_user_table']['columns']
  >([]);

  const sortTableColumns = ({
    columns,
    value,
  }: API.getProjectInfoListModel['other_user_table']) => {
    const userList = [];
    setTableColumns(columns?.filter((item) => !item.hide) || []);
    const list = value?.map?.((item) =>
      Object.fromEntries(
        Object.entries(item).map(([key, value]) => {
          if (Array.isArray(value) && !OTHER_USER_COMMON_KEY.includes(key)) {
            userList.push(...(value || []));
          }
          return [
            key,
            Array.isArray(value) ? value.map((item) => item?.user_id || item) || [] : value,
          ];
        }),
      ),
    );

    changeUserListRef(userList);
    return list;
  };

  const navigate = useNavigate();

  const { form, onFinish, loading, spinning, changeSpinning } = useFormHooks<
    API.getProjectInfoListModel,
    API.postProjectInfoCreateParams
  >(
    {
      get: {
        ajax: getProjectInfoList,
        convertValue: () => {
          const { project_taskid, project_taskid_copy } = location.state || {};
          return { project_taskid: project_taskid_copy || project_taskid };
        },
        transform: ({
          child: { child_type_id },
          main_depart,
          other_depart,
          mange_members,
          other_user_table,
          ...rest
        }: API.getProjectInfoListModel) => {
          // console.log({ state: location.state });
          const { isCopy, code } = location.state || {};
          if (!location.state?.isCopy) getListByChildId(child_type_id);
          return {
            ...rest,
            child_type_id,
            main_depart:
              location.state?.main_depart || main_depart?.map?.((item) => item.depart_id),
            other_depart: other_depart?.map?.((item) => item.depart_id),
            mange_members: sortManaFormList(mange_members),
            other_user_table: sortTableColumns(other_user_table),
            project_taskid: location.state?.project_taskid,
            code: isCopy ? code : rest.code,
          };
        },
        cbk: ({ project_type, child_type_id }) => {
          if (location.state?.isCopy) {
            getTypeList(project_type, child_type_id);
          }
        },
      },
      update: {
        ajax: postProjectInfoCreate,
        convertValue: ({ project_taskid, ...rest }) => ({
          ...rest,
          project_taskid: String(project_taskid),
        }),
        // successMsg: `${location.state?.title}成功,将返回列表`,
        successMsg: '提交成功',
        cbk: () => {
          // Navigate
          navigate(-1);
        },
      },
    },
    {
      isNotToInitial: !location.state || location.state?.isAdd,
      values: {
        project_taskid: location.state?.project_taskid,
        main_depart: location.state?.main_depart,
        code: location.state?.code,
      },
    },
  );

  const [typeList, setTypeList] = useState<API.getProjectTypeListModel[]>([]);

  /**
   * @title 当类型改变时操作函数
   * @param value project_type 值
   * @param list 可选，防止新增时typeList没更新，导致获取不到值
   * @param childTypeId 子类
   */
  const onProjectTypeChange = (
    value: number,
    list?: API.getProjectTypeListModel[],
    childTypeId?: number,
  ) => {
    console.log({ childTypeId });
    const { setFieldValue } = form;

    setFieldValue('avatar', `icon/apps/projects/type/project_${value}_default.png`);
    const child_type_id = ((list || typeList)?.find((item) => item.id === value)?.child || [])?.[0]
      ?.id;
    setFieldValue('child_type_id', childTypeId || child_type_id);
    if (!childTypeId) getOtherUserTableDataFromTypeId(childTypeId || child_type_id);
    getListByChildId(childTypeId || child_type_id);
  };

  /**
   * @description 获取项目类型列表
   * @param project_type 复制的时候将project_type 重置
   */
  const getTypeList = async (project_type?: number, child_type_id?: number) => {
    try {
      const res = await getProjectTypeList();
      setTypeList(res.data);
      if (location.state?.isAdd || location.state?.isCopy) {
        const value = res.data?.[0]?.id;
        const projectTypeData = childTypeJson[project_type] || {};
        form.setFieldValue('project_type', projectTypeData.project_type || value);
        onProjectTypeChange(
          value,
          res.data,
          projectTypeData.child_type_id || (projectTypeData.isSame && child_type_id),
        );
      }
    } catch (e) {}
  };

  const { modal } = App.useApp();

  useEffect(() => {
    if (!location.state?.project_taskid) {
      modal.confirm({
        title: '非法途径进入，将返回列表页面',
        centered: true,
        onOk: () => {
          navigate({ pathname: '/projectList' }, { replace: true });
        },
        onCancel: () => {
          navigate({ pathname: '/projectList' }, { replace: true });
        },
        afterClose: () => {
          Modal.destroyAll();
        },
      });
      return;
    }
    if (!location.state?.isCopy) getTypeList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const modalRef = useRef<FormModalInstance>();
  const modalTableRef = useRef<FormModalInstance>();

  const project_type_value = Form.useWatch('project_type', form);
  const avatar = Form.useWatch('avatar', form);
  // const code = Form.useWatch('code', form);

  const getOtherUserTableDataFromTypeId = async (child_type_id?: number) => {
    const { project_taskid, project_taskid_copy } = location.state || {};
    const { setFieldValue } = form;
    changeSpinning(true);
    try {
      const res = await getProjectRoleList({
        child_type_id,
        project_taskid: project_taskid_copy || project_taskid,
      });
      const { mange_members, other_user_table } = res.data;
      const mange_members_value = sortManaFormList(mange_members);
      const other_user_table_value = sortTableColumns(other_user_table);
      setFieldValue('other_user_table', other_user_table_value);
      setFieldValue('mange_members', mange_members_value);
    } catch {
    } finally {
      changeSpinning(false);
    }
  };

  const onValuesChange = (changedValues: any) => {
    const [key, value] = Object.entries(changedValues)[0];

    switch (key) {
      case 'project_type':
        onProjectTypeChange(value as number);
        return;
      case 'child_type_id':
        getOtherUserTableDataFromTypeId(value as number);
        getListByChildId(value as number);
        return;
      case 'mange_members':
        form.setFields([{ name: 'mange_members', errors: [] }]);
        return;
      default:
        return;
    }
  };

  const defaultSettings = useContext(HeaderContext);

  return (
    <div className={styles['project-detail']}>
      <Breadcrumb
        separator={<RightOutlined />}
        items={[
          {
            title: !isRead ? (
              <Popconfirm
                title={`是否确认返回${defaultSettings.name}`}
                onConfirm={() => {
                  navigate(-1);
                }}
                placement="left"
              >
                <div style={{ cursor: 'pointer' }}>{defaultSettings.name}</div>
              </Popconfirm>
            ) : (
              <div
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  navigate(-1);
                }}
              >
                {defaultSettings.name}
              </div>
            ),
            // onClick: () => {},
          },
          { title: <div style={{ fontWeight: 'bold' }}>{location.state?.title}</div> },
        ]}
        className={styles['breadcrumb']}
      />
      <div className={styles['content']}>
        <div className={styles['content-wrapper']}>
          <FormModal ref={modalRef}></FormModal>
          <OtherUserTable
            modalRef={modalTableRef}
            tableColumns={tableColumns}
            outFormInstance={form as FormInstance<API.postProjectInfoCreateParams>}
            listJson={listJson}
            userListRef={userListRef}
            changeUserListRefByOptions={changeUserListRefByOptions}
          ></OtherUserTable>
          <Spin spinning={spinning}>
            <div>
              <Form<API.postProjectInfoCreateParams>
                form={form as FormInstance<API.postProjectInfoCreateParams>}
                colon={false}
                labelCol={{ span: 4 }}
                wrapperCol={{ span: 20 }}
                onValuesChange={onValuesChange}
              >
                <BlankFormList
                  list={[
                    { name: 'project_taskid' },
                    { name: 'other_user_table' },
                    { name: 'code' },
                  ]}
                ></BlankFormList>
                <ItemTitle title="基本信息"></ItemTitle>
                <Form.Item name="avatar" label="项目封面">
                  <div
                    style={{ width: 80, height: 80, background: '#d2d2d2', borderRadius: '8px' }}
                  >
                    {avatar && (
                      <img
                        width={'100%'}
                        src={`${process.env.REACT_APP_FILEPATH}${avatar}`}
                        alt=""
                      ></img>
                    )}
                  </div>
                </Form.Item>
                <Form.Item
                  name="name"
                  label="项目名称"
                  rules={isRead ? [] : [{ required: true, message: '请输入项目名称' }]}
                >
                  <Input
                    placeholder="请输入项目名称"
                    {...{ disabled: isRead }}
                    maxLength={35}
                  ></Input>
                </Form.Item>
                <Form.Item label="项目类型">
                  <Row gutter={[10, 10]}>
                    <Col {...{ xs: 24, sm: 12, md: 12 }}>
                      <Form.Item name="project_type" style={{ marginBottom: 0 }}>
                        <Select
                          options={typeList}
                          fieldNames={{ label: 'name', value: 'id' }}
                          optionFilterProp="label"
                          placeholder={isRead ? '' : '请选择项目类型'}
                          disabled
                          // {...{ disabled: isRead }}
                        ></Select>
                      </Form.Item>
                    </Col>
                    <Col {...{ xs: 24, sm: 12, md: 12 }}>
                      <Form.Item
                        name="child_type_id"
                        rules={isRead ? [] : [{ required: true, message: '请选择项目子类' }]}
                        style={{ marginBottom: 0 }}
                      >
                        <Select
                          options={
                            typeList?.find((item) => item.id === project_type_value)?.child || []
                          }
                          // placeholder="请选择项目子类"

                          placeholder={isRead ? '' : '请选择项目子类'}
                          fieldNames={{ label: 'name', value: 'id' }}
                          showSearch
                          optionFilterProp="name"
                          {...{ disabled: isRead }}
                        ></Select>
                      </Form.Item>
                    </Col>
                  </Row>
                </Form.Item>
                <Form.Item label="项目编码" name="code">
                  <Input
                    {...{ disabled: true }}
                    // value={(isRead && code) || `ZDY-${location.state?.project_taskid || ''}`}
                  ></Input>
                </Form.Item>
                <Form.Item
                  name="main_depart"
                  label="主办部门"
                  rules={isRead ? [] : [{ required: true, message: '请选择主办部门' }]}
                >
                  <Select
                    options={listJson.depart || []}
                    fieldNames={{ label: 'name', value: 'id' }}
                    optionFilterProp="name"
                    mode="multiple"
                    // placeholder="请选择主办部门"
                    placeholder={isRead ? '' : '请选择主办部门'}
                    // {...{ disabled: isRead }}
                    disabled
                  ></Select>
                </Form.Item>
                <Form.Item name="other_depart" label="协办部门">
                  <Select
                    options={listJson.depart || []}
                    fieldNames={{ label: 'name', value: 'id' }}
                    optionFilterProp="name"
                    mode="multiple"
                    // placeholder="请选择协办部门"
                    placeholder={isRead ? '' : '请选择协办部门'}
                    {...{ disabled: isRead }}
                  ></Select>
                </Form.Item>

                <ItemTitle title="管理人员"></ItemTitle>
                <Form.List
                  name="mange_members"
                  rules={[
                    {
                      validator: async (
                        _,
                        value: API.postProjectInfoCreateParams['mange_members'],
                      ) => {
                        if (!value?.reduce((pre, item) => [...pre, ...item?.list], [])?.length) {
                          throw new Error('请至少选择一个管理人员');
                        }
                      },
                    },
                  ]}
                >
                  {(
                    _fields,
                    _operation,
                    meta: {
                      errors: React.ReactNode[];
                      warnings: React.ReactNode[];
                    },
                  ) => (
                    <Fragment>
                      {manaFormList.map((item, index) => (
                        <Fragment key={item.role_id}>
                          <Form.Item label={item.role_name} name={[String(index), 'list']}>
                            <UserSelect
                              initialOptions={userListRef.current}
                              onOptionsChange={changeUserListRefByOptions}
                              props={{
                                disabled: isRead,
                                placeholder: isRead ? '' : `请搜索姓名`,
                              }}
                            ></UserSelect>
                          </Form.Item>
                          <BlankFormItem
                            item={{ name: [String(index), 'role_id'] }}
                          ></BlankFormItem>
                        </Fragment>
                      ))}
                      <Form.Item wrapperCol={{ md: { offset: 4 } }} style={{ marginBottom: 0 }}>
                        <Form.ErrorList errors={meta.errors}></Form.ErrorList>
                      </Form.Item>
                    </Fragment>
                  )}
                </Form.List>

                <OtherUserShowList
                  tableColumns={tableColumns}
                  modalTableRef={modalTableRef}
                  outFormInstance={form as FormInstance<API.postProjectInfoCreateParams>}
                  userJsonRef={userJsonRef}
                  isRead={isRead}
                ></OtherUserShowList>
              </Form>
            </div>
          </Spin>
        </div>
      </div>
      <div className={styles['footer']}>
        <Spin spinning={spinning} indicator={<></>}>
          <Space>
            {!isRead && (
              <>
                <Button
                  type="primary"
                  loading={loading}
                  onClick={async () => {
                    try {
                      const values = await form.validateFields();
                      onFinish(values as API.postProjectInfoCreateParams);
                    } catch {}
                  }}
                >
                  提交
                </Button>
                <Popconfirm
                  title={`是否确认返回${defaultSettings.name}`}
                  onConfirm={() => {
                    navigate(-1);
                  }}
                >
                  <Button>取消</Button>
                </Popconfirm>
              </>
            )}
            {isRead && (
              <Button
                onClick={() => {
                  navigate(-1);
                }}
              >
                返回
              </Button>
            )}
          </Space>
        </Spin>
      </div>
    </div>
  );
};
export default Detail;
