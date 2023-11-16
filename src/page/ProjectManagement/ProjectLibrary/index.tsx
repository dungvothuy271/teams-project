import { Button, Form, FormInstance, Input, Pagination, Table, Radio } from 'antd';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { ViewSelectShowEditList } from '../components/ViewManagement';
import { PlusIcon, RightIcon } from 'src/components/common/Icons';
import useFormHooks, { IAjaxJson } from 'src/hooks/useForm';
import { HeaderContext, ViewEditContext } from '../context';
import classNames from 'classnames';
import { useCommonAjaxJson } from '../common';
import { postSearchProject } from 'src/services/procureRec';
import { useSearchParams } from 'react-router-dom';
import { merge } from 'lodash';
import FormModal, { FormModalInstance } from 'src/components/form/FormModal';
import { PlusSquareOutlined, UnorderedListOutlined } from '@ant-design/icons';

import NoneImg from 'src/assets/image/none.png';

const LeftForm = ({
  form,
  onReset,
  onFinish,
  loading,
  onSearch,
  spinning,
}: {
  form: FormInstance<any>;
  onReset: () => void;
  onFinish: (values: any, type?: string) => Promise<void>;
  loading: boolean;
  onSearch: (p?: Record<string, any>) => Promise<void>;
  spinning: boolean;
}) => {
  const [ajaxJson] = useCommonAjaxJson(() => {
    FormModalRef.current?.hide();
  });
  const { data } = useContext(HeaderContext);
  const FormModalRef = useRef<FormModalInstance>(null);
  return (
    <div className="flex h-full flex-col gap-4 ">
      <div className="flex-none">
        <Form.Item name="key_word" noStyle>
          <Input placeholder="请输入"></Input>
        </Form.Item>
      </div>
      <FormModal
        ref={FormModalRef}
        modalProps={{ centered: true }}
        formProps={{ wrapperCol: {}, labelCol: { flex: 'none' }, requiredMark: false }}
        hooks={{ json: ajaxJson }}
      >
        <Form.Item
          name="view_name"
          label="视图名称"
          className="mt-5"
          rules={[{ required: true, message: '请输入视图名称' }]}
        >
          <Input placeholder="请输入" maxLength={30} showCount></Input>
        </Form.Item>
      </FormModal>
      <ViewSelectShowEditList
        submitButton={
          <Button
            type="primary"
            onClick={() => {
              onSearch({ pageInfo: { page: 1 } });
            }}
            loading={spinning}
          >
            查询
          </Button>
        }
        footer={(add) => {
          return (
            <div className="flex w-full flex-none flex-row justify-between">
              <div className="flex-none">
                <Button
                  type="primary"
                  ghost
                  icon={<PlusIcon></PlusIcon>}
                  onClick={() => {
                    add({});
                  }}
                >
                  添加条件
                </Button>
              </div>
              <div className="flex flex-auto flex-row justify-end gap-2 text-right">
                <Button
                  type="default"
                  onClick={() => {
                    onReset?.();
                  }}
                >
                  取消修改
                </Button>
                {data.view_type !== 1 && (
                  <Button
                    type="primary"
                    ghost
                    loading={loading}
                    onClick={() => {
                      onFinish({ ...data, ...form.getFieldsValue() }, 'update');
                    }}
                  >
                    更新当前视图
                  </Button>
                )}
                <Button
                  type="primary"
                  ghost
                  onClick={() => {
                    // console.log(form.getFieldsValue());
                    FormModalRef.current?.show(form.getFieldsValue(), { title: '另存为视图' });
                  }}
                >
                  另存为视图
                </Button>
              </div>
            </div>
          );
        }}
      ></ViewSelectShowEditList>
    </div>
  );
};

