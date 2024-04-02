import { postWorkTimeList } from '../API/api';
export const filePath = 'https://public.osisbim.com/';

// let saveColumnsData = null

// 表格列
export const getColumns = (isWeek, weekDefaultOption) =>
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
          dataLinkage: true,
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
      dataIndex: 'taskid',
      key: 'taskid',
      type: 'select',
      disabled: false,
      options: async (val) => {
        if (val) {
          const params = val ? { key: val } : { key: '' };
          const res = await postWorkTimeList(params);
          const data = res.data;
          const options = [];
          data.map((item) => {
            if (item.name) {
              options.push({
                label: item.name,
                value: item.project_taskid,
                avatar: item.project_type_avatar ? filePath + item.project_type_avatar : null,
                tag: item.current_user_role_name
                  ? [{ text: item.current_user_role_name, color: item.color }]
                  : null,
              });
            }
          });
          console.log('defaultOptiondefaultOptiondefaultOption', options, weekDefaultOption, val);
          return options;
        } else {
          return weekDefaultOption;
        }
      },
    },
    isWeek
      ? {
          title: '模块',
          dataIndex: 'module',
          key: 'module',
          type: 'select',
          dataLinkage: true,
          disabled: false,
          options: [],
        }
      : false,
    {
      title: '项目阶段',
      dataIndex: 'node_phase',
      key: 'node_phase',
      type: 'select',
      dataLinkage: true,
      disabled: false,
      options: [],
    },
    {
      title: '项目专业',
      dataIndex: 'major_name',
      key: 'major_name',
      type: 'select',
      dataLinkage: true,
      disabled: false,
      options: [],
    },
    {
      title: '角色',
      dataIndex: 'projectrole',
      key: 'projectrole',
      type: 'select',
      dataLinkage: true,
      disabled: false,
      options: [],
    },
    {
      title: '工作种类',
      dataIndex: 'work_category',
      minWidth: 140,
      key: 'work_category',
      type: 'select',
      disabled: false,
      options: [
        {
          value: '直接',
          label: '直接工作：外业、计算、出图等',
        },
        {
          value: '间接',
          label: '间接工作：沟通、协调、管理等',
        },
      ],
    },
    {
      title: '内容',
      dataIndex: 'title',
      key: 'title',
      type: 'text_multiple',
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
    // {
    //   title: '与任务书一致',
    //   dataIndex: 'if_same',
    //   minWidth: 140,
    //   key: 'if_same',
    //   type: 'select',
    //   dataLinkage: true,
    //   disabled: false,
    //   options: [],
    // },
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
          title: '最后修改日期',
          minWidth: 120,
          dataIndex: 'create_at',
          key: 'create_at',
          type: 'text',
          disabled: true,
          options: null,
        }
      : false,
  ].filter(Boolean);

export const getCanvasColumns = (isWeek, weekDefaultOption) => {
  return [
    isWeek
      ? {
          title: '成果&计划',
          id: 'log_category',
          custom: "antd-single-select",
          name: 'log_category',
          type: "Custom",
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
      id: 'taskid',
      custom: "antd-single-select",
      name: 'taskid',
      type: "Custom",
      // disabled: false,
      options: (val) => {
        if (val) {
          const params = val ? { key: val } : { key: '' };
          console.log(postWorkTimeList(params), val, 'valvalval')
          return postWorkTimeList(params).then((res) => {
            const data = res.data;
            const options = [];
            data.map((item) => {
              if (item.name) {
                options.push({
                  label: item.name,
                  value: item.project_taskid,
                  avatar: item.project_type_avatar ? filePath + item.project_type_avatar : null,
                  tag: item.current_user_role_name
                    ? [{ text: item.current_user_role_name, color: item.color }]
                    : null,
                });
              }
            });
            console.log('defaultOptiondefaultOptiondefaultOption', options, weekDefaultOption, val);
            return options;
          });
        } else {
          return weekDefaultOption;
        }
      },
    },
    isWeek
      ? {
          title: '模块',
          id: 'module',
          custom: "antd-single-select",
          name: 'module',
          type: "Custom",
          // disabled: false,
          options: [],
        }
      : false,
    {
      title: '项目阶段',
      id: 'node_phase',
      custom: "antd-single-select",
      name: 'node_phase',
      type: "Custom",
      // disabled: false,
      options: [],
    },
    {
      title: '项目专业',
      id: 'major_name',
      custom: "antd-single-select",
      name: 'major_name',
      type: "Custom",
      // disabled: false,
      disabled: false,
      options: [],
    },
    {
      title: '角色',
      id: 'projectrole',
      custom: "antd-single-select",
      name: 'projectrole',
      type: "Custom",
      // disabled: false,
      options: [],
    },
    {
      title: '工作种类',
      id: 'work_category',
      custom: "antd-single-select",
      name: 'work_category',
      type: "Custom",
      // disabled: false,
      options: [
        {
          value: '直接',
          label: '直接工作：外业、计算、出图等',
        },
        {
          value: '间接',
          label: '间接工作：沟通、协调、管理等',
        },
      ],
    },
    {
      title: '内容',
      id: 'title',
      custom: "",
      name: 'title',
      type: "Text",
    },
    {
      title: '工时（小时）',
      id: 'innernumber',
      custom: "number-input-cell",
      name: 'innernumber',
      type: "Custom",
    },
    // {
    //   title: '与任务书一致',
    //   dataIndex: 'if_same',
    //   minWidth: 140,
    //   key: 'if_same',
    //   type: 'select',
    //   dataLinkage: true,
    //   disabled: false,
    //   options: [],
    // },
    isWeek
      ? {
          title: '差旅时间（天）',
          id: 'outernumber',
          custom: "number-input-cell",
          name: 'outernumber',
          type: "Custom",
        }
      : false,
    isWeek
      ? {
          title: '差旅城市',
          id: 'location',
          custom: "",
          name: 'location',
          type: "Text",
        }
      : false,
    isWeek
      ? {
          title: '最后修改日期',
          id: 'create_at',
          custom: "",
          name: 'create_at',
          type: "Text",
          disabled: true,
        }
      : false,
  ].filter(Boolean);
}

export const getWeekColumns = (weekDefaultOption) => {
  console.log('走了初始化');
  return getCanvasColumns(true, weekDefaultOption);
};
export const getDayColumns = (weekDefaultOption) => {
  return getCanvasColumns(false, weekDefaultOption);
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
export const ifSameOptions = [
  {
    value: 0,
    label: '不一致',
  },
  {
    value: 1,
    label: '一致',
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
    taskid: '',
    module: '',
    node_phase: '',
    major_name: '',
    projectrole: '',
  };
};
