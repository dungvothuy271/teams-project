import {
  FormInstance,
  FormListFieldData,
  Form,
  Row,
  Col,
  Space,
  Button,
  Table,
  Select,
  App,
} from 'antd';
import React, { memo, MutableRefObject, useState } from 'react';
import { BlankFormItem } from 'src/components/common/BlankFormItem';
import UserSelect from 'src/components/common/UserSelect';
import FormModal, { FormModalInstance } from 'src/components/form/FormModal';
import { getUUID } from 'src/utils/common';
import { OTHER_USER_COMMON_KEY, type PROJECT_COMMON_LIST_KEY_TYPE } from '../common/const';
import { unionBy } from 'lodash';

function OtherUserTableWrapper<T extends object>({
  modalRef,
  tableColumns,
  outFormInstance,
  listJson,
  userListRef,
  changeUserListRefByOptions,
}: {
  modalRef: MutableRefObject<FormModalInstance>;
  outFormInstance: FormInstance<API.postProjectInfoCreateParams>;
  tableColumns: API.getProjectInfoListModel['other_user_table']['columns'];
  listJson: Partial<Record<PROJECT_COMMON_LIST_KEY_TYPE, { id?: number; name?: string }[]>>;
  userListRef?: MutableRefObject<{ avatar: string; user_id: number; user_name: string }[]>;
  changeUserListRefByOptions: (list?: API.getUserListModel[]) => void;
}) {
  const [selectedRowKeys, setSelectedRowKeys] = useState<FormListFieldData['name'][]>([]);

  const other_user_table = Form.useWatch('other_user_table', modalRef.current?.formRef) as Partial<{
    [key: string]: number[] | string | string[];
  }>[];

  const { modal } = App.useApp();
  // console.log({ userList });
  return (
    <FormModal<T>
      ref={modalRef}
      modalProps={{
        width: '80%',
        destroyOnClose: false,
        centered: true,
        onCancel: () =>
          new Promise(async (resolve, reject) => {
            modal.confirm({
              title: '关闭后所有数据将重置，是否确认关闭？',
              centered: true,
              onOk: () => {
                resolve({});
                modalRef.current.hide();
              },
            });
          }),
      }}
      formProps={{
        onValuesChange: () => {
          modalRef.current.formRef.setFields([{ name: 'other_user_table', errors: [] }]);
        },
        validateTrigger: false,
      }}
      hooks={{
        json: {
          add: {
            isNotShowMessage: true,
            ajax: async ({ other_user_table }) => {
              outFormInstance.setFieldValue('other_user_table', other_user_table);
              return { other_user_table };
            },
            cbk: () => {
              modalRef.current.hide();
            },
          },
        },
      }}
    >
      <Form.List
        name="other_user_table"
        rules={[
          {
            validator: async (_, value: API.postProjectInfoCreateParams['other_user_table']) => {
              // if (!value?.length) {
              //   throw new Error('请填写其他人员');
              // }
              if (unionBy(value, 'phase').length !== value?.length)
                throw new Error('每个阶段只能选一次');
              value.forEach((item) => {
                const { phase, major, uuid: _uuid, ...rest } = item;
                if (!phase) throw new Error('请选择设计阶段');
                if (!major?.length) throw new Error('请选择专业');
                const list = Object.values(rest || {}).reduce((pre, item = []) => {
                  return [...pre, ...item];
                }, []);
                if (!list.length) throw new Error('每个阶段请至少选择一个参与人员');
              });
            },
          },
        ]}
      >
        {(fields, { add, remove }, { errors }) => (
          <Row gutter={[16, 16]}>
            <Col span={24} style={{ textAlign: 'right' }}>
              <Space>
                <Button
                  type="primary"
                  onClick={() => {
                    add({ uuid: getUUID() });
                  }}
                >
                  新增
                </Button>
                <Button
                  type="primary"
                  ghost
                  disabled={!selectedRowKeys?.length}
                  onClick={() => {
                    selectedRowKeys.forEach((key) => {
                      add({ ...other_user_table[key], uuid: getUUID() });
                    });
                  }}
                >
                  复制
                </Button>
                <Button
                  type="primary"
                  ghost
                  danger
                  disabled={!selectedRowKeys?.length}
                  onClick={() => {
                    remove(selectedRowKeys);
                    setSelectedRowKeys([]);
                  }}
                >
                  删除
                </Button>
              </Space>
            </Col>
            <Col span={24}>
              <Table<FormListFieldData>
                scroll={{ y: 600 }}
                bordered
                dataSource={fields}
                rowKey={'name'}
                pagination={false}
                rowSelection={{
                  selectedRowKeys,
                  onChange: (e: number[]) => {
                    setSelectedRowKeys(e);
                  },
                }}
                footer={() => (
                  <Form.Item style={{ marginBottom: 0 }}>
                    <Form.ErrorList errors={errors}></Form.ErrorList>
                  </Form.Item>
                )}
                columns={tableColumns.map(({ dataIndex, key, title, hide, type }, i) => ({
                  dataIndex,
                  key,
                  width: '300px',
                  title,
                  render: (_, record) => {
                    if (!OTHER_USER_COMMON_KEY.includes(key)) {
                      return (
                        <Form.Item
                          wrapperCol={{ span: 24 }}
                          name={[record.name, key]}
                          style={{ marginBottom: 0 }}
                        >
                          <UserSelect
                            initialOptions={userListRef.current}
                            onOptionsChange={changeUserListRefByOptions}
                            props={{ placeholder: `请选择${title}` }}
                          ></UserSelect>
                        </Form.Item>
                      );
                    }
                    const mode = type === 'muti-select' ? 'multiple' : void 0;
                    return (
                      <>
                        <Form.Item
                          wrapperCol={{ span: 24 }}
                          name={[record.name, key]}
                          style={{ marginBottom: 0 }}
                          // rules={[{ required: true, message: `请选择${title}` }]}
                        >
                          <Select
                            style={{ ...(hide ? { width: 0 } : { width: '100%' }) }}
                            {...{ ...{ mode } }}
                            options={listJson[key] || []}
                            fieldNames={{ label: 'name', value: 'name' }}
                            showSearch
                            allowClear
                            placeholder={`请选择${title}`}
                          ></Select>
                        </Form.Item>
                        {i === tableColumns?.length - 1 && (
                          <BlankFormItem item={{ name: [record.name, 'uuid'] }}></BlankFormItem>
                        )}
                      </>
                    );
                  },
                }))}
              ></Table>
            </Col>
          </Row>
        )}
      </Form.List>
    </FormModal>
  );
}

const OtherUserTable = memo(OtherUserTableWrapper) as typeof OtherUserTableWrapper;
export default OtherUserTable;
