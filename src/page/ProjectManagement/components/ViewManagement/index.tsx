import {
  Button,
  DatePicker,
  Form,
  FormListOperation,
  Input,
  Modal,
  Popconfirm,
  Select,
} from 'antd';
import React, { useState, useImperativeHandle, useRef, useEffect, useContext, memo } from 'react';
import { PlusIcon, EditIcon, DeleteIcon, CloseIcon } from 'src/components/common/Icons';
import FormModal, { FormModalInstance } from 'src/components/form/FormModal';
import { HeaderContext, ViewEditContext } from '../../context';
import { useCommonAjaxJson } from '../../common';
import dayjs from 'dayjs';

export const ViewSelectItem = memo(
  ({
    name,
    initialChosenItem,
    listKey,
  }: {
    listKey?: string;
    name: number;
    initialChosenItem?: API.GetFilterListModel;
  }) => {
    const { filterList, initialChosenItemList } = useContext(ViewEditContext);
    const [chosenItem, setChosenItem] = useState<API.GetFilterListModel>(
      initialChosenItemList[name] || initialChosenItem || null,
    );

    useEffect(() => {
      console.log('我刚出生啊，世界真可怕');
    }, []);
    console.log('ViewSelectItem', name);
    return (
      <>
        <div className="flex-auto">
          <Form.Item name={[name, 'filter_key']} noStyle>
            <Select
              className="w-full"
              placeholder="请选择"
              options={filterList || []}
              fieldNames={{ label: 'filter_name', value: 'filter_key' }}
              showSearch
              optionFilterProp="filter_name"
              onChange={(_value, option: API.GetFilterListModel) => {
                setChosenItem(option);
              }}
            ></Select>
          </Form.Item>
        </div>
        <div className="flex-auto">
          <Form.Item name={[name, 'filter_type']} noStyle>
            <Select
              className="w-full"
              placeholder="请选择"
              options={chosenItem?.filter_type_value || []}
              fieldNames={{ label: 'name', value: 'key' }}
            ></Select>
          </Form.Item>
          <Form.Item noStyle name={[name, 'is_array']}>
            <div></div>
          </Form.Item>
        </div>
        <div className="flex-auto">
          <Form.Item noStyle dependencies={['view_search', name, 'is_array']}>
            {({ getFieldValue }) => {
              const is_array = getFieldValue(['view_search', name, 'is_array']);
              console.log({ is_array, chosenItem });
              const itemProps = is_array
                ? {
                    getValueFromEvent: (v?: string | string[]) =>
                      !v ? [] : Array.isArray(v) ? v.join(',') : v,
                    getValueProps: (v?: string | string[]) =>
                      !v ? v : Array.isArray(v) ? v : v.split(','),
                  }
                : {};

              const { filter_value, filter_type } = chosenItem || {};
              const isNumber = ['int', 'float'].includes(filter_type);
              if (filter_value?.length) {
                return (
                  <Form.Item name={[name, 'filter_value']} key={`select-${name}-`} noStyle>
                    <Select
                      placeholder="请选择"
                      className="w-full"
                      fieldNames={{
                        label: 'filter_value_name',
                        value: 'filter_value_key',
                      }}
                      mode={is_array ? 'multiple' : undefined}
                    ></Select>
                  </Form.Item>
                );
              }
              if (filter_type === 'time') {
                return (
                  <Form.Item
                    name={[name, 'filter_value']}
                    noStyle
                    {...{
                      getValueProps: (value?: string) => {
                        return { value: value ? dayjs(value) : undefined };
                      },
                      getValueFromEvent: (value) => {
                        return dayjs(value).format('YYYY-MM-DD HH:mm:ss');
                      },
                    }}
                  >
                    <DatePicker className="w-full" format={'YYYY-MM-DD HH:mm:ss'}></DatePicker>
                  </Form.Item>
                );
              }
              return (
                <Form.Item
                  name={[name, 'filter_value']}
                  {...(is_array
                    ? {
                        getValueProps: (val?: string | string[]) => {
                          // console.log({ getValueProps: val });
                          return { value: Array.isArray(val) ? val?.join(',') : val || '' };
                        },
                        getValueFromEvent: ({ target: { value: val } }) => {
                          // return ;
                          // console.log({ getValueFromEvent: val });
                          return (val ? val?.split(',') || [] : []).map((item: string) =>
                            isNumber ? Number(item) : item,
                          );
                        },
                      }
                    : {})}
                  noStyle
                >
                  <Input placeholder="请输入"></Input>
                </Form.Item>
              );
            }}
          </Form.Item>
        </div>
      </>
    );
  },
);

