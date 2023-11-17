import React, { Fragment, memo, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import classNames from 'classnames';
import { postApprovalData, postScheduleData, postContractData } from 'src/services/procureRec';
import useFormHooks from 'src/hooks/useForm';
import { Descriptions, Form, Select, Spin, Table } from 'antd';
import { ColumnType } from 'antd/es/table';
import dayjs from 'dayjs';
import { getTokenUrl } from '../common';
import contractData from './test.json';

const menuList = [
  { name: '项目立项', key: 'approval' },
  { name: '进度管理', key: 'schedule' },
  { name: '合同管理', key: 'contract' },
];

const BLANK_DATE = '0001-01-01T00:00:00Z';

const LeftMenu: React.FC<{ value?: string; onChange?: (v: string) => void }> = memo(
  ({ value, onChange }) => {
    console.log({ value });

    const [, setUrlSearchParams] = useSearchParams();
    return (
      <div className="px-2 py-4">
        {menuList.map((item) => (
          <div
            key={item.key}
            className={classNames(
              'cursor-pointer rounded px-4 py-3 text-sm text-black  transition-all hover:bg-[#007AEB] hover:text-white',
              { 'bg-[#007AEB] text-white': value === item.key },
            )}
            onClick={() => {
              onChange?.(item.key);
              setUrlSearchParams(
                (pre) => {
                  return {
                    ...Object.fromEntries([...pre.entries()]),
                    key: item.key,
                  };
                },
                { replace: true },
              );
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    );
  },
);

type IButton = {
  name: string;
  key: string;
  url: string;
};

const ButtonList = memo(({ list }: { list?: IButton[] }) => {
  if (!list?.length) return <></>;
  return (
    <div className="mt-6 flex items-center gap-x-2">
      <div className="text-[#666]">去OA查看更多：</div>
      <div className="flex gap-x-2">
        {list.map((item) => (
          <div
            key={item.key}
            className="inline cursor-pointer bg-[#E5F1FD] px-4 py-1 text-sm text-[#007AEB]"
            onClick={() => {
              if (item.url) window.open(getTokenUrl(item.url), '_target');
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
});
type IComplexItem = {
  title?: string;
  subTitle?: string;
  data?: Record<string, any>;
  btnList?: IButton[];
  type?: 'table' | 'description';
  columns?: (ColumnType<Record<string, any>> & { isTime?: boolean; isTenThousand?: boolean })[];
  dataSource?: Record<string, any>[];
  items?: {
    key: string;
    label: string;
    render?: (v?: any, data?: Record<string, any>) => React.ReactNode;
    isTime?: boolean;
    isTenThousand?: boolean;
  }[];
  RightContent?: React.ReactNode;
  rowKey?: string[];
};

const transData = ({
  data,
  key,
  value,
  isTime,
  isTenThousand,
  render,
}: Partial<{
  data: Record<string, any>;
  value: any;
  key: string;
  isTime: boolean;
  isTenThousand: boolean;
  render: (v?: any, data?: Record<string, any>) => React.ReactNode;
}>) => {
  return (
    render?.(value, data) ||
    (isTime &&
      data?.[key] &&
      (data?.[key] !== BLANK_DATE ? dayjs(data[key]).format('YYYY-MM-DD') : '-')) ||
    (isTenThousand &&
      ((data?.[key] && parseFloat(String(data[key] / 10000)).toFixed(2)) || '0.00')) ||
    data?.[key] ||
    '-'
  );
};

const ComplexItem = ({
  title,
  data,
  subTitle,
  type,
  columns,
  dataSource,
  btnList,
  items,
  RightContent,
  rowKey,
}: IComplexItem) => {
  return (
    <div>
      {title && (
        <div className="mb-5 flex items-center justify-between ">
          <div className="text-base font-bold">{title}</div>
          <div className="text-sm">{RightContent}</div>
        </div>
      )}
      {subTitle && <div className="mb-4 text-sm">{subTitle}</div>}
      {type === 'description' && (
        <Descriptions
          bordered
          // layout="vertical"
          column={{ xs: 1, sm: 1, md: 1, lg: 2, xl: 2, xxl: 2 }}
          contentStyle={{ width: '600px' }}
          labelStyle={{ width: '200px' }}
          items={
            items?.map(({ key, label, render, isTime, isTenThousand }) => {
              // console.log({ data, key });
              return {
                key,
                label,
                children: (
                  <>{transData({ data, key, render, isTime, isTenThousand, value: data?.[key] })}</>
                ),
              };
            }) || []
          }
        ></Descriptions>
      )}
      {type === 'table' && (
        <Table
          bordered
          rowKey={(item) => rowKey?.map((key) => String(item?.[key] || '')).join(',')}
          columns={
            columns?.map(({ render, isTime, isTenThousand, ...rest }) => ({
              ...rest,
              render: (...args) => {
                const [value, record] = args;
                if (render) {
                  return render?.(...args);
                }
                return transData({
                  data: record,
                  value,
                  key: rest.dataIndex as string,
                  isTime,
                  isTenThousand,
                });
              },
            })) || []
          }
          dataSource={dataSource || []}
          pagination={false}
        ></Table>
      )}
      <ButtonList list={btnList}></ButtonList>
    </div>
  );
};

const ComplexList = ({ list }: { list?: IComplexItem[] }) => {
  return (
    <Fragment>{list?.map((item, i) => <ComplexItem key={i} {...item}></ComplexItem>)}</Fragment>
  );
};

const RightContent = ({ url, data }) => {
  const [scheduleIndex, setScheduleIndex] = useState<number>(0);
  const [contractIndex, setContractIndex] = useState<number>(0);
  useEffect(() => {
    setScheduleIndex(0);
    setContractIndex(0);
  }, [url]);
  console.log(data);
  if (url === 'approval') {
    return (
      <div className="flex flex-col gap-y-12" key={url}>
        <ComplexList
          list={[
            {
              title: '生产任务下达',
              type: 'description',
              data: data?.['project_data'],
              items: [
                { key: 'boe_num', label: '单据编号' },
                { key: 'flow_status', label: '流程状态' },
                { key: 'is_push', label: '是否推送集团', render: (v) => (v ? '是' : '否') },
                { key: 'zprojectzc', label: '集团项目编码' },
                { key: 'project_status', label: '项目状态' },
                { key: 'project_type', label: '项目类型' },
                { key: 'operation_type_name', label: '业务类型' },
                { key: 'bus_scope', label: '业务板块' },
                { key: 'design_phase', label: '设计阶段' },
                { key: 'project_location', label: '所在区域' },
                { key: 'project_sname', label: '项目简称' },
                { key: 'plan_amount', label: '预估合同金额（万元）', isTenThousand: true },
                { key: 'project_level', label: '项目级别' },
                { key: 'main_dept', label: '主办部门' },
                { key: 'other_depts', label: '协办部门' },
                { key: 'pro_start_date', label: '项目开始时间', isTime: true },
                { key: 'pro_end_date', label: '项目结束时间', isTime: true },
                { key: 'entrust_mode', label: '委托方式' },
                { key: 'company_name', label: '委托人' },
                { key: 'creation_date', label: '创建时间', isTime: true },
              ],
              btnList: [
                {
                  name: '生产任务下达',
                  key: '1',
                  url: '  https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=771&logintoken=',
                },
              ],
            },
            {
              title: '项目人员任命',
              type: 'description',
              data: data?.['project_emp'],
              items: [
                { key: 'manager_name', label: '项目主管总经理' },
                { key: 'leader_name', label: '项目负责人' },
                { key: 'deputy_leader_name', label: '项目副负责人' },
                { key: 'enginer_name', label: '项目主管总工' },
                { key: 'director_name', label: '项目主管主任工' },
                { key: 'thr_approver_name', label: '三审人员' },
                { key: 'sec_approver_name', label: '二审人员' },
                { key: 'sub_manager_name', label: '分项负责人' },
                { key: 'main_emp_name', label: '主办部门项目参与人员' },
                { key: 'other_emp_name', label: '协办部门项目参与人员' },
              ],
              btnList: [
                {
                  name: '项目人员任命',
                  key: '1',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=988&logintoken=',
                },
              ],
            },
          ]}
        ></ComplexList>
      </div>
    );
  }
  if (url === 'schedule') {
    return (
      <div className="flex flex-col gap-y-12" key={url}>
        <ComplexList
          list={[
            {
              title: '进度计划执行情况',
              type: 'table',
              dataSource: data?.['project_schedule_plan'],
              rowKey: ['ProSchedulePlanID'],
              columns: [
                { dataIndex: 'ProSchedulePlanID', title: '序号', render: (_v, _r, i) => i + 1 },
                { dataIndex: 'ProjectStage', title: '项目阶段' },
                { dataIndex: 'ProjectNode', title: '项目节点' },
                { dataIndex: 'EstiFinishTime', title: '预计完成时间', isTime: true },
                {
                  dataIndex: 'IsFinish',
                  title: '是否已完成',
                  render: (_v, data) =>
                    data?.['ProjectEndDate'] && data.ProjectEndDate !== BLANK_DATE ? '是' : '否',
                },
                { dataIndex: 'ProjectEndDate', title: '实际完成时间', isTime: true },
                { dataIndex: 'ProjectStatus', title: '状态' },
              ],
              btnList: [
                {
                  name: '项目进度计划上报',
                  key: '1',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=1119&logintoken=',
                },
                {
                  name: '项目进度变更',
                  key: '2',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=915&logintoken=',
                },
              ],
            },
            {
              title: '项目计划进度月报',
              type: 'table',
              btnList: [
                {
                  name: '项目执行进度月报',
                  key: '1',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=1149&logintoken=',
                },
              ],

              rowKey: ['ProScheduleID'],
              dataSource: data?.['project_schedule_detail']?.[scheduleIndex]?.projectScheduleDetail,
              columns: [
                { dataIndex: 'ProScheduleID', title: '序号', render: (_v, _r, i) => i + 1 },
                { dataIndex: 'FlowStatus', title: '流程状态' },
                { dataIndex: 'BoeNum', title: '单据编号' },
                { dataIndex: 'ProjectCharge', title: '项目负责人' },
                { dataIndex: 'CreateYear', title: '年份' },
                { dataIndex: 'CreateMonth', title: '月份' },
                { dataIndex: 'ProjectStatus', title: '项目状态' },
              ],
              RightContent: (
                <div className="flex items-center gap-x-2">
                  <div>年份</div>
                  <Select
                    style={{ width: '200px' }}
                    onChange={(index) => {
                      setScheduleIndex(index);
                    }}
                    options={
                      data?.['project_schedule_detail']?.map(
                        (item: { year: string }, index: number) => ({
                          value: index,
                          label: `${item.year}年`,
                        }),
                      ) || [{ value: 0, label: '-' }]
                    }
                    value={scheduleIndex}
                  ></Select>
                </div>
              ),
            },
          ]}
        ></ComplexList>
      </div>
    );
  }
  if (url === 'contract')
    return (
      <div className="flex flex-col gap-y-12" key={url}>
        <ComplexList
          list={[
            {
              title: '项目合同履约情况统计',
              type: 'table',
              rowKey: ['cONTRACTAMOUNTY', 'cONTRACTSUREAMOUNT'],
              columns: [
                {
                  dataIndex: 'total_contract_amount',
                  title: '合同总额（万元）',
                  isTenThousand: true,
                },
                {
                  dataIndex: 'confirmable_income',
                  title: '可确认收入（万元）',
                  isTenThousand: true,
                },
                // { dataIndex: 'cONTRACTSUREAMOUNT', title: '累计已确认收入（万元）',isTenThousand:true },
                // { dataIndex: 'sURPLUSAMOUNTY', title: '剩余未确认收入（万元）',isTenThousand:true },
                {
                  dataIndex: 'accumulated_invoicing',
                  title: '累计开票（万元）',
                  isTenThousand: true,
                },
                {
                  dataIndex: 'accumulated_payment_received',
                  title: '累计到款（万元）',
                  isTenThousand: true,
                },
                // { dataIndex: 'iNITCCAMOUNT', title: '应收账款（万元）',isTenThousand:true },
              ],
              dataSource: [data],
            },
            {
              title: '项目合同列表',
              type: 'table',
              rowKey: ['cONTRACTCODE', 'cONTRACTTYPE'],
              columns: [
                { dataIndex: 'index', title: '序号', render: (_v, _r, i) => i + 1 },
                { dataIndex: 'cONTRACTTYPE', title: '合同类型' },
                { dataIndex: 'cONTRACTCODE', title: '合同编号' },
                { dataIndex: 'cONTRACTNAME', title: '合同名称' },
                { dataIndex: 'cONTRACTSTATUS', title: '合同状态' },
              ],
              dataSource: data?.project_contract_data_group?.map((item) => item.cm_contract) || [],
            },
            {
              title: '合同详情及履约情况',
              subTitle: '合同信息',
              type: 'description',
              items: [
                {
                  key: 'conMainCode1',
                  label: '是否推送集团',
                  render: (_v, data) => {
                    return !!data?.conMainCode?.length ? '是' : '否';
                  },
                },
                { key: 'fLOWSTATUS', label: '流程状态' },
                { key: 'bOENUM', label: '单据编号' },
                { key: 'cREATEYEAR', label: '年份' },
                { key: 'cONTRACTTYPE', label: '合同类型' },
                { key: 'cONTRACTCODE', label: '合同编号' },
                { key: 'cONTRACTNAME', label: '合同名称' },
                { key: 'cONTRACTAMOUNTY', label: '合同总金额（万元）', isTenThousand: true },
                { key: 'nOTAXAMOUNT', label: '不含税合同金额（万元）', isTenThousand: true },
                { key: 'pARTYAAMOUNTY', label: '甲方支付费（万元）', isTenThousand: true },
                { key: 'cUSTOMERNAME', label: '委托单位' },
                { key: 'cONFIRMINCOMEY', label: '合同可确认总收入（万元）', isTenThousand: true },
                { key: 'bUSINESSTYPE', label: '业务类型' },
                { key: 'eNGINEERTYPE', label: '工程类型' },
                { key: 'pROVINCE', label: '工程所在省份' },
                { key: 'mAINDEPT', label: '主办部门' },
                { key: 'cONSTARTDATE', label: '合同开始日期', isTime: true },
                { key: 'cONENDDATE', label: '合同完工日期', isTime: true },
                { key: 'yNBUDGET', label: '是否预算', render: (v) => (!v ? '否' : v) },
                { key: 'cONTRACTLANG', label: '合同语言' },
                { key: 'yNGROUPUNIT', label: '是否集团内部单位' },
                { key: 'cONTRACTSTATUS', label: '合同状态' },
                {
                  key: 'yNSEAL',
                  label: '是否盖章',
                  render: (_v, data) =>
                    data?.['sEALDATE'] && data.sEALDATE !== BLANK_DATE ? '是' : '否',
                },
                { key: 'sEALDATE', label: '盖章日期', isTime: true },
                {
                  key: 'yNARCH',
                  label: '是否归档',
                  render: (_v, data) =>
                    data?.['aRCHDATE'] && data.aRCHDATE !== BLANK_DATE ? '是' : '否',
                },
                { key: 'aRCHDATE', label: '归档日期', isTime: true },
                { key: 'conMainTypeCode', label: '集团合同类型编号' },
                { key: 'conMainCode', label: '集团合同编码' },
              ],
              data: data?.project_contract_data_group?.[contractIndex]?.cm_contract || {},
              RightContent: (
                <div className="flex items-center gap-x-2">
                  <div>合同编号</div>
                  <Select
                    style={{ width: '200px' }}
                    onChange={(index) => {
                      setContractIndex(index);
                      console.log({ data, contractIndex });
                    }}
                    options={
                      data?.project_contract_data_group?.map?.(
                        (item: { contract_code: string }, index: number) => ({
                          value: index,
                          label: `${item.contract_code || '-'}`,
                        }),
                      ) || [{ value: 0, label: '-' }]
                    }
                    value={contractIndex}
                  ></Select>
                </div>
              ),
            },
            {
              subTitle: '合同履约',
              type: 'description',
              items: [
                { key: 'cONFIRMINCOMEY', label: '可确认收入（万元）', isTenThousand: true },
                { key: 'cONTRACTSUREAMOUNT', label: '累计已确认收入（万元）', isTenThousand: true },
                { key: 'sURPLUSAMOUNTY', label: '剩余未确认收入（万元）', isTenThousand: true },
                { key: 'hADINVOICEAMOUNT', label: '累计开票（万元）', isTenThousand: true },
                { key: 'hADARRIVALAMOUNT', label: '累计到款（万元）', isTenThousand: true },
                { key: 'iNITCCAMOUNT', label: '应收账款（万元）', isTenThousand: true },
              ],
              data: data?.project_contract_data_group?.[contractIndex]?.cm_contract || {},
              btnList: [
                {
                  name: '合同信息',
                  key: '1',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=756&logintoken=',
                },
                {
                  name: '合同信息变更',
                  key: '2',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=1104&logintoken=',
                },
                {
                  name: '收入成本确认',
                  key: '3',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=1027&logintoken=',
                },
                {
                  name: '合同开票',
                  key: '4',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=842&logintoken=',
                },
                {
                  name: '合同到款',
                  key: '5',
                  url: 'https://oa.hpdi.com.cn/teamsmenusnt.html?platform=pc&menuId=845&logintoken=',
                },
              ],
            },
          ]}
        ></ComplexList>
      </div>
    );

  return <></>;
};

const ProjectManagementProcess = () => {
  const [data, setData] = useState({});

  const [urlSearchParams] = useSearchParams();
  const { form, reload, spinning } = useFormHooks(
    {
      get: {
        ajax: (params) => {
          // console.log({ project_code });
          console.log(params.url);
          return {
            approval: {
              ajax: postApprovalData,
            },
            schedule: {
              ajax: postScheduleData,
            },
            contract: {
              ajax: postContractData,
            },
          }[params.url].ajax({ project_code: urlSearchParams.get('project_code') });
        },
        convertValue: (params) => {
          return !params?.url
            ? { ...params, url: urlSearchParams.get('key') || 'approval' }
            : params;
        },
        transform: (values, { params }) => {
          setData(values || {});
          console.log({ contractData });
          // if (params.url === 'contract') setData(contractData.data);
          return {};
        },
        isNotToSetValues: true,
      },
    },
    // { isNotToInitial: true },
  );
  const url = Form.useWatch('url', form);
  // const [project_code] = useState<string>(urlSearchParams.get('project_code'));
  return (
    <div className="flex h-full flex-row">
      <div className="h-full w-[224px] flex-none overflow-y-auto overflow-x-hidden bg-[#F9F9FA]">
        <Form
          form={form}
          initialValues={{ url: urlSearchParams.get('key') || 'approval' }}
          onValuesChange={(_, values) => {
            reload(values);
          }}
        >
          <Form.Item name="url" noStyle>
            <LeftMenu></LeftMenu>
          </Form.Item>
        </Form>
      </div>
      <div className="h-full flex-auto  ">
        <div className="box-border h-full overflow-y-auto overflow-x-hidden p-6">
          <Spin spinning={spinning}>
            <RightContent url={url} data={data}></RightContent>
          </Spin>
        </div>
      </div>
    </div>
  );
};

export default ProjectManagementProcess;
