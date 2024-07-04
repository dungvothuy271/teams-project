import React from 'react';
import { useParams } from 'react-router-dom';
import { useReactive, useRequest } from 'ahooks';
import { getTodoList, getToDoListNum, getTypeList, getStatusList } from 'src/API/todoList';
import { Button, Flex, Form, Input, Pagination, Select, Table, Tabs } from 'antd';
import { merge } from 'lodash';

function BidTodoList() {
  const params = useParams();
  const [form] = Form.useForm<Parameters<typeof getTodoList>[number]>();
  const pageState = useReactive({ page: 1, num: 10, total: 0 });
  const { data: typeData, run: typeRun } = useRequest(
    () => getTypeList(params.name, form.getFieldValue('is_completed')),
    {
      refreshDeps: [params.name],
    },
  );
  const { data: numData } = useRequest(() => getToDoListNum(params.name), {
    refreshDeps: [params.name],
  });
  const { data: statusData } = useRequest(() => getStatusList(params.name), {
    refreshDeps: [params.name],
  });
  const { run, loading, data } = useRequest(
    (toParams) =>
      getTodoList({
        name: params.name,
        page: pageState.page,
        num: pageState.num,
        ...form.getFieldsValue(),
        ...toParams,
      }),
    {
      refreshDeps: [params.name],
      onFinally: (...[, res]) => {
        if (res?.data?.index) merge(pageState, res?.data?.index);
      },
    },
  );

  const onFinish = (values: Parameters<typeof getTodoList>[number]) => {
    run({ ...values, page: 1 });
  };

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="flex-none">
        <Form form={form} onFinish={onFinish} initialValues={{ is_completed: '1' }}>
          <Form.Item name="is_completed" noStyle valuePropName="activeKey">
            <Tabs
              items={[
                {
                  key: '1',
                  label: `待办${numData?.data?.todo_num ? `(${numData?.data?.todo_num})` : ''}`,
                },
                {
                  key: '2',
                  label: '已办',
                },
              ]}
              onChange={() => {
                form.resetFields(['type', 'status', 'key']);
                typeRun();
                run({ page: 1 });
              }}
            ></Tabs>
          </Form.Item>
          <Flex wrap>
            <Form.Item label="类型" name="type">
              <Select
                options={typeData?.data?.map((item) => ({ label: item, value: item })) || []}
                placeholder="搜索类型"
              ></Select>
            </Form.Item>
            <Form.Item label="状态" name="status">
              <Select
                options={statusData?.data?.map((item) => ({ label: item, value: item })) || []}
                placeholder="搜索状态"
              ></Select>
            </Form.Item>
            <Form.Item label="搜索" name="key">
              <Input placeholder="搜索待办名称"></Input>
            </Form.Item>
            <Form.Item>
              <Button htmlType="submit" loading={loading}>
                查询
              </Button>
            </Form.Item>
          </Flex>
        </Form>
      </div>
      <div className="flex-auto">
        <Table dataSource={data?.data?.res || []} loading={loading} pagination={false}></Table>
      </div>
      <div className="flex-none">
        <Pagination
          pageSize={pageState.num}
          current={pageState.page}
          total={pageState.total}
          onChange={(page, num) => {
            run({ page, num });
          }}
          showSizeChanger
          showQuickJumper
          showTotal={(total) => `共${total}项`}
        ></Pagination>
      </div>
    </div>
  );
}

export default BidTodoList;
