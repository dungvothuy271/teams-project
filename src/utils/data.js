// 表格列
export const getColumns = (isWeek) =>
  [
    {
      title: '',
      key: 'checkbox',
      type: 'checkbox',
      maxWidth: 80,
      minWidth: 80,
      align: 'center',
      defaultValue: true,
    },
    isWeek
      ? {
          title: '成果&计划',
          dataIndex: 'log_category',
          key: 'log_category',
          type: 'select',
          disabled: false,
          options: [
            {
              value: '成果',
              label: '成果',
            },
            {
              value: '计划',
              label: '计划',
            },
          ],
        }
      : false,
    {
      title: '项目名称',
      dataIndex: 'projectname',
      key: 'projectname',
      type: 'select',
      disabled: false,
      options: [],
    },
    isWeek
      ? {
          title: '模块',
          dataIndex: 'module',
          key: 'module',
          type: 'select',
          disabled: false,
          options: [],
        }
      : false,
    {
      title: '项目阶段',
      dataIndex: 'node_phase',
      key: 'node_phase',
      type: 'select',
      disabled: false,
      options: [],
    },
    {
      title: '项目专业',
      dataIndex: 'node_category',
      key: 'node_category',
      type: 'select',
      disabled: false,
      options: [],
    },
    {
      title: '角色',
      dataIndex: 'projectrole',
      key: 'projectrole',
      type: 'select',
      disabled: false,
      options: [],
    },
    {
      title: '内容',
      dataIndex: 'title',
      key: 'title',
      type: 'select',
      disabled: false,
      options: [],
    },
    {
      title: '工时（小时）',
      dataIndex: 'innernumber',
      key: 'innernumber',
      type: 'number',
      disabled: false,
      options: null,
    },
    {
      title: '与任务书一致',
      dataIndex: 'if_same',
      minWidth: 140,
      key: 'if_same',
      type: 'checkbox',
      disabled: false,
      options: [
        {
          value: '0',
          label: '不一致',
        },
        {
          value: '1',
          label: '一致',
        },
      ],
    },
    isWeek
      ? {
          title: '差旅时间（天）',
          dataIndex: 'outernumber',
          key: 'outernumber',
          type: 'number',
          disabled: false,
          options: null,
        }
      : false,
    isWeek
      ? {
          title: '差旅城市',
          dataIndex: 'location',
          key: 'location',
          type: 'text',
          disabled: false,
          options: null,
        }
      : false,
    isWeek
      ? {
          title: '填报日期',
          minWidth: 120,
          dataIndex: 'create_at',
          key: 'create_at',
          type: 'text',
          disabled: true,
          options: null,
        }
      : false,
  ].filter(Boolean);

export const getWeekColumns = () => {
  return getColumns(true);
};
export const getDayColumns = () => {
  return getColumns(false);
};
export const logCategoryOptions = [
  {
    value: '成果',
    label: '成果',
  },
  {
    value: '计划',
    label: '计划',
  },
];
export const DayEnum = {
  yesterday: 0,
  today: 1,
};
export const WeekEnum = {
  last: 0,
  current: 1,
};

export const getDefaultRowData = () => {
  return {
    log_category: '计划',
    projectname: '',
    module: '',
    node_phase: '',
    node_category: '',
    projectrole: '',
  };
};