export const ViewSelectShowEditList = memo(
  ({
    footer,
    submitButton,
    listKey,
  }: {
    footer?: (add: FormListOperation['add']) => React.ReactNode;
    submitButton?: React.ReactNode;
    listKey?: string;
  }) => {
    const { initialChosenItemList } = useContext(ViewEditContext);
    return (
      <>
        <div className="flex w-full flex-none items-center justify-between">
          <div>设置筛选条件</div>
          <div className="flex flex-row gap-x-6">
            <div>
              符合以下
              <Form.Item name="and_or" noStyle>
                <Select
                  className="w-26 mx-2 min-w-[104px]"
                  options={[
                    {
                      label: '全部',
                      value: true,
                    },
                    {
                      label: '任何一个',
                      value: false,
                    },
                  ]}
                ></Select>
              </Form.Item>
              条件
            </div>
            {submitButton}
          </div>
        </div>
        <Form.List name="view_search">
          {(fields, { add, remove }) => {
            return (
              <>
                <div className="flex-1 overflow-auto">
                  <div className=" flex flex-col gap-3">
                    {fields.map((item) => (
                      <div
                        key={item.name}
                        className="flex flex-row items-center justify-between gap-2"
                      >
                        <ViewSelectItem
                          name={item.name}
                          listKey={listKey}
                          initialChosenItem={initialChosenItemList[item.name]}
                        ></ViewSelectItem>
                        <div
                          className="h-4 flex-none cursor-pointer pl-2 leading-4"
                          onClick={() => {
                            remove(item.name);
                          }}
                        >
                          <CloseIcon className="text-base"></CloseIcon>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {footer?.(add) || (
                  <div className="flex">
                    <div
                      className="mt-2 flex cursor-pointer flex-row items-center gap-x-2 py-[6px] text-[#007AEB]"
                      onClick={() => {
                        add({});
                      }}
                    >
                      <PlusIcon className="text-base"></PlusIcon>
                      <div className="text-sm">添加条件</div>
                    </div>
                  </div>
                )}
              </>
            );
          }}
        </Form.List>
      </>
    );
  },
);

const ViewEditModal = ({
  FormModalRef,
}: {
  FormModalRef: React.MutableRefObject<FormModalInstance>;
}) => {
  const [ajaxJson] = useCommonAjaxJson((type) => {
    if (type !== 'delete') FormModalRef.current?.hide();
    else {
    }
  });
  return (
    <FormModal
      hooks={{
        json: ajaxJson,
      }}
      ref={FormModalRef}
      formProps={{ layout: 'vertical', wrapperCol: { span: 24 }, labelCol: { span: 24 } }}
      modalProps={{
        width: '640px',
        centered: true,
        styles: { body: { padding: '16px 0' } },
      }}
    >
      <div style={{ maxHeight: 'calc(100vh - 300px)' }} className=" flex  flex-col overflow-hidden">
        <Form.Item name="view_name" label="视图名称">
          <Input placeholder="请输入" maxLength={30} showCount className=" w-full"></Input>
        </Form.Item>
        <div className="flex flex-auto flex-col gap-3 overflow-hidden">
          <ViewSelectShowEditList listKey=""></ViewSelectShowEditList>
        </div>
      </div>
    </FormModal>
  );
};

const EditDeleteButton = ({
  FormModalRef,
  item,
}: {
  FormModalRef: React.MutableRefObject<FormModalInstance>;
  item: API.GetViewListModel;
}) => {
  const { getInitialChosenItemList } = useContext(ViewEditContext);
  return (
    <>
      <div
        onClick={() => {
          getInitialChosenItemList(item.view_search);
          FormModalRef.current?.show(item, { title: '编辑视图', type: 'update' });
        }}
      >
        <EditIcon className="rounded text-[28px] hover:bg-[#E5E5E5]"></EditIcon>
      </div>
      <Popconfirm
        title="删除"
        description="是否确认删除该视图"
        onConfirm={async () => {
          await FormModalRef.current.onFinish(item, 'delete');
        }}
      >
        <div>
          <DeleteIcon className="rounded text-[28px] hover:bg-[#E5E5E5] "></DeleteIcon>
        </div>
      </Popconfirm>
    </>
  );
};

const AddButton = ({
  FormModalRef,
}: {
  FormModalRef: React.MutableRefObject<FormModalInstance>;
}) => {
  const { getInitialChosenItemList } = useContext(ViewEditContext);
  return (
    <Button
      type="primary"
      ghost
      icon={<PlusIcon />}
      onClick={() => {
        getInitialChosenItemList([{}]);
        FormModalRef.current?.show(
          { and_or: true, view_search: [{}] },
          { title: '添加视图', type: 'add' },
        );
      }}
    >
      添加自定义
    </Button>
  );
};

export const ViewShowListModal = React.forwardRef<{}, {}>((props, ref) => {
  const [open, setOpen] = useState<boolean>(false);

  const { list: viewList } = useContext(HeaderContext);
  const FormModalRef = useRef<FormModalInstance>(null);
  useImperativeHandle(ref, () => {
    return {
      show: () => {
        setOpen(true);
      },
      hide: () => {
        setOpen(false);
      },
    };
  });

  return (
    <>
      <Modal
        open={open}
        zIndex={11}
        title="管理视图"
        width={'640px'}
        centered
        styles={{
          body: { padding: 0, maxHeight: 'calc(100vh - 300px)', overflow: 'auto' },
        }}
        onCancel={() => {
          setOpen(false);
        }}
        onOk={() => {
          setOpen(false);
        }}
        footer={(originNode) => {
          return (
            <div className="flex justify-between">
              <AddButton FormModalRef={FormModalRef}></AddButton>
              <div>{originNode}</div>
            </div>
          );
        }}
      >
        {viewList.map(({ name, list, view_type }, i) => (
          <div key={i} className="mt-4">
            <div className="mb-1 py-[6px] text-sm text-[#7F7F7F]">{name}</div>
            <div className="flex flex-col gap-y-1">
              {list?.map((item, j) => (
                <div
                  key={`${j}-${item.view_dept_id}-${item.view_id}`}
                  className="flex cursor-pointer items-center justify-between bg-[#F9F9FA] px-8 py-[10px] text-black hover:text-[#3395EF]"
                >
                  <div className="flex-auto text-sm ">{item.view_name}</div>
                  <div className="flex w-[72px] flex-none gap-x-4">
                    {view_type !== 1 && (
                      <EditDeleteButton FormModalRef={FormModalRef} item={item}></EditDeleteButton>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Modal>
      <ViewEditModal FormModalRef={FormModalRef}></ViewEditModal>
    </>
  );
});
