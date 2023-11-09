export const TYPE_OPTIONS = [
  { label: '全部', value: 0 },
  { label: '已完成', value: 1 },
  { label: '已暂停', value: 2 },
  { label: '已停止', value: 3 },
  { label: '已取消', value: 4 },
];

export const STATUS_OPTIONS_1 = [
  { label: '全部', value: 0 },
  { label: '准备中', value: 5 },
  { label: '进行中', value: 6 },
  { label: '待审核', value: 7 },
];

export const STATUS_OPTIONS_2 = [
  { label: '全部', value: 0 },
  { label: '已完成', value: 1 },
  { label: '已暂停', value: 2 },
  { label: '已停止', value: 3 },
  { label: '已取消', value: 4 },
];

export const STATUS_MAP = {
  5: { label: '准备中', color: '#3491FA', bgColor: '#E1EFFE' },
  6: { label: '进行中', color: '#C89818', bgColor: '#FEF8E8' },
};