const MainContent = ({
  type,
  dataSource,
  spinning,
  isHideLeft,
}: {
  type: 'card' | 'table';
  dataSource?: API.postSearchProjectModel[];
  spinning: boolean;
  isHideLeft: boolean;
}) => {
  if (!dataSource?.length && !spinning) {
    return (
      <div className="flex flex-col items-center justify-center">
        <img
          src={NoneImg}
          alt=""
          style={{ width: '200px', display: 'block', marginTop: '100px' }}
        ></img>
        <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '16px' }}>暂无项目</p>
      </div>
    );
  }
  if (type === 'table')
    return (
      <Table<API.postSearchProjectModel>
        dataSource={dataSource || []}
        rowKey={(item) =>
          `${item.project_code}${item.project_location}${item.project_level}${Math.random()}`
        }
        pagination={false}
        bordered
        columns={[
          { dataIndex: 'project_name', title: '项目名称', width: '300px' },
          { dataIndex: 'project_code', title: '项目编号', width: '160px' },
          { dataIndex: 'project_level', title: '项目等级', width: '120px' },
          { dataIndex: 'project_location', title: '项目地址', width: '160px' },
          { dataIndex: 'main_dept', title: '主办部门', width: '160px' },
          { dataIndex: 'leader_name', title: '项目负责人', width: '160px' },
          {
            dataIndex: 'operation',
            title: '操作',
            width: '80px',
            fixed: 'right',
            render: (_v, item) => {
              return (
                <Button
                  type="primary"
                  ghost
                  onClick={() => {
                    const [before] = window.location.href.split(
                      window.location.pathname.includes(process.env.REACT_APP_TEAMSPROJECT)
                        ? window.location.pathname.split(process.env.REACT_APP_TEAMSPROJECT)[1]
                        : window.location.pathname,
                    );
                    window.open(
                      `${before}/projectManagement/project/home?project_code=${item.project_code}&project_name=${item.project_name}`,
                    );
                  }}
                >
                  详情
                </Button>
              );
            },
          },
        ]}
        scroll={{ x: 'max-content', y: 'calc(100vh - 280px)' }}
        loading={spinning}
      ></Table>
    );
  return (
    <div className="h-full overflow-y-auto">
      <div
        className={classNames(
          'grid grid-cols-1 gap-4  ',
          isHideLeft
            ? ' md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4'
            : 'md:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3',
        )}
      >
        {dataSource?.map((item, i) => (
          <div
            key={`${item.project_code}-${i}`}
            className="rounded border border-solid border-[#E5E5E5] p-4"
          >
            <div className="flex gap-x-4 overflow-hidden">
              <div className="h-10 w-10 flex-none overflow-hidden rounded bg-[#ccc]">
                {!!item.avatar && (
                  <img
                    alt=""
                    src={`${process.env.REACT_APP_FILEPATH}${item.avatar}`}
                    className="block h-full w-full"
                  ></img>
                )}
              </div>
              <div className="flex-auto overflow-hidden">
                <div className="mb-1 truncate text-sm text-black">{item.project_name}</div>
                <div className="color-[#ccc] text-xs">{item.main_dept}</div>
              </div>
            </div>
            <div className="mt-4 text-right">
              <Button
                type="primary"
                ghost
                onClick={() => {
                  const [before] = window.location.href.split(
                    window.location.pathname.includes(process.env.REACT_APP_TEAMSPROJECT)
                      ? window.location.pathname.split(process.env.REACT_APP_TEAMSPROJECT)[1]
                      : window.location.pathname,
                  );
                  window.open(
                    `${before}/projectManagement/project/home?project_code=${item.project_code}&project_name=${item.project_name}`,
                  );
                }}
              >
                详情
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProjectLibrary = () => {
  const [ajaxJson] = useCommonAjaxJson();
  const [dataSource, setDataSource] = useState<API.postSearchProjectModel[]>([]);
  const [total, setTotal] = useState<number>(0);

  const { form, onFinish, loading, reload, spinning } = useFormHooks(
    merge(ajaxJson, {
      get: {
        ajax: postSearchProject,
        convertValue: (p) => {
          const {
            view_search: project_filter_info,
            key_word,
            and_or,
            pageInfo,
          } = form.getFieldsValue();
          const { page = 1, num = 18 } = { ...pageInfo, ...p?.pageInfo } || {};
          setUrlSearchParams(
            (pre) => {
              return {
                ...Object.fromEntries([...pre.entries()]),
                num: String(num || 18),
                page: String(page),
              };
            },
            { replace: true },
          );
          form.setFieldValue('pageInfo', { page, num });
          return { project_filter_info, key_word, and_or, page, num };
        },
        transform: (values: API.ResponsePageModel & { res?: API.postSearchProjectModel[] }) => {
          setDataSource(values?.res || []);
          setTotal(values?.index?.total);
          return {};
        },
        isNotToSetValues: true,
      },
    } as IAjaxJson),
    { isNotToInitial: true },
  );
  const { data } = useContext(HeaderContext);
  const { getInitialChosenItemList } = useContext(ViewEditContext);

  const isLoadedRef = useRef<boolean>(false);

  const [urlSearchParams] = useSearchParams();

  useEffect(() => {
    if (!data.view_show_id) {
      return;
    }
    getInitialChosenItemList(data.view_search || []);
    const { num, page } = Object.fromEntries([...urlSearchParams.entries()]);
    form.resetFields();
    form.setFieldsValue({ ...data, pageInfo: { page: Number(page || 1), num: Number(num || 18) } });
    if (!isLoadedRef.current) {
      reload();
      isLoadedRef.current = true;
    } else {
      reload({ pageInfo: { page: 1 } });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const onReset = () => {
    // console.log({ data });
    // const pageInfo = form.getFieldValue('pageInfo');
    form.resetFields();
    form.setFieldsValue(data);
  };

  const [isHideLeft, setIsHideLeft] = useState<boolean>(false);
  const [, setUrlSearchParams] = useSearchParams();
  const [type, setType] = useState<'card' | 'table'>('card');

  return (
    <Form className="h-full" form={form} initialValues={{ pageInfo: { page: 1, num: 18 } }}>
      <div
        className={classNames(
          'relative box-border flex h-full w-screen ',
          !isHideLeft ? 'pl-[480px]' : 'pl-0',
        )}
      >
        <div
          className={classNames(
            'absolute left-0 top-0  flex h-full  w-[480px]  flex-col  bg-[#F9F9FA] transition-all',
            isHideLeft ? '-translate-x-[480px]' : 'translate-x-0',
          )}
        >
          <div className="absolute -right-4 flex h-full items-center">
            <div
              onClick={() => {
                setIsHideLeft((pre) => !pre);
              }}
              className="flex h-10 w-4 cursor-pointer items-center rounded-r border border-l-0 border-solid border-[#D6DAE0] bg-white shadow-md"
            >
              <RightIcon
                className={classNames('transition-all', !isHideLeft ? 'rotate-180' : 'rotate-0')}
              ></RightIcon>
            </div>
          </div>
          <div className="m-4 flex-1 gap-4  overflow-hidden">
            <LeftForm
              form={form}
              onReset={onReset}
              onFinish={onFinish}
              loading={loading}
              onSearch={reload}
              spinning={spinning}
            ></LeftForm>
          </div>
        </div>
        <div className="flex h-full w-full flex-auto flex-col gap-y-6">
          <div className="flex flex-none justify-end px-6 pt-6">
            <Radio.Group
              value={type}
              onChange={({ target: { value } }) => {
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
          </div>
          <div className="flex-auto overflow-hidden px-6">
            <MainContent
              isHideLeft={isHideLeft}
              type={type}
              spinning={spinning}
              dataSource={dataSource}
            ></MainContent>
          </div>
          <div className="flex-none p-6 pt-0 text-center">
            <Form.Item
              name="pageInfo"
              getValueFromEvent={(...[page, num]) => {
                return { page, num };
              }}
              noStyle
              getValueProps={({ page, num }) => {
                return { current: page, pageSize: num };
              }}
            >
              <Pagination
                total={total}
                showSizeChanger
                showQuickJumper
                showTotal={(total) => `共${total}项`}
                onChange={(page, num) => {
                  reload();
                }}
                pageSizeOptions={[9, 18, 36, 72, 100]}
              ></Pagination>
            </Form.Item>
          </div>
        </div>
      </div>
    </Form>
  );
};

export default ProjectLibrary;
